import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import { initialParticipants } from "../src/participants.js";

function App() {
  const [participants, setParticipants] = useState(initialParticipants);
  const [presentOnly, setPresentOnly] = useState(false);

  function togglePresence(id) {
    // TODO 1: Verwende setParticipants(current => current.map(...)).
    // Erzeuge für die passende ID ein neues Objekt mit umgekehrtem present.
  }

  // TODO 2: Leite visibleParticipants aus participants und presentOnly ab.
  return (
    <>
      <label>
        <input
          type="checkbox"
          checked={presentOnly}
          onChange={(event) => setPresentOnly(event.target.checked)}
        />
        {" "}Nur Anwesende anzeigen
      </label>
      <ul aria-label="Teilnehmende">
        {/* TODO 1: Verwende map() für li, button und Status.
            Setze key, className und onClick.
            TODO 2: Verwende dann visibleParticipants.map(). */}
      </ul>
    </>
  );
}

createRoot(document.querySelector("#root")).render(<App />);
