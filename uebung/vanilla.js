import { initialParticipants } from "../src/participants.js";

const participants = initialParticipants.map((person) => ({ ...person }));
const list = document.querySelector("#participants");
const presentOnly = document.querySelector("#present-only");

function updateRow(row, status, present) {
  // TODO 2: Setze die Klasse is-present per classList.toggle(klasse, present).
  // Setze auch den sichtbaren Status mit textContent.
}

function renderParticipants() {
  list.replaceChildren();

  // TODO 3: Leite später aus presentOnly.checked die sichtbare Liste ab.
  participants.forEach((person) => {
    // TODO 1: Erzeuge li, button und span mit createElement().
    // Beschrifte den Button, rufe updateRow() auf und hänge die Zeile an.
    // TODO 2: Registriere einen Klick-Listener am Button. Ändere person.present
    // und aktualisiere die Zeile. Rendere bei aktivem Filter erneut.
  });
}

// TODO 3: Registriere einmalig den change-Listener an presentOnly.
renderParticipants();
