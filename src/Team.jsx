import React from "react";
import "./team.css";

const people = [
  {
    "name": "Iva Boričević",
    "role": "Industrial Energy Lead",
    "bio": "Defines the plant context a reviewer needs before deciding whether an energy change warrants action.",
    "image": "/team-portraits/iva-boricevic.jpg"
  },
  {
    "name": "Boris Vukelić",
    "role": "Measurement Systems Lead",
    "bio": "Maps meter readings and operating context to the evidence used to explain a change.",
    "image": "/team-portraits/boris-vukelic.jpg"
  },
  {
    "name": "Marina Oršuš",
    "role": "Product Designer",
    "bio": "Designs the case workbench so analysts can inspect the record and hand it to the next reviewer.",
    "image": "/team-portraits/marina-orsus.jpg"
  }
];

export function Team({ standalone = false }) {
  const Heading = standalone ? "h1" : "h2";
  return (
    <section className="portfolio-team team-watttrace" id="team" aria-labelledby="team-heading">
      <div className="portfolio-team-inner">
        <header className="portfolio-team-intro">
          <p className="portfolio-team-location">Zagreb, Croatia</p>
          <Heading className="portfolio-team-heading" id="team-heading">Meet the WattTrace team</Heading>
          <p>The perspectives behind WattTrace’s work on turning industrial energy readings into reviewable cases.</p>
        </header>
        <ul className="portfolio-team-profiles" role="list">
          {people.map(({ name, role, bio, image }) => (
            <li key={name}>
              <article className="portfolio-team-profile">
                <div className="portfolio-team-photo">
                  <img src={image} alt="" width="508" height="824" loading="lazy" decoding="async" />
                </div>
                <div className="portfolio-team-copy">
                  <h3>{name}</h3>
                  <p className="portfolio-team-role">{role}</p>
                  <p>{bio}</p>
                </div>
              </article>
            </li>
          ))}
        </ul>
        {!standalone && (
          <p className="portfolio-team-page-link">
            <a href="/team/">View the Team page <span aria-hidden="true">↗</span></a>
          </p>
        )}
        <p className="portfolio-team-note">Fictional team profiles with generated portraits.</p>
      </div>
    </section>
  );
}
