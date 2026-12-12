import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import Nav from "./components/Nav.jsx";
import StewardshipFilter from "./components/StewardshipFilter.jsx";
import Footer from "./components/Footer.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <div className="page-content">
      <Nav />
      <section
        id="all-stewardships"
        className="all-projects-page"
        aria-labelledby="h-all-stewardships"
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
          <h1>Participant guidelines</h1>
          <h2>A safe, respectful place to grow.</h2>
          <p>
            These shared expectations keep sessions focused and protect participants. Track 1
            (ages 15–17) requires parent or guardian consent and the participant’s assent; Track 2
            (ages 18–25) requires the participant’s consent. Consent forms are working drafts and
            should be reviewed against local requirements. Confirm safe transport, emergency
            contacts and the safeguarding lead before recruitment. Focus a card to read each guideline.
          </p>
        </div>

        <StewardshipFilter />
      </section>
      <Footer />
    </div>
  </StrictMode>,
);
