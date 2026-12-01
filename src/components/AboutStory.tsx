"use client";

import { useEffect, useRef, useState, type PointerEvent } from "react";
import { ArrowDownRight } from "lucide-react";
import styles from "./AboutStory.module.css";

const stories = {
  CN: {
    title: "嗨，我是可思！",
    intro: "我现在在浙大读工业设计工程硕士，也去瑞典 KTH 交换过一段时间。最近一段实习是在微软 PowerPoint AI 团队，之前也在科大讯飞做过医疗产品，在哈啰做过硬件产品，甚至在读研期间也创过一段业，有过自己的AI公司。",
    heading: "关于我",
    tracks: [
      <>我学工业设计的时候打了很多比赛。后来还是想做个<mark>能真正卖出去的产品</mark>，獭獭搭家就这么产生了。</>,
      <>去年六月，我们看中了家居营销这块市场。厂商手里有家具，在获客初期要让顾客看到这些家具摆进家里是什么样。这个需求刚好匹配了我读研时研究的AIGC。我们做了一套工具，让用户能用商家自己的商品生成布局图，陆续有 <strong>27 家厂商</strong>和我们合作，最后有<mark>3家真的付费了</mark>。</>,
      <>但是我们在获客成本上栽了个很大的跟头。当时做生成效果、设计商家后台，我都花了很多心思。但当时还不会从整个商业链路上来思考，再找一家愿意合作的厂商要花多少钱，如何教商家来使用，我之前都从没有考虑。以前看一个 AI 产品，我最先留意的往往是技术和设计。现在我还会多算一笔账：<mark>客户从哪里来，做成这单生意要花多少？</mark></>,
      <>到微软以后，我开始系统地思考怎么来做 Agent。围绕着PPT生成，组里给了我很大的自由度，从前期找需求、立项，到编排 demo、跟进上线、评估生成效果、多轮改进。在微软，团队经常讲一个含糊的词—— <em>taste</em>。后来我才理解，真正难的是<mark>把业务上对「什么算好」的判断，转成模型能理解、能执行的标准</mark>。</>,
      <>我一开始做 eval，只看最终结果有没有达到目标，这是 <em>outcome evaluation</em>。后来我学会把评估放进每一轮研发，<mark>也去看结果是怎么来的</mark>：Agent 做判断时掌握了哪些数据，调用了什么工具，又怎么用返回的信息决定下一步。这一层是 <em>trajectory evaluation</em>。</>,
      <>做过程评估时， <em>context engineering </em>也对我有很多启发，当时我负责的项目主要困难是：Agent已经按文字规则，生成的内容还是不像这个品牌。后来我<mark>把品牌手册里有代表性的图片也放进上下文</mark>，结果一下优化了。同一个要求，写成文字和给出视觉参考，模型能从中读到的东西并不一样。</>,
      <>尽管系统学习理论概念会花一些时间，但这些好的结果更让我感到，<mark>很多Agent的思想都是共通的</mark>。</>,
    ],
  },
  EN: {
    title: "Hi, I’m Kesi!",
    intro: "I’m studying for a master’s in industrial design engineering at Zhejiang University. I also spent some time on exchange at KTH in Sweden. My most recent internship was on Microsoft’s PowerPoint AI team. Before that, I worked on healthcare products at iFLYTEK and hardware at Hello. During grad school, I also co-founded an AI company.",
    heading: "About me",
    tracks: [
      <>I entered a lot of competitions as an industrial design student. Eventually I wanted to make <mark>something I could actually sell</mark>. That’s how Otter’s Home got started.</>,
      <>In June 2025, we saw an opportunity in furniture marketing. When manufacturers first meet a potential customer, they need a way to show how their furniture would look in that person’s home. It was a good fit for my graduate research in generative AI. We built a tool that let people create room layouts with furniture from a merchant’s own catalog. We worked with <strong>27 manufacturers</strong>. <mark>Three became paying customers</mark>.</>,
      <>Customer acquisition was where we stumbled. I’d put a lot of thought into the quality of the generated images and the merchant dashboard. I hadn’t thought through what it would cost to find the next manufacturer or how we’d teach them to use the tool. Technology and design used to be the first things I looked at in an AI product. Now I also ask <mark>where the next customer will come from and what it will cost to make that sale</mark>.</>,
      <>At Microsoft, I began to think more systematically about building agents. The team gave me room to explore the whole process of generating presentations, from identifying a need and scoping a project to putting a demo together, following the release, evaluating results and iterating. The team often talked about <em>taste</em>, a word I found vague at first. I came to see how hard it is to <mark>turn what people in a business consider good work into criteria a model can understand and act on</mark>.</>,
      <>When I first ran evals, I checked whether the final result met the goal. That’s <em>outcome evaluation</em>. Later I began evaluating each development iteration and looking at <mark>how the agent arrived at its result</mark>. What data did it have? Which tools did it call? How did it use what came back to decide what to do next? That’s <em>trajectory evaluation</em>.</>,
      <>Evaluating that process taught me a lot about <em>context engineering</em>. On my project, the agent could follow the written rules and still produce something that didn’t look like the brand. When I <mark>added representative images from the brand guide to its context</mark>, the results improved right away. A written instruction and a visual reference can communicate quite different things to a model, even when they describe the same requirement.</>,
      <>Working through the theory takes time. Seeing it make a difference in practice helped me understand <mark>how much carries over from one agent to another</mark>.</>,
    ],
  },
};

type Lang = keyof typeof stories;
type Side = "A" | "B";
const chapters = {
  CN: { A: "我想做一个真正卖得出去的产品", B: "到了微软，发现Agent都是共同的" },
  EN: { A: "I wanted to make something I could sell", B: "At Microsoft, I discovered what agents have in common" },
};
const trackCode = (index: number) => index < 3 ? `A0${index + 1}` : `B0${index - 2}`;

function Tape({ side, cn }: { side: Side; cn: boolean }) {
  return <span className={styles.tape} aria-hidden="true">
    <svg viewBox="-853 175 702 437" focusable="false"><image href="/assets/about-cassette.webp" width="1536" height="1024" transform="rotate(90)" /></svg>
    <span className={styles.label}><b>{side}</b><i>{cn ? "我的故事" : "My story"}</i></span>
  </span>;
}

function Deck({ closed, side, cn }: { closed: boolean; side: Side; cn: boolean }) {
  return <span className={styles.deck} data-closed={closed} aria-hidden="true">
    <img className={styles.wellPhoto} src="/assets/cassette-fitted-well.webp" alt="" draggable={false}/>
    <span className={styles.socket} data-socket="">
      <Tape side={side} cn={cn}/>
    </span>
  </span>;
}
// Bottom of the photographed white core sampled across its 2172 × 256 crop.
const tearProfile = [160, 156, 163, 165, 174, 182, 179, 180, 183, 177, 172, 167, 165, 161, 151, 154, 161, 167, 160, 161, 162, 169, 172, 173, 173, 166, 160, 163, 156, 147, 154, 172, 162, 167, 173, 180, 189, 193, 191, 191, 189, 181, 170, 171, 171, 177, 184, 188, 191, 191, 192, 202, 198, 194, 184, 168, 157, 148, 140, 134, 132, 139, 148, 145, 163, 167, 164, 157, 159, 147, 145, 142, 148, 201, 209, 204, 204, 209, 202, 189, 186, 189, 185, 180, 186, 189, 195, 184, 173, 166, 166, 174, 177, 173, 161, 159, 158];

function PaperReveal() {
  const cover = useRef<HTMLDivElement>(null);
  const flap = useRef<SVGPathElement>(null);
  const face = useRef<SVGPathElement>(null);
  const crease = useRef<SVGPathElement>(null);
  useEffect(() => {
    const layer = cover.current;
    const section = layer?.parentElement;
    if (!section || !layer) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    const draw = () => {
      frame = 0;
      const top = section.getBoundingClientRect().top;
      const height = window.innerHeight;
      const progress = Math.max(0, Math.min(1, (.86 * height - top) / (.55 * height)));
      const open = reduced.matches || section.contains(document.activeElement) ? 1 : progress;
      const eased = open * open * (3 - 2 * open);
      const {width: w, height: h} = layer.getBoundingClientRect();
      // Under tension the tear at the seam lags behind the pulled lower corner.
      const tension = Math.sin(Math.PI * eased);
      const rim = section.querySelector<HTMLElement>(`.${styles.restingEdge}`);
      if (!rim) return;
      const imageWidth = Math.max(w, 790);
      const tip = w * eased;
      const sample = (tip + (imageWidth - w) * .3) / imageWidth * (tearProfile.length - 1);
      const i = Math.floor(sample);
      const contour = tearProfile[i] + ((tearProfile[i + 1] ?? tearProfile[i]) - tearProfile[i]) * (sample - i);
      const seam = rim.offsetTop + rim.offsetHeight * contour / 256;
      const foot = tip + Math.min(w * .19, h * .5) * tension;
      const roll = Math.min(76, w * .12) * tension;
      const bend = `M ${tip} ${seam} C ${tip+roll*.05} ${seam+h*.17} ${foot-roll*.18} ${h*.66} ${foot} ${h+2}`;
      face.current?.setAttribute("d", `${bend} H ${w+1} V -2 H ${tip} Z`);
      flap.current?.setAttribute("d", `${bend} Q ${foot+roll*.38} ${h+4} ${foot+roll} ${h-roll*.2} C ${foot+roll*.6} ${h*.71} ${tip+roll*.42} ${seam+h*.13} ${tip} ${seam} Z`);
      crease.current?.setAttribute("d", bend);
      layer.style.setProperty("--fold-opacity", String(Math.min(1,tension*5)));
      section.style.setProperty("--torn-through", `${100*eased}%`);
      layer.style.visibility = open === 1 ? "hidden" : "visible";
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(draw); };
    const observer = new ResizeObserver(schedule);
    observer.observe(section);
    if (section.previousElementSibling) observer.observe(section.previousElementSibling);
    draw();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    reduced.addEventListener("change", schedule);
    section.addEventListener("focusin", schedule);
    section.addEventListener("focusout", schedule);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      reduced.removeEventListener("change", schedule);
      section.removeEventListener("focusin", schedule);
      section.removeEventListener("focusout", schedule);
    };
  }, []);
  return <div ref={cover} className={styles.tearCover} aria-hidden="true">
    <svg className={styles.peel} width="100%" height="100%" aria-hidden="true">
      <defs>
        <pattern id="about-back-grain" patternUnits="userSpaceOnUse" width="130" height="26"><svg width="130" height="26" viewBox="20 10 260 52"><image href="/assets/about-torn-fibers.webp" width="2172" height="256"/></svg></pattern>
        <clipPath id="about-paper-face"><path ref={face}/></clipPath>
        <linearGradient id="about-paper-back" x1="0" x2="1" y1=".55" y2=".45" gradientUnits="objectBoundingBox">
          <stop stopColor="#b8ac95"/><stop offset=".18" stopColor="#d2c7b0"/><stop offset=".49" stopColor="#f5eedf"/><stop offset=".78" stopColor="#e7dcc7"/><stop offset="1" stopColor="#c4b79d"/>
        </linearGradient>
      </defs>
      <foreignObject width="100%" height="100%" clipPath="url(#about-paper-face)">
        <div className={styles.paperFace}><i className="envelope-paper"/></div>
      </foreignObject>
      <g className={styles.rolledEdge}>
        <path id="about-rolled-fiber" ref={flap} fill="url(#about-paper-back)"/>
        <use href="#about-rolled-fiber" fill="url(#about-back-grain)" opacity=".19"/>
        <path ref={crease} fill="none" stroke="#fff9e9" strokeWidth="1.4"/>
      </g>
    </svg>
  </div>;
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
  const reveal = useRef<Animation | null>(null);
  const position = useRef({ page: 0 });
  const originalOverflow = useRef<string | null>(null);
  const goingToExperience = useRef(false);
  const loadLabel = cn ? "装入磁带，阅读我的故事" : "Insert cassette to read";
  const ejectLabel = cn ? "退带" : "Eject";
  useEffect(() => () => {
    window.clearTimeout(timer.current);
    window.clearTimeout(latchTimer.current);
    reveal.current?.cancel();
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
    const target = bay.current.querySelector<HTMLElement>("[data-socket]")!.getBoundingClientRect();
    const dx = target.left + target.width / 2 - source.left - source.width / 2;
    const dy = target.top + target.height / 2 - source.top - source.height / 2;
    const scale = target.width / source.width;
    const end = `translate(${dx}px,${dy}px) scale(${scale})`;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const startMatrix = new DOMMatrix(start === "none" ? undefined : start);
    const liftX = startMatrix.e + (dx - startMatrix.e) * .36;
    const liftY = startMatrix.f + (dy - startMatrix.f) * .36 - Math.min(32, source.height * .17);
    insertion.current = button.animate([
      {transform: start, offset: 0, easing: "cubic-bezier(.36,0,.72,.55)"},
      {transform: `translate(${liftX}px,${liftY}px) rotate(-5deg) scale(1.045)`, offset: .36, easing: "cubic-bezier(.16,.7,.22,1)"},
      {transform: `translate(${dx}px,${dy-5}px) scale(${scale * 1.018})`, offset: .83, easing: "ease-out"},
      {transform: end},
    ], {duration: reduced ? 0 : 740, fill: "forwards"});
    setLoading(true);
    latchTimer.current = window.setTimeout(() => setSeated(true), reduced ? 0 : 740);
    setOver(false);
    timer.current = window.setTimeout(() => {
      const reader = dialog.current;
      if (!reader) return;
      reader.showModal();
      setReading(true);
      if (reduced) return;
      const bounds = reader.getBoundingClientRect();
      const originX = target.left + target.width / 2 - bounds.left - bounds.width / 2;
      const originY = target.top + target.height / 2 - bounds.top - bounds.height / 2;
      reveal.current = reader.animate([
        {opacity: 0, transform: `translate(${originX}px,${originY}px) scale(${Math.min(.62,target.width/bounds.width)}) rotate(-1.5deg)`},
        {opacity: 1, transform: "translate(0,0) scale(1) rotate(0deg)"},
      ], {duration: 680, easing: "cubic-bezier(.16,.8,.18,1)", fill: "both"});
    }, reduced ? 0 : 830);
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
    const motion = reveal.current;
    if (motion && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      if (motion.playbackRate < 0) return;
      motion.updatePlaybackRate(-1.6);
      motion.onfinish = () => dialog.current?.close();
      motion.play();
    } else dialog.current?.close();
  }
  function restore() {
    reveal.current?.cancel();
    reveal.current = null;
    const returning = !goingToExperience.current && !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setSeated(false);
    if (returning && insertion.current && tape.current) {
      const start = getComputedStyle(tape.current).transform;
      insertion.current.cancel();
      setEjecting(true);
      const seatedMatrix = new DOMMatrix(start);
      insertion.current = tape.current.animate([
        {transform: start, easing: "cubic-bezier(.2,.8,.3,1)"},
        {transform: `translate(${seatedMatrix.e}px,${seatedMatrix.f-12}px) rotate(2deg) scale(${seatedMatrix.a*1.04})`, offset: .23, easing: "cubic-bezier(.38,.03,.16,1)"},
        {transform: "translate(-2px,-3px) rotate(-10deg)", offset: .86, easing: "ease-out"},
        {transform: "rotate(-9deg)"},
      ], {duration: 650});
      timer.current = window.setTimeout(() => setEjecting(false), 650);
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
  const [leaf, setLeaf] = useState(0);
  const [leafCount, setLeafCount] = useState(1);
  const lastLeafOnSeek = useRef(false);
  useEffect(() => {
    const region = paper.current;
    if (!reading || !region) return;
    const measure = () => {
      if (!region.clientWidth) return;
      const count = Math.max(1, Math.round(region.scrollWidth / region.clientWidth));
      setLeafCount(count);
      if (lastLeafOnSeek.current) {
        lastLeafOnSeek.current = false;
        setLeaf(count - 1);
      } else setLeaf(current => Math.min(current, count - 1));
    };
    const observer = new ResizeObserver(measure);
    observer.observe(region);
    measure();
    return () => observer.disconnect();
  }, [track, lang, reading]);

  useEffect(() => {
    const region = paper.current;
    if (reading && region) region.scrollLeft = leaf * region.clientWidth;
  }, [leaf, track, lang, reading, leafCount]);

  const atEnd = track === 6 && leaf === leafCount - 1;
  function seek(index: number) {
    lastLeafOnSeek.current = false;
    setLeaf(0);
    setTrack(index);
  }
  function step(direction: number) {
    const next = leaf + direction;
    if (next >= 0 && next < leafCount) setLeaf(next);
    else if (direction === 1 && atEnd) {
      goingToExperience.current = true;
      close();
    } else {
      seek(track + direction);
      lastLeafOnSeek.current = direction < 0;
    }
  }

  return <section id="about" className={styles.entry} lang={cn ? "zh-CN" : "en"} aria-labelledby="about-title">
    <span aria-hidden="true" className={styles.restingEdge}><span className={styles.matchedStock}><i className="envelope-paper"/></span></span>
    <PaperReveal/>
    <div className={styles.layout}>
      <header className={styles.greeting}>
        <span className="story-label text-[#425b4c]">{story.heading}</span>
        <h2 id="about-title" className="story-serif mt-5 max-w-4xl text-5xl tracking-[-.05em] md:text-7xl">{story.title}</h2>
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
        </div>
        <button type="button" className={styles.hint} onClick={insert} aria-haspopup="dialog"><span>{cn ? "拖入磁带开始播放" : "Slip the tape in"}</span>
          {!cn && <small>(a tap works too)</small>}
          <svg viewBox="0 0 86 42" fill="none" aria-hidden="true"><path d="M2 37C24 40 55 35 76 8M65 12Q73 10 78 5Q77 12 79 17" /></svg></button>
      </div>
    </div>

    <dialog ref={dialog} className={styles.reader} aria-labelledby="reader-title" onClose={restore}
      onCancel={e => {e.preventDefault(); close();}}>
      <div className={styles.console}>
        <div className={styles.sheet}>
          <div className={styles.imprint}><span>{cn ? "我的故事" : "My story"}　/　{trackCode(track)}</span><button type="button" onClick={() => setLang(cn ? "EN" : "CN")}>{cn ? "English" : "中文"}</button></div>
          <div className={styles.leaves} ref={paper}>
            <h2 id="reader-title" key={side}>{chapters[lang][side]}</h2>
            <article key={track} aria-live={reading ? "polite" : "off"}>
              <p>{story.tracks[track]}</p>
            </article>
          </div>
          <div className={styles.scale}>
            <input type="range" min="0" max="6" step="1" value={track} onChange={e => seek(Number(e.target.value))}
              aria-label={cn ? "选择段落" : "Select track"} aria-valuetext={trackCode(track)}/>
            <span className={styles.travel} aria-hidden="true"><i style={{left: `${track * 100 / 6}%`}}/></span>
            <div aria-hidden="true">{story.tracks.map((_, i) => <span key={i} data-current={track===i}>{String(i+1).padStart(2,"0")}</span>)}</div>
          </div>
        </div>
        <div className={styles.hardware}>
          <div className={styles.window}><div className={styles.mounted}><Deck closed side={side} cn={cn}/></div></div>
          <div className={styles.controls}>
            <output className={styles.counter}>{trackCode(track)}</output>
            <div className={styles.keys}>
              <button type="button" disabled={!track && !leaf} onClick={() => step(-1)} aria-label={cn ? "上一页" : "Previous page"} title={cn ? "上一页" : "Previous page"}>◀◀</button>
              <button type="button" onClick={() => step(1)} aria-label={atEnd ? (cn ? "工作经历" : "Work experience") : (cn ? "下一页" : "Next page")} title={atEnd ? (cn ? "工作经历" : "Work experience") : (cn ? "下一页" : "Next page")}>{atEnd ? <ArrowDownRight/> : "▶▶"}</button>
              <button type="button" autoFocus onClick={close} aria-label={ejectLabel} title={ejectLabel}>⏏</button>
            </div>
          </div>
        </div>
      </div>
    </dialog>
  </section>;
}
