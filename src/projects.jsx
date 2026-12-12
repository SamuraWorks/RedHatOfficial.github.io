import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import Nav from "./components/Nav.jsx";
import ProjectFilter from "./components/ProjectFilter.jsx";
import Footer from "./components/Footer.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <div className="page-content">
      <Nav />
      <section
        id="all-projects"
        className="all-projects-page"
        aria-labelledby="h-all-projects"
      >
        <div
          className="all-projects-bg-bubble all-projects-bg-bubble-a"
          aria-hidden="true"
        ></div>
        <div
          className="all-projects-bg-bubble all-projects-bg-bubble-b"
          aria-hidden="true"
        ></div>

        <div className="all-projects-intro">
          <h1>The CALL Academy curriculum</h1>
          <h2>Two tracks. Four pillars. Twelve sessions each.</h2>
          <p>
            Track 1 (ages 15–17) builds foundations in character, faith and responsibility. Track 2
            (ages 18–25) applies leadership to work, family, church and community. Search a session
            or filter by track; focus a card to read its objective, Scripture, activity and take-home challenge.
          </p>
        </div>

        <ProjectFilter />
      </section>
      <Footer />
    </div>
  </StrictMode>,
);
