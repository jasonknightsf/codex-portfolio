import { ProjectGrid } from '@/components/project-grid';
import Image from 'next/image';
import Link from 'next/link';
import styles from './home.module.css';
/* oxlint-disable next/no-img-element */

const testimonials = [
  {
    quote: 'I was impressed with Jason’s ability to take an idea, iterate on it with research, and ultimately deliver a quality solution for our customers.',
    attribution: 'Jeff Slipko • Head of Growth, Polycam',
  },
  {
    quote: 'With his experience he can be relied upon to know how much of each design task to invest in at every stage of product development, and this makes him a great solo design resource for an early stage company or team lead for a more established organization.',
    attribution: 'Eachan Fletcher • CPO Truehold',
  },
  {
    quote: "Jason's relentless work ethic, thoughtful approach to the design process, his passion for his career and his ability to collaborate make him a rare find in the creative community.",
    attribution: 'Esther Lim • Senior Marketing Manager, Microsoft',
  },
];

const stories = [
  {
    title: 'Working the Problem',
    excerpt: 'Early in my career, armed with a cracked version of Photoshop and a budget HP computer from my dad, I created album covers, flyers, and Flash banners. This exploration of digital and graphic arts offered newfound joy and a creative outlet that felt genuinely exhilarating.',
    image: '/assets/working-the-problem.webp',
    href: 'https://jasonknightsf.com/writings/the-creative-process-working-the-problem',
  },
  {
    title: 'Ramble on',
    excerpt: 'I started playing drums in the 80’s in my parents garage at the age of 14. My dad graciously dropped $250 on a Gretsch 4 piece set at the Sears discount store a few miles from where we lived. I begged my dad for weeks and eventually he gave in.',
    image: '/assets/ramble-on.webp',
    href: 'https://jasonknightsf.com/writings/ramble-on',
  },
  {
    title: 'My mother’s garden',
    excerpt: 'My mom passed away on February 2nd of this year, two days before my 50th birthday and two weeks before I went in for major surgery. I haven’t been able to find the energy to put towards a memorial for her during my recovery so I thought today would be perfect.',
    image: '/assets/mothers-garden.webp',
    href: 'https://jasonknightsf.com/writings/tujma5j3o0mrw99wmwpc63k5h41j8k',
  },
];

export default function Home() {
  return (
    <div className={styles.home} id="top">
      <a className="skip-link" href="#main-content">Skip to content</a>
      <header className={`section-shell ${styles.masthead}`}>
        <a className={styles.wordmark} href="#top">Jason Knight<span>.</span></a>
        <nav aria-label="Primary navigation">
          <a href="#about">About</a>
          <a href="#work">Work</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <main id="main-content" tabIndex={-1}>
        <div className="section-shell">
          <section className={styles.intro} aria-labelledby="hero-title">
            <div className={styles.introCopy}>
              <h1 id="hero-title">Jason Knight</h1>
              <p>Principal Product Designer</p>
              <a className={styles.action} href="#work">Explore selected work <span aria-hidden="true">↓</span></a>
            </div>
            <figure className={styles.portrait}>
              <Image src="/assets/jason-portrait.webp" alt="Jason Knight" width={909} height={909} sizes="(max-width: 680px) 42vw, 28vw" priority />
              <figcaption>San Francisco, California</figcaption>
            </figure>
          </section>

          <section className={styles.about} id="about" aria-labelledby="about-title">
            <h2 id="about-title">About</h2>
            <div>
              <p className={styles.statement}>I thrive at the intersection of quality product design, business and engineering.</p>
              <p className={styles.experience}>
                I cut my teeth at <a href="https://www.expedia.com/">Expedia</a>,{' '}
                <a href="https://www.sofi.com/">SoFi</a> and{' '}
                <a href="https://www.thoughtspot.com/">ThoughtSpot</a>.
              </p>
              <a className={styles.action} href="https://jasonknightsf.com/about">More about me <span aria-hidden="true">↗</span></a>
            </div>
          </section>

          <section className={styles.work} id="work" aria-labelledby="work-title">
            <h2 id="work-title">Selected work</h2>
            <article className={styles.trial} aria-labelledby="trial-title">
              <Link className={styles.trialImage} href="/projects/thoughtspot" aria-label="View the ThoughtSpot Free Trial case study">
                <Image src="/assets/thoughtspot/path-montage-alpha.png" alt="" width={1326} height={853} sizes="(max-width: 680px) 86vw, 65vw" />
              </Link>
              <div className={styles.trialCaption}>
                <div>
                  <h3 id="trial-title">ThoughtSpot Free Trial</h3>
                  <p>Designing a path to value</p>
                </div>
                <Link className={styles.action} href="/projects/thoughtspot">Read case study <span aria-hidden="true">↗</span></Link>
              </div>
            </article>

            <article className={styles.agent} aria-labelledby="agent-title">
              <div>
                <h3 id="agent-title">AgentSpot</h3>
                <p>ThoughtSpot’s platform for building and sharing AI agents and workflows.</p>
                <a className={styles.action} href="https://www.thoughtspot.com/agentspot">View product overview <span aria-hidden="true">↗</span></a>
              </div>
              <figure>
                {/* Launch artwork from https://www.thoughtspot.com/agentspot */}
                <Image src="/assets/agentspot-launch.jpg" alt="Meet AgentSpot launch artwork" width={1280} height={699} sizes="(max-width: 680px) 90vw, 58vw" />
                <figcaption>Launch artwork by ThoughtSpot</figcaption>
              </figure>
            </article>
          </section>
        </div>

        <details className={styles.archive}>
          <summary className="section-shell">Earlier work, writing, and recognition</summary>
          <section className="projects-section" aria-labelledby="projects-title">
            <div className="section-shell"><h2 id="projects-title">Recent projects</h2></div>
            <ProjectGrid />
          </section>

          <section className="testimonials-section" aria-labelledby="testimonials-title">
            <div className="section-shell">
              <h2 id="testimonials-title">Some kind words</h2>
              <div className="testimonial-grid">
                {testimonials.map((testimonial) => (
                  <figure key={testimonial.attribution}>
                    <blockquote>{testimonial.quote}</blockquote>
                    <figcaption>{testimonial.attribution}</figcaption>
                  </figure>
                ))}
              </div>
            </div>
          </section>

          <section className="stories-section section-shell" aria-labelledby="stories-title">
            <h2 id="stories-title">Interesting stories</h2>
            <div className="story-grid">
              {stories.map((story) => (
                <article className="story-card" key={story.title}>
                  <a href={story.href} aria-label={`Read ${story.title}`}><img src={story.image} alt="" width="1000" height="750" /></a>
                  <h3><a href={story.href}>{story.title}</a></h3>
                  <p>{story.excerpt}</p>
                  <a className="text-link" href={story.href}>Read more <span aria-hidden="true">→</span></a>
                </article>
              ))}
            </div>
          </section>

          <section className="community-section" aria-labelledby="community-title">
            <div className="section-shell community-inner">
              <h2 id="community-title">Impacting the design community</h2>
              <div className="community-card">
                <a className="adp-logo" href="https://adplist.org/" aria-label="ADPList">ADP<span>List</span></a>
                <blockquote>
                  Jason is a truly impressive design leader and mentor. We recently had a fascinating conversation delving into UX for both e-commerce and SaaS environments. He takes a deep dive, uncovering insightful details that lead to incredibly comprehensive strategies. His design process itself is remarkably thorough and insightful.
                </blockquote>
                <p className="community-name">Jijo Jacob&nbsp;&nbsp;🇮🇳</p>
                <p>Senior Experience Designer, Publicis Sapient</p>
              </div>
            </div>
          </section>

          <section className="awards-section section-shell" aria-labelledby="awards-title">
            <h2 id="awards-title">Awards</h2>
            <img src="/assets/awards.webp" alt="Jason Knight design awards" width="1500" height="482" />
          </section>
        </details>
      </main>

      <footer className={styles.contact} id="contact" aria-labelledby="contact-title">
        <div className="section-shell footer-inner">
          <div>
            <h2 id="contact-title">Get in touch</h2>
            <a className={styles.email} href="mailto:jknightsf@gmail.com">jknightsf@gmail.com <span aria-hidden="true">↗</span></a>
            <p>Living large in San Francisco</p>
            <a href="tel:+14155966123">415 • 596 • 6123</a>
          </div>
          <nav aria-label="Social media">
            <a href="https://www.linkedin.com/in/jasonknightsf/">LinkedIn</a>
            <a href="https://www.behance.net/jasonknight">Behance</a>
            <a href="https://dribbble.com/jasonknightsf">Dribbble</a>
            <a href="https://jasonknightsf.com/music">Music</a>
          </nav>
        </div>
      </footer>
    </div>
  );
}
