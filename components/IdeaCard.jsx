import styles from "./IdeaCard.module.css";

export default function IdeaCard({ scenario, accent, active, onSelect }) {
  return (
    <article
      className={styles.card}
      style={{
        borderColor: accent,
        background:
          active
            ? `linear-gradient(140deg, ${accent}22, rgba(148, 163, 184, 0.08))`
            : "rgba(15, 23, 42, 0.55)",
        boxShadow: active
          ? `0 18px 35px ${accent}33`
          : "0 10px 25px rgba(15, 23, 42, 0.4)"
      }}
      onClick={onSelect}
    >
      <header>
        <h3>{scenario.title}</h3>
        <p>{scenario.description}</p>
      </header>
      <footer>
        <span>{scenario.risk} risk</span>
        <span>{scenario.payoff}</span>
      </footer>
    </article>
  );
}
