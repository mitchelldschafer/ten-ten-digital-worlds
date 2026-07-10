import Link from "next/link";

const worlds = [
  ["01", "Aether", "A museum for impossible matter", "#d9ff52"],
  ["02", "Verdant", "A living field guide", "#ff7b54"],
  ["03", "Kinetic", "Type with a pulse", "#ef3b2d"],
  ["04", "Nocturne", "Radio after midnight", "#c7a7ff"],
  ["05", "Playform", "Geometry learns to play", "#ff4f87"],
  ["06", "Abyss", "An archive beneath light", "#5fffe3"],
  ["07", "Chronos", "Time, held in suspension", "#d1a15d"],
  ["08", "Neon Drift", "A midnight velocity study", "#ff355e"],
  ["09", "Paper Moon", "Culture on a strange orbit", "#fd5d2d"],
  ["10", "Signal / Noise", "A machine dreaming in data", "#00ff88"],
] as const;

const slugs = ["aether", "verdant", "kinetic", "nocturne", "playform", "abyss", "chronos", "neon-drift", "paper-moon", "signal-noise"];

export default function Home() {
  return (
    <main className="lobby">
      <header className="lobby-nav">
        <Link href="/" className="wordmark">TEN / TEN</Link>
        <div className="lobby-nav__right"><span>GPT–5.6 / WEB STUDIES</span><Link href="/guide">PROCESS GUIDE ↗</Link></div>
      </header>
      <section className="lobby-hero">
        <p className="eyebrow">AN INDEPENDENT DIGITAL EXHIBITION · MMXXVI</p>
        <h1>Ten worlds.<br/><i>Zero</i> templates.</h1>
        <div className="lobby-intro">
          <p>Ten original experiments in interface, motion, typography, code and atmosphere.</p>
          <span className="scroll-hint">SCROLL TO ENTER<br/>↓</span>
        </div>
      </section>
      <section className="world-list" aria-label="The ten websites">
        {worlds.map(([num, title, blurb, color], index) => (
          <Link className="world-row" href={`/${slugs[index]}`} key={title} style={{"--accent": color} as React.CSSProperties}>
            <span className="world-row__num">{num}</span>
            <span className="world-row__title">{title}</span>
            <span className="world-row__blurb">{blurb}</span>
            <span className="world-row__arrow">↗</span>
          </Link>
        ))}
      </section>
      <footer className="lobby-footer"><span>DESIGNED & ENGINEERED WITH GPT–5.6</span><span>10 EXPERIENCES · 1 COLLECTION</span></footer>
    </main>
  );
}
