import styles from "./PhotoBoard.module.css";

const photos = [
  { id: "hackathon", cn: "AI 黑客松", en: "AI Hackathon" },
  { id: "workshop", cn: "Workshop", en: "Workshop" },
  { id: "contest", cn: "移动应用创新赛", en: "Mobile App Innovation Contest", tag: "#Apple" },
  { id: "booth", cn: "KTH global", en: "KTH Global" },
  { id: "techweek", cn: "虹桥Tech week", en: "Hongqiao Tech Week" },
  { id: "aesir", cn: "KTH INO创业展", en: "KTH INO Entrepreneurship Fair" },
  { id: "ceremony", cn: "开学仪式", en: "Opening ceremony" },
  { id: "ocean", cn: "杭州公园AI地图项目立项", en: "Hangzhou Parks AI Map project kickoff" },
  { id: "cards", cn: "来自孤独症儿童的感谢信", en: "Thank-you notes from autistic children" },
  { id: "curtain", cn: "周末去看音乐剧", en: "A weekend at the musical" },
];

export default function PhotoBoard({ english }: { english: boolean }) {
  return (
    <section id="beyond-work" aria-labelledby="photo-board-title" className={styles.board}>
      <div className={styles.album}>
        <header className="border-t border-[#352e27]/25 pt-6">
          <span className="story-label text-[#345a49]">BEYOND WORK / SNAPSHOTS</span>
          <h2 id="photo-board-title" className="story-serif mt-5 max-w-4xl text-5xl tracking-[-.05em] md:text-7xl">
            {english ? "Beyond work" : "工作之外"}
          </h2>
        </header>
        <div className={styles.prints}>
          {photos.map(photo => (
            <figure key={photo.id} className={styles.print}>
              <img src={`/images/beyond-work/${photo.id}.webp`} alt="" loading="lazy" decoding="async" />
              <figcaption>
                {english ? photo.en : photo.cn}
                {photo.tag && <small>{photo.tag}</small>}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
