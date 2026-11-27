import Reveal from "./common/Reveal.jsx";
import NotFoundScene from "./illustrations/NotFoundScene.jsx";
import { notFound } from "../data/content.js";
import "./NotFoundPage.css";

export default function NotFoundPage() {
  return (
    <div className="nf-page">
      <section className="nf-hero">
        <div className="container">
          <Reveal as="h1" className="nf-title">
            {notFound.title} <span className="text-green">{notFound.highlight}</span>
          </Reveal>

          <Reveal className="nf-scene" delay={90}>
            <NotFoundScene className="nf-scene__art" />
            <p className="nf-scene__code" aria-hidden="true">
              <span className="nf-scene__digits">{notFound.code}</span>
              <span className="nf-scene__label">{notFound.label}</span>
            </p>
          </Reveal>

          <Reveal className="nf-cta" delay={150}>
            <p className="nf-cta__lead">{notFound.lead}</p>
            <div className="nf-cta__actions">
              <a href={notFound.home.href} className="btn btn--dark">
                {notFound.home.label}
              </a>
              <a href={notFound.help.href} className="btn btn--ghost">
                {notFound.help.label}
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
