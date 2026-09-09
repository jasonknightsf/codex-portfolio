/* oxlint-disable next/no-img-element */

const links = [
  ['Home', '#main-content'],
  ['Projects', 'https://jasonknightsf.com/projects'],
  ['Thoughts', 'https://jasonknightsf.com/writings'],
  ['Music', 'https://jasonknightsf.com/music'],
  ['About', 'https://jasonknightsf.com/about'],
];

export function SiteHeader() {
  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <header className="site-header">
        <div className="section-shell header-inner">
          <a href="#main-content" aria-label="Jason Knight Product Design home">
            <img className="brand-logo" src="/assets/logo.webp" alt="Jason Knight — Product Design & Creative Leadership" width="1000" height="171" />
          </a>
          <nav className="desktop-nav" aria-label="Primary navigation">
            {links.map(([label, href], index) => (
              <a href={href} aria-current={index === 0 ? 'page' : undefined} key={label}>{label}</a>
            ))}
          </nav>
          <details className="mobile-nav">
            <summary>Menu</summary>
            <nav aria-label="Primary mobile navigation">
              {links.map(([label, href]) => <a href={href} key={label}>{label}</a>)}
            </nav>
          </details>
        </div>
      </header>
    </>
  );
}
