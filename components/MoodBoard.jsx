import styles from "./MoodBoard.module.css";

const vibePrompts = {
  Resourceful: {
    headline: "Resourceful Survival Sprint",
    bullets: [
      "Repurpose gears into a miniature capstan",
      "Use reflective discs for improvised signaling",
      "Knot ladder segments with the rope fibers"
    ],
    quote: "Constraints are just story prompts waiting for a daring protagonist."
  },
  Playful: {
    headline: "Playful Street Spectacle",
    bullets: [
      "Tape disco shards to the rope for sparkly borders",
      "Spin coin toss predictions into audience dares",
      "Let the broken tray become a prop comedy bit"
    ],
    quote: "If it makes the crowd grin, it's already priceless."
  },
  Curious: {
    headline: "Curious Lab Experiment",
    bullets: [
      "Measure rope tension with the DVD laser pickup",
      "Coin becomes a gyroscope for rotational demos",
      "Reverse-engineer optics to project holographic scribbles"
    ],
    quote: "Curiosity plus spare parts equals impossible gadgets."
  }
};

export default function MoodBoard({ vibe, accent }) {
  const content = vibePrompts[vibe];
  return (
    <section className={styles.board} style={{ borderColor: accent }}>
      <div className={styles.header}>
        <h3>{content.headline}</h3>
        <span style={{ color: accent }}>{vibe}</span>
      </div>
      <ul className={styles.list}>
        {content.bullets.map((bullet, index) => (
          <li key={index} className={styles.listItem}>
            {bullet}
          </li>
        ))}
      </ul>
      <blockquote className={styles.quote}>{content.quote}</blockquote>
    </section>
  );
}
