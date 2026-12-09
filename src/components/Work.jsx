import { useState } from "react";
import PortalText from "./PortalText";
import { PROJECTS } from "../data/portfolioData";
import { triggerDisintegration } from "./DisintegrationCanvas";

const FILTERS = [
  { key: "all", label: "All" },
  { key: "fullstack", label: "Web Apps" },
  { key: "tool", label: "Productivity" },
];

export default function Work() {
  const [filter, setFilter] = useState("all");
  const [selectedProject, setSelectedProject] = useState(null);

  const visibleProjects =
    filter === "all"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category.includes(filter));

  const openProject = (e, project) => {
    triggerDisintegration(e.currentTarget.getBoundingClientRect(), 60);
    setSelectedProject(project);
  };

  return (
    <section className="work section" id="work">
      <span className="section__subtitle">Selected Builds</span>
      <PortalText as="h2" className="section__title" prefix="Crafted " italic="Products" />

      <div className="work__filters">
        {FILTERS.map((f) => (
          <span
            key={f.key}
            className={`work__item ${filter === f.key ? "active-work" : ""}`}
            onClick={() => setFilter(f.key)}
          >
            {f.label}
          </span>
        ))}
      </div>

      <div className="work__container container grid">
        {visibleProjects.map((project) => (
          <article
            key={project.id}
            className="work__card work__card--clickable"
            onClick={(e) => openProject(e, project)}
          >
            <div className="work__generative">
              <img
                src={project.previewImg}
                alt={`${project.title} preview`}
                className="work__preview-img"
              />
            </div>

            <div className="work__content">
              <span className="work__kicker">{project.badge}</span>
              <h3 className="work__title">{project.title}</h3>
              <p className="work__desc">{project.desc}</p>
              <div className="work__actions">
                <span className="work__button">
                  Explore Project <i className="bx bx-right-arrow-alt work__icon" />
                </span>
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="work__ext"
                  onClick={(e) => e.stopPropagation()}
                  title="Open Live Site"
                >
                  <i className="bx bx-link-external" />
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>

      {selectedProject && (
        <div
          className="project-modal"
          role="dialog"
          aria-modal="true"
          onClick={() => setSelectedProject(null)}
        >
          <div className="project-modal__dialog" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="project-modal__close"
              onClick={() => setSelectedProject(null)}
              aria-label="Close project details"
            >
              <i className="bx bx-x" />
            </button>

            <div className="project-modal__media">
              <img
                src={selectedProject.previewImg}
                alt={selectedProject.title}
                className="project-modal__img"
              />
            </div>

            <div className="project-modal__body">
              <span className="project-modal__badge">{selectedProject.badge}</span>
              <h3 className="project-modal__title">{selectedProject.title}</h3>
              <p className="project-modal__subtitle">{selectedProject.subtitle}</p>

              <div className="project-modal__block">
                <h4>What It Does</h4>
                <p>{selectedProject.whatItDoes}</p>
              </div>

              <div className="project-modal__block">
                <h4>Highlights</h4>
                <ul className="project-modal__list">
                  {selectedProject.features.map((feat) => (
                    <li key={feat}>
                      <i className="bx bx-check-circle" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="project-modal__tags">
                {selectedProject.techStack.map((tech) => (
                  <span key={tech} className="project-modal__tag">
                    {tech}
                  </span>
                ))}
              </div>

              <a
                href={selectedProject.url}
                target="_blank"
                rel="noopener noreferrer"
                className="button project-modal__cta"
              >
                Visit Live Product <i className="bx bx-link-external" />
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
