/* oxlint-disable next/no-img-element */

const projects = [
  {
    title: 'Rent view',
    description: 'Rent view helps landlords manage rent payments and transactions.',
    image: '/assets/rent-view.webp',
    href: 'https://jasonknightsf.com/projects/rent-view',
    cta: 'View case study',
  },
  {
    title: 'SoFi - Personal loans optimization tests',
    description: 'At SoFi, I helped to optimize the UX for the PL application process, the companies highest revenue generating product.',
    image: '/assets/sofi.webp',
    href: 'https://jasonknightsf.com/projects/sofi',
    cta: 'Review case study',
  },
  {
    title: 'Hotwire design review',
    description: 'This is a showcase of a few successful projects I owned and completed from 2014 to 2018.',
    image: '/assets/hotwire.webp',
    href: 'https://jasonknightsf.com/projects/hotwire',
    cta: 'View case study',
  },
  {
    title: 'NestEgg - Design review',
    description: 'Completed projects while with NestEgg. I was head of Design, responsible for executing UX, UI, research and usability testing for all of these projects.',
    image: '/assets/nestegg.webp',
    href: 'https://jasonknightsf.com/projects',
    cta: 'View the case study',
  },
];

export function ProjectGrid() {
  return (
    <div className="project-grid section-shell">
      {projects.map((project) => (
        <article className="project-card" key={project.title}>
          <img src={project.image} alt="" width="1000" height="750" />
          <h3>{project.title}</h3>
          <p>{project.description}</p>
          <a className="project-link" href={project.href}>{project.cta}</a>
        </article>
      ))}
    </div>
  );
}
