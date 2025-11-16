"use client";

import { useMemo, useState } from "react";
import IdeaCard from "../components/IdeaCard";
import MashupCanvas from "../components/MashupCanvas";
import MoodBoard from "../components/MoodBoard";
import styles from "./page.module.css";

const scenarios = [
  {
    id: "escape-room",
    title: "Escape Room Toolkit",
    description:
      "Combine the rope, coin, and busted player to MacGyver your way out of a locked storage closet.",
    steps: [
      "Use the coin as a flathead to unscrew the DVD player's housing.",
      "Harvest the spindle motor and laser sled to assemble a friction winch.",
      "Anchor the rope to a wall pipe and thread it through the improvised winch to haul open the jammed door."
    ],
    risk: "Medium",
    payoff: "Freedom and bragging rights",
    vibe: "Resourceful"
  },
  {
    id: "street-theatre",
    title: "Pop-Up Street Theatre",
    description:
      "Turn discarded tech into a performer prop to pull in a crowd and busk.",
    steps: [
      "Wrap the rope into a collapsible perimeter to mark your stage.",
      "Balance the DVD player's reflective tray shards on the coin to create a makeshift spotlight.",
      "Charge admission by flipping the coin — heads lets them enter free, tails they pay double."
    ],
    risk: "Low",
    payoff: "Tips, applause, viral clips",
    vibe: "Playful"
  },
  {
    id: "science-hack",
    title: "Kitchen-Table Science Hack",
    description:
      "Convert old hardware into a hands-on magnet launcher experiment for kids.",
    steps: [
      "Strip wiring from the DVD player's innards to coil around the rope.",
      "Spin the coin using the disc motor to show electromagnetic induction.",
      "Tie the rope to suspend the coin and measure deflection with the laser pickup."
    ],
    risk: "High without supervision",
    payoff: "STEM cred and curiosity",
    vibe: "Curious"
  }
];

const vibePalette = {
  Resourceful: "#5c6ac4",
  Playful: "#ff7b54",
  Curious: "#0d9488"
};

export default function Home() {
  const [activeScenario, setActiveScenario] = useState(scenarios[0].id);
  const [selectedVibe, setSelectedVibe] = useState("Resourceful");

  const active = useMemo(
    () => scenarios.find((scenario) => scenario.id === activeScenario),
    [activeScenario]
  );

  return (
    <main className={styles.main}>
      <header className={styles.hero}>
        <div className={styles.heroText}>
          <h1>Rope, Coin &amp; Broken DVD Player</h1>
          <p>
            Three random objects. Infinite possibilities. Dive into a pocket lab
            of improvised inventions, high-stakes hijinks, and playful
            storytelling.
          </p>
          <div className={styles.vibeSelector}>
            {Object.entries(vibePalette).map(([vibe, color]) => (
              <button
                key={vibe}
                style={{
                  borderColor: color,
                  backgroundColor:
                    selectedVibe === vibe ? color : "transparent",
                  color: selectedVibe === vibe ? "#0f172a" : "#e2e8f0"
                }}
                onClick={() => setSelectedVibe(vibe)}
              >
                {vibe}
              </button>
            ))}
          </div>
        </div>
        <MashupCanvas accent={vibePalette[selectedVibe]} />
      </header>

      <section className={styles.cards}>
        {scenarios.map((scenario) => (
          <IdeaCard
            key={scenario.id}
            scenario={scenario}
            accent={vibePalette[scenario.vibe]}
            active={activeScenario === scenario.id}
            onSelect={() => setActiveScenario(scenario.id)}
          />
        ))}
      </section>

      <section className={styles.detail}>
        <div className={styles.detailHeader}>
          <span className={styles.badge} style={{ borderColor: vibePalette[active.vibe] }}>
            {active.vibe} energy
          </span>
          <h2>{active.title}</h2>
          <p>{active.description}</p>
          <div className={styles.meta}>
            <span>Risk: {active.risk}</span>
            <span>Payoff: {active.payoff}</span>
          </div>
        </div>
        <ol className={styles.steps}>
          {active.steps.map((step, index) => (
            <li key={index}>{step}</li>
          ))}
        </ol>
      </section>

      <MoodBoard vibe={selectedVibe} accent={vibePalette[selectedVibe]} />
    </main>
  );
}
