"use client";

import { useEffect, useRef, useState, type PointerEvent } from "react";
import { ArrowDownRight, ChevronLeft, ChevronRight, ChevronsUp, MoveRight } from "lucide-react";
import styles from "./AboutStory.module.css";

const stories = {
  CN: {
    title: "嗨，我是可思！",
    intro: "我现在在浙大读工业设计工程硕士，也去瑞典 KTH 交换过一段时间。最近一段实习是在微软 PowerPoint AI 团队，之前也在科大讯飞做过医疗产品，在哈啰做过硬件产品，甚至在读研期间也创过一段业，有过自己的AI公司。",
    heading: "关于我",
    tracks: [
      <>我学工业设计的时候打了很多比赛。后来还是想做个能真正卖出去的产品，獭獭搭家就这么产生了。</>,
      <>去年六月，我们看中了家居营销这块市场。厂商手里有家具，在获客初期要让顾客看到这些家具摆进家里是什么样。这个需求刚好匹配了我读研时研究的AIGC。我们做了一套工具，让用户能用商家自己的商品生成布局图，陆续有 27 家厂商和我们合作，最后有3家真的付费了。</>,
      <>但是我们在获客成本上栽了个很大的跟头。当时做生成效果、设计商家后台，我都花了很多心思。但当时还不会从整个商业链路上来思考，再找一家愿意合作的厂商要花多少钱，如何教商家来使用，我之前都从没有考虑。以前看一个 AI 产品，我最先留意的往往是技术和设计。现在我还会多算一笔账：客户从哪里来，做成这单生意要花多少？</>,
      <>到微软以后，我开始系统地思考怎么来做 Agent。围绕着PPT生成，组里给了我很大的自由度，从前期找需求、立项，到编排 demo、跟进上线、评估生成效果、多轮改进。在微软，团队经常讲一个含糊的词—— <em>taste</em>。后来我才理解，真正难的是把业务上对「什么算好」的判断，转成模型能理解、能执行的标准。</>,
      <>我一开始做 eval，只看最终结果有没有达到目标，这是 <em>outcome evaluation</em>。后来我学会把评估放进每一轮研发，也去看结果是怎么来的：Agent 做判断时掌握了哪些数据，调用了什么工具，又怎么用返回的信息决定下一步。这一层是 <em>trajectory evaluation</em>。</>,
      <>做过程评估时， <em>context engineering </em>也对我有很多启发，当时我负责的项目主要困难是：Agent已经按文字规则，生成的内容还是不像这个品牌。后来我把品牌手册里有代表性的图片也放进上下文，结果一下优化了。同一个要求，写成文字和给出视觉参考，模型能从中读到的东西并不一样。</>,
      <>尽管系统学习理论概念会花一些时间，但这些好的结果更让我感到，很多Agent的思想都是共通的。</>,
    ],
  },
  EN: {
    title: "Hi, I’m Kesi!",
    intro: "I’m studying for a master’s in industrial design engineering at Zhejiang University. I also spent some time on exchange at KTH in Sweden. My most recent internship was on Microsoft’s PowerPoint AI team. Before that, I worked on healthcare products at iFLYTEK and hardware at Hello. During grad school, I also co-founded an AI company.",
    heading: "About me",
    tracks: [
      <>I entered a lot of competitions as an industrial design student. Eventually I wanted to make something I could actually sell. That’s how Otter’s Home got started.</>,
      <>In June 2025, we saw an opportunity in furniture marketing. When manufacturers first meet a potential customer, they need a way to show how their furniture would look in that person’s home. It was a good fit for my graduate research in generative AI. We built a tool that let people create room layouts with furniture from a merchant’s own catalog. We worked with 27 manufacturers. Three became paying customers.</>,
      <>Customer acquisition was where we stumbled. I’d put a lot of thought into the quality of the generated images and the merchant dashboard. I hadn’t thought through what it would cost to find the next manufacturer or how we’d teach them to use the tool. Technology and design used to be the first things I looked at in an AI product. Now I also ask where the next customer will come from and what it will cost to make that sale.</>,
      <>At Microsoft, I began to think more systematically about building agents. The team gave me room to explore the whole process of generating presentations, from identifying a need and scoping a project to putting a demo together, following the release, evaluating results and iterating. The team often talked about <em>taste</em>, a word I found vague at first. I came to see how hard it is to turn what people in a business consider good work into criteria a model can understand and act on.</>,
      <>When I first ran evals, I checked whether the final result met the goal. That’s <em>outcome evaluation</em>. Later I began evaluating each development iteration and looking at how the agent arrived at its result. What data did it have? Which tools did it call? How did it use what came back to decide what to do next? That’s <em>trajectory evaluation</em>.</>,
      <>Evaluating that process taught me a lot about <em>context engineering</em>. On my project, the agent could follow the written rules and still produce something that didn’t look like the brand. When I added representative images from the brand guide to its context, the results improved right away. A written instruction and a visual reference can communicate quite different things to a model, even when they describe the same requirement.</>,
      <>Working through the theory takes time. Seeing it make a difference in practice helped me understand how much carries over from one agent to another.</>,
    ],
  },
};

type Lang = keyof typeof stories;
type Side = "A" | "B";
const trackNames = {
  CN: ["从比赛到产品", "第一批客户", "获客的成本", "在微软做 Agent", "评估每一步", "给模型看见品牌", "共通的思想"],
  EN: ["From competitions to a product", "The first customers", "The cost of acquisition", "Building agents at Microsoft", "Evaluating each step", "Showing the model a brand", "What carries over"],
};
const trackCode = (index: number) => index < 3 ? `A0${index + 1}` : `B0${index - 2}`;

function Tape({ side, cn }: { side: Side; cn: boolean }) {
  return <span className={styles.tape} aria-hidden="true">
    <svg viewBox="-853 175 702 437" focusable="false"><image href="/assets/about-cassette.webp" width="1536" height="1024" transform="rotate(90)" /></svg>
    <span className={styles.label}><b>{side}</b><i>{cn ? "可思的自述" : "Kesi’s notes"}</i></span>
  </span>;
}

function Deck({ closed, side, cn }: { closed: boolean; side: Side; cn: boolean }) {
  return <span className={styles.deck} data-closed={closed} aria-hidden="true">
    <svg className={styles.openPhoto} viewBox="0 0 1610 977" focusable="false">
      <image href="/assets/cassette-deck-open.webp" width="1610" height="977"/>
      {/* Register the empty spindles to the photographed reel holes, keeping each hub circular. */}
      {[[400,140,400,90],[540,200,490,200],[740,130,690,230],[870,200,920,200],[1070,140,1120,90]].map(([x,width,source,span]) =>
        <svg key={x} x={x} y="318" width={width} height="174" viewBox={`${source} 318 ${span} 174`} preserveAspectRatio="none">
          <image href="/assets/cassette-deck-open.webp" width="1610" height="977"/>
        </svg>)}
    </svg>
    <img className={styles.closedPhoto} src="/assets/cassette-deck-closed.webp" alt="" draggable={false}/>
    <span className={styles.inlay}>{closed ? side : "KZ"}<i/> {cn ? "可思的自述" : "Kesi’s notes"}</span>
    {closed && <span className={styles.loadedLabel}>{side}　{cn ? "可思的自述" : "Kesi’s notes"}</span>}
  </span>;
}
export default function AboutStory({ lang, setLang }: { lang: Lang; setLang: (lang: Lang) => void }) {
  const cn = lang === "CN";
  const story = stories[lang];
  const [track, setTrack] = useState(0);
  const [loading, setLoading] = useState(false);
  const [seated, setSeated] = useState(false);
  const [ejecting, setEjecting] = useState(false);
  const [over, setOver] = useState(false);
  const [reading, setReading] = useState(false);
  const side = track < 3 ? "A" : "B";
  const dialog = useRef<HTMLDialogElement>(null);
  const tape = useRef<HTMLButtonElement>(null);
  const bay = useRef<HTMLButtonElement>(null);
  const paper = useRef<HTMLDivElement>(null);
  const drag = useRef<{x: number; y: number; moved: boolean} | null>(null);
  const ignoreClick = useRef(false);
  const insertion = useRef<Animation | null>(null);
  const latchTimer = useRef<number | undefined>(undefined);
  const timer = useRef<number | undefined>(undefined);
  const position = useRef({ page: 0, paper: 0 });
  const originalOverflow = useRef<string | null>(null);
  const goingToExperience = useRef(false);
  const loadLabel = cn ? "装入磁带，阅读自述" : "Insert cassette to read";
  const ejectLabel = cn ? "退带" : "Eject";
  useEffect(() => () => {
    window.clearTimeout(timer.current);
    window.clearTimeout(latchTimer.current);
    insertion.current?.cancel();
    if (originalOverflow.current !== null) document.body.style.overflow = originalOverflow.current;
  }, []);

  function insert() {
    if (ejecting || originalOverflow.current !== null || !tape.current || !bay.current) return;
    position.current.page = window.scrollY;
    originalOverflow.current = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const button = tape.current;
    const start = getComputedStyle(button).transform;
    button.style.transform = "none";
    const source = button.getBoundingClientRect();
    const target = bay.current.getBoundingClientRect();
    const dx = target.left + target.width / 2 - source.left - source.width / 2;
    const dy = target.top + target.height * .417 - source.top - source.height / 2;
    const scale = target.width * .435 / source.width;
    const end = `translate(${dx}px,${dy}px) scale(${scale},${target.height * .37 / source.height})`;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    insertion.current = button.animate([{transform: start}, {transform: end}], {duration: reduced ? 0 : 440, fill: "forwards", easing: "cubic-bezier(.2,.7,.18,1)"});
    setLoading(true);
    latchTimer.current = window.setTimeout(() => setSeated(true), reduced ? 0 : 590);
    setOver(false);
    timer.current = window.setTimeout(() => {
      dialog.current?.showModal();
      setReading(true);
      if (paper.current) paper.current.scrollTop = position.current.paper;
    }, reduced ? 0 : 1140);
  }

  function move(event: PointerEvent<HTMLButtonElement>) {
    const origin = drag.current;
    if (!origin || !bay.current) return;
    const dx = event.clientX - origin.x;
    const dy = event.clientY - origin.y;
    if (!origin.moved && Math.hypot(dx, dy) < 5) return;
    origin.moved = true;
    event.currentTarget.style.transform = `translate(${dx}px,${dy}px) rotate(-3deg)`;
    const rect = bay.current.getBoundingClientRect();
    setOver(event.clientX >= rect.left && event.clientX <= rect.right && event.clientY >= rect.top && event.clientY <= rect.bottom);
  }

  function release(event: PointerEvent<HTMLButtonElement>) {
    if (!drag.current) return;
    const moved = drag.current.moved;
    drag.current = null;
    ignoreClick.current = moved;
    const rect = bay.current?.getBoundingClientRect();
    if (moved && rect && event.clientX >= rect.left && event.clientX <= rect.right && event.clientY >= rect.top && event.clientY <= rect.bottom) insert();
    else event.currentTarget.style.removeProperty("transform");
    setOver(false);
  }

  function close() {
    position.current.paper = paper.current?.scrollTop ?? 0;
    dialog.current?.close();
  }
  function restore() {
    const returning = !goingToExperience.current && !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setSeated(false);
    if (returning && insertion.current && tape.current) {
      const start = getComputedStyle(tape.current).transform;
      insertion.current.cancel();
      setEjecting(true);
      insertion.current = tape.current.animate([{transform: start}, {transform: "rotate(-9deg)"}], {duration: 420, easing: "ease-out"});
      timer.current = window.setTimeout(() => setEjecting(false), 420);
    } else insertion.current?.cancel();
    tape.current?.style.removeProperty("transform");
    setLoading(false);
    setReading(false);
    if (originalOverflow.current !== null) document.body.style.overflow = originalOverflow.current;
    originalOverflow.current = null;
    if (goingToExperience.current) {
      goingToExperience.current = false;
      const experience = document.getElementById("experience");
      experience?.setAttribute("tabindex", "-1");
      experience?.focus({ preventScroll: true });
      experience?.scrollIntoView({ behavior: "instant" });
    } else {
      tape.current?.focus({preventScroll: true});
      window.scrollTo({top: position.current.page, behavior: "instant"});
    }
  }
  function seek(index: number) {
    setTrack(index);
    position.current.paper = 0;
    if (paper.current) paper.current.scrollTop = 0;
  }

  return <section id="about" className={styles.entry} lang={cn ? "zh-CN" : "en"} aria-labelledby="about-title">
    <div className={styles.layout}>
      <header className={styles.greeting}>
        <small>{story.heading}</small>
        <h2 id="about-title">{story.title}</h2>
        <p>{story.intro}</p>
      </header>
      <div className={styles.station} data-loading={loading} data-over={over} data-seated={seated}>
        <div className={styles.objects}>
          <button ref={tape} type="button" className={styles.loose} aria-label={loadLabel} aria-haspopup="dialog"
            onClick={e => { if (!ignoreClick.current || e.detail === 0) insert(); ignoreClick.current = false; }}
            onPointerDown={e => {
              if (loading || ejecting || !e.isPrimary || e.button !== 0) return;
              ignoreClick.current = false;
              drag.current = {x: e.clientX, y: e.clientY, moved: false};
              e.currentTarget.setPointerCapture(e.pointerId);
            }} onPointerMove={move} onPointerUp={release} onPointerCancel={e => {
              drag.current = null; e.currentTarget.style.removeProperty("transform"); setOver(false);
            }}>
            <Tape side={side} cn={cn}/>
          </button>
          <button ref={bay} type="button" onClick={insert} aria-label={loadLabel} aria-haspopup="dialog" className={styles.bay}>
            <Deck closed={seated} side={side} cn={cn}/>
          </button>
          <span className={styles.frontLip} aria-hidden="true"/>
        </div>
        <button type="button" className={styles.hint} onClick={insert} aria-haspopup="dialog"><MoveRight size={17}/>{cn ? "拖入或点按磁带，开始阅读" : "Drag or tap the cassette to read"}</button>
      </div>
    </div>

    <dialog ref={dialog} className={styles.reader} aria-labelledby="reader-title" onClose={restore}
      onCancel={e => {e.preventDefault(); close();}}>
      <div className={styles.console}>
        <div className={styles.hardware}>
          <Deck closed side={side} cn={cn}/>
          <div className={styles.controls}>
            <div className={styles.meter}>
              <label><span>{cn ? "选轨" : "Track"}</span><b>{trackCode(track)} ▾</b>
                <select aria-label={cn ? "选择轨位" : "Select track"} value={track} onChange={e => seek(Number(e.target.value))}>
                  {story.tracks.map((_,i) => <option key={i} value={i}>{trackCode(i)} · {trackNames[lang][i]}</option>)}
                </select>
              </label>
              <div className={styles.ticks} aria-hidden="true">{story.tracks.map((_,i) => <i key={i} data-current={i===track}/>)}</div>
            </div>
            <div className={styles.keys}>
              <button type="button" disabled={!track} onClick={() => seek(track-1)}><ChevronLeft/>{cn ? "上一段" : "Prev"}</button>
              {track<6 ? <button type="button" onClick={() => seek(track+1)}><ChevronRight/>{cn ? "下一段" : "Next"}</button> :
                <button type="button" onClick={() => {goingToExperience.current=true; close();}}><ArrowDownRight/>{cn ? "经历" : "Work"}</button>}
              <button type="button" aria-label={cn ? "翻到另一面" : "Flip side"} onClick={() => seek(side==="A" ? 3 : 0)}><b>A/B</b>{cn ? "翻面" : "Flip"}</button>
              <button type="button" autoFocus onClick={close}><ChevronsUp/>{ejectLabel}</button>
            </div>
          </div>
        </div>
        <div className={styles.sheet} ref={paper} tabIndex={0} role="region" aria-labelledby="reader-title">
          <div className={styles.imprint}><span>{story.heading}　/　{trackCode(track)}</span><button type="button" onClick={() => setLang(cn ? "EN" : "CN")}>{cn ? "English" : "中文"}</button></div>
          <article key={track} aria-live={reading ? "polite" : "off"}>
            <h2 id="reader-title">{trackNames[lang][track]}</h2><p>{story.tracks[track]}</p>
          </article>
          <footer>{String(track + 1).padStart(2,"0")} / 07</footer>
        </div>
      </div>
    </dialog>
  </section>;
}
