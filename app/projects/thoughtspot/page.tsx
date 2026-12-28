import type { Metadata } from 'next';
import Image from 'next/image';
import styles from './thoughtspot.module.css';

export const metadata: Metadata = {
  title: 'Designing a Path to Value — Jason Knight',
  description: 'Designing a Path to Value',
};

const developerEcosystem = [
  { title: 'USE CASE SELECTION', description: 'A simple entry point for developers with clear value props.', image: '/assets/thoughtspot/developer-use-case-selection.svg', alt: 'Use-case selection screen offering embedding and exploration paths.' },
  { title: 'DEVELOPER PORTAL', description: 'A central hub for tools, resources, and next steps.', image: '/assets/thoughtspot/developer-portal.svg', alt: 'Developer Portal welcome screen with a path into the embed playground.' },
  { title: 'EMBED PLAYGROUND', description: 'Let developers experience the power of ThoughtSpot with real data.', image: '/assets/thoughtspot/developer-embed-playground.svg', alt: 'Embed Playground with configuration, code, and a live analytics preview.' },
  { title: 'DOCS AND API’S', description: 'Everything developers need to build and go deeper.', image: '/assets/thoughtspot/developer-docs-api.svg', alt: 'Developer documentation and API assistant experience.' },
];

export default function ThoughtSpotCaseStudy() {
  return (
    <main className={styles.page} id="main-content">
      <section className={styles.hero} aria-labelledby="case-title">
        <div className={styles.ribbon} aria-hidden="true"><Image src="/assets/thoughtspot/path-ribbon-alpha.png" width={1549} height={928} alt="" priority unoptimized /></div>
        <div className={styles.heroCopy}>
          <h1 id="case-title"><span>DESIGNING A PATH</span> <span>TO VALUE</span></h1>
          <p>ThoughtSpot’s Free Trial had to become more than a product demo. We set out to turn it into a measurable growth engine that could help users find value, reveal buying intent, and create qualified pipeline.</p>
        </div>

        <div className={styles.montage} aria-hidden="true">
          <Image src="/assets/thoughtspot/path-montage-alpha.png" width={1326} height={853} alt="" priority unoptimized />
        </div>

        <dl className={styles.facts}>
          <div><dt>Role</dt><dd>Lead Designer, Growth</dd></div>
          <div><dt>Scope</dt><dd>Product strategy, onboarding, activation, experimentation, PQL signals, lifecycle design, hands-on UX/UI</dd></div>
          <div><dt>Timeline</dt><dd>Late 2024 → V1 launch in 2026</dd></div>
        </dl>
      </section>

      <section className={styles.developerIntro} aria-labelledby="developer-intro-title">
        <Image className={styles.developerWave} src="/assets/thoughtspot/developer-ecosystem-wave.svg" width={2071} height={828} alt="" aria-hidden="true" />

        <div className={styles.developerIntroCopy}>
          <h2 id="developer-intro-title">WE STARTED WITH DEVELOPERS.</h2>
          <p className={styles.goal}>Goal: Get developers to value as quickly as possible.</p>
          <p className={styles.supportingCopy}>ThoughtSpot needed a better Free Trial, and developers were the clearest place to start. I knew the audience from my TSE work, and the core developer ecosystem was already in place.</p>
        </div>

        <div className={styles.developerCards} aria-label="Developer ecosystem progression">
          {developerEcosystem.map((item) => (
            <article className={styles.developerCard} key={item.title}>
              <div className={styles.cardMedia}>
                <Image src={item.image} width={507} height={362} alt={item.alt} unoptimized />
              </div>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className={styles.firstValue} aria-labelledby="first-value-title">
        <div className={styles.firstValueHeader}>
          <p className={styles.sectionIndex}>02</p>
          <h2 id="first-value-title">DEFINE THE FIRST VALUE MOMENT</h2>
          <p className={styles.primaryStatement}>Help a developer create their first ThoughtSpot embed in their own environment.</p>
        </div>

        <div className={styles.activationStage}>
          <div className={styles.playgroundFrame}>
            <Image
              src="/assets/thoughtspot/current-playground.png"
              width={1370}
              height={825}
              alt="The current ThoughtSpot Embed Playground, with customization controls, code editor, live dashboard, and contextual assistance."
              unoptimized
            />
            <span className={styles.playgroundFocus} aria-hidden="true" />
          </div>

          <div className={styles.sequence} aria-label="Developer activation journey">
            <span>Developer Portal</span>
            <strong>Embed Playground</strong>
            <span>Customize / modify code</span>
            <span>Test</span>
            <span>Deploy into their own environment</span>
          </div>
        </div>

        <div className={styles.firstValueFooter}>
          <p className={styles.principle}>Guidance without over-constraining the developer.</p>
          <p className={styles.firstValueSupporting}>The Playground became the center of the journey. We oriented users with lightweight onboarding, video education, and contextual guidance, then got out of the way. Developers could follow the path or explore freely.</p>
        </div>
      </section>
    </main>
  );
}
