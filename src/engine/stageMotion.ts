import type { Lang, StageState } from '../types';
import { comparisonQuestions } from './stageCues';

export function progress(t: number, start: number, end: number): number {
  return Math.max(0, Math.min(1, (t - start) / (end - start)));
}

export function smooth(p: number): number {
  return p * p * (3 - 2 * p);
}

// Every drawing is a function of one clock, including the return trip when
// the learner revisits a cue. Preserve SVG layout transforms while moving.
export class StageMotion {
  private tracks: Array<(t: number) => void> = [];

  add(track: (t: number) => void): void {
    this.tracks.push(track);
  }

  reveal(node: SVGElement, from: number, to: number, dx = 0, dy = 0): void {
    const base = node.getAttribute('transform') ?? '';
    this.add(t => {
      const p = smooth(progress(t, from, to));
      node.style.opacity = String(p);
      if (dx || dy) node.setAttribute('transform', 'translate(' + dx * (1 - p) + ' ' + dy * (1 - p) + ') ' + base);
    });
  }

  trace(path: SVGPathElement, from: number, to: number): void {
    const length = path.getTotalLength();
    const arrow = path.getAttribute('marker-end');
    const dot = document.createElementNS(path.namespaceURI, 'circle');
    dot.setAttribute('fill', path.getAttribute('stroke')!);
    dot.setAttribute('stroke', 'var(--paper)');
    dot.setAttribute('stroke-width', '2');
    path.after(dot);
    path.setAttribute('stroke-dasharray', String(length));
    this.add(t => {
      const p = smooth(progress(t, from, to));
      path.style.opacity = p ? '1' : '0';
      path.setAttribute('stroke-dashoffset', String(length * (1 - p)));
      if (arrow) path.setAttribute('marker-end', p === 1 ? arrow : 'none');
      const point = path.getPointAtLength(p * length);
      dot.setAttribute('cx', String(point.x));
      dot.setAttribute('cy', String(point.y));
      dot.setAttribute('r', String(6 * Math.min(1, p * 10, (1 - p) * 10)));
    });
  }

  draw(t: number): void {
    for (const track of this.tracks) track(t);
  }
}

function questions(stage: StageState, lang: Lang, slug: string): string[] {
  const en = lang === 'en';
  if (stage.classify?.sentenceParts) {
    const compare = comparisonQuestions.get(slug)?.[lang];
    return en
      ? ['What fits the gap? Check the underline.', 'Read the highlighted part in context.', compare ?? 'How do A and B differ?']
      : ['看划线处，空格里可以填什么？', '把蓝色部分放回句子，读一遍。', compare ?? '对照 A 和 B，哪些地方变了？'];
  }
  switch (stage.mode) {
    case 'strip':
      if (slug === 'passive-voice') {
        return en
          ? ['Find the object in the original sentence.', 'Which words move to the subject slot?', 'Check the form of be and the past participle.']
          : ['先在原句里找出动作的承受者。', '哪个词组移到了新主语的位置？', '再核对 be 的形式和过去分词。'];
      }
      if (slug === 'inversion-rules' || slug === 'subjunctive-mixed-inv') {
        return en
          ? ['Locate the subject in the original sentence.', 'What moves in front of the subject?', 'Compare the two word orders.']
          : ['先找出原句的主语。', '哪些词移到了主语前面？', '对照原句和词块，比较两种语序。'];
      }
      return en
        ? ['Read the slot labels.', stage.arrow ? 'Follow the arrow. What is linked?' : 'Where does each block go?', 'Read the blocks in order.']
        : ['先看各个位置的标签。', stage.arrow ? '跟着箭头看，哪两部分有关联？' : '每个词块该放在哪个位置？', '按顺序读一遍，想想各部分的作用。'];
    case 'timeline':
      return en
        ? ['Find Now on the timeline.', 'When does the action take place?', 'Check the verb form against the time.']
        : ['先在时间轴上找到现在。', '动作发生在什么时候？', '对照时间位置，再看句中的动词形式。'];
    case 'tree':
      return en
        ? ['Read the main structure first.', 'Where does the branch attach?', 'Read the two parts together.']
        : ['先读下方的句子主干。', '上方的分支和主干哪里相连？', '把分支和主干连起来理解。'];
    default:
      return en
        ? ['Compare the headings.', 'Look at the forms. What changes?', 'Check each form against its example.']
        : ['先比较各组的标题。', '看中间的词形或结构，哪里不同？', '回到例子，核对每一组的用法。'];
  }
}

const duration = 5600;
const stops = [0.3, 0.7, 1];

// A single player owns the frame request for the mounted lesson.
export function playStage(motion: StageMotion, stage: StageState, lang: Lang, slug: string): () => void {
  const controls = document.getElementById('stageGuide')!;
  const toggle = controls.querySelector<HTMLButtonElement>('.stage-toggle')!;
  const replay = document.querySelector<HTMLButtonElement>('#stageReplayBtn')!;
  const prompt = controls.querySelector('span')!;
  const buttons = Array.from(controls.querySelectorAll<HTMLButtonElement>('[data-phase]'));
  const labels = questions(stage, lang, slug);
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const en = lang === 'en';
  let position = 0;
  let lastTime = 0;
  let frame = 0;
  let phase = -1;

  function draw(value: number): void {
    position = value;
    motion.draw(value);
    const next = value < 0.36 ? 0 : value < 0.73 ? 1 : 2;
    controls.style.setProperty('--played', value * 100 + '%');
    if (phase === next) return;
    phase = next;
    prompt.textContent = labels[phase];
    buttons.forEach((button, i) => {
      button.setAttribute('aria-current', String(i === phase));
      button.setAttribute('aria-label', (i + 1) + '. ' + labels[i]);
      button.title = labels[i];
    });
  }

  function updateToggle(): void {
    const label = frame ? (en ? 'Pause' : '暂停') :
      position === 1 ? (en ? 'Replay' : '重播') : (en ? 'Continue' : '继续');
    toggle.title = label;
    toggle.setAttribute('aria-label', label);
    toggle.classList.toggle('is-playing', !!frame);
  }

  function pause(): void {
    cancelAnimationFrame(frame);
    frame = 0;
    updateToggle();
  }

  function tick(now: number): void {
    draw(Math.min(1, position + Math.max(0, now - lastTime) / duration));
    lastTime = now;
    if (position === 1) pause();
    else frame = requestAnimationFrame(tick);
  }

  function play(): void {
    if (reduced.matches) {
      // Step through still frames on demand, without interpolated motion.
      draw(stops[(phase + 1) % stops.length]);
      updateToggle();
      return;
    }
    if (position === 1) draw(0);
    lastTime = performance.now();
    frame = requestAnimationFrame(tick);
    updateToggle();
  }

  function finish(): void {
    draw(1);
    pause();
  }

  replay.onclick = () => {
    pause();
    draw(reduced.matches ? stops[0] : 0);
    if (reduced.matches) updateToggle();
    else play();
  };
  toggle.onclick = () => frame ? pause() : play();
  buttons.forEach((button, i) => {
    button.onclick = () => {
      draw(stops[i]);
      pause();
    };
  });
  reduced.addEventListener('change', finish);
  if (reduced.matches) finish();
  else {
    draw(0);
    play();
  }
  return () => {
    pause();
    reduced.removeEventListener('change', finish);
    toggle.onclick = null;
    replay.onclick = null;
    buttons.forEach(button => { button.onclick = null; });
  };
}
