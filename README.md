# DOM PowerSession

Übungsprojekt zur 60-minütigen Schulung **DOM Manipulation mit JavaScript und React**. Die drei Übungen verwenden JavaScript bzw. JSX und laufen über denselben Vite-Server.

## Lokal starten

Du brauchst Node.js 20.19+ innerhalb der 20er-Reihe oder Node.js 22.12+. Entpacke die ZIP-Datei, öffne den Ordner `DOM_PowerSession` im Terminal und führe aus:

```bash
npm ci
npm run dev
```

Öffne die Adresse aus dem Terminal, normalerweise <http://localhost:5173>. Wähle auf der Startseite die gewünschte Übung. Die TODOs stehen in `uebung/`. Du kannst die Musterlösungen aus `loesung/` parallel in einem zweiten Tab öffnen. Beide Starterlisten beginnen leer.

## Übungen

| Zeit im Kurs | Datei zum Bearbeiten | Aufgabe |
|---|---|---|
| 00–20 min | `uebung/vanilla.js` | Untersuche die leere `ul` in den DevTools. Baue pro Person eine Zeile mit `forEach()`, `createElement()` und `append()`. Rufe `updateRow()` für den Startzustand auf. |
| 20–32 min | `uebung/vanilla.js` | Ergänze den Klick-Listener, ändere `present` und setze Klasse und Text. Definiere in der Konsole `const row = document.querySelector("#participants li")` und probiere zuerst `row.classList.toggle("is-present")` und dann zweimal `row.classList.toggle("is-present", true)`. |
| 32–43 min | `uebung/react.jsx` | Baue dieselbe Liste mit `map()`, stabiler `key`, `onClick` und `className`. Nutze einen funktionalen State-Setter und erstelle für die angeklickte Person ein neues Objekt. |
| 43–54 min | `uebung/shadow.jsx` | Hänge eine offene Shadow Root an den Host, erzeuge den internen Button und prüfe Selektoren und Hintergrundfarben. Als Bonus rendere einen React-Button in einer zweiten Shadow Root. |
| 54–60 min | `uebung/vanilla.js` | Aktiviere den vorbereiteten Filter „Nur Anwesende anzeigen“. Übertrage ihn anschließend bei Bedarf nach React. |

## So prüfst du deine Lösung

- **Liste:** Ada, Sam und Mina erscheinen einmal. Nur Ada ist anfangs anwesend und hervorgehoben.
- **Klick:** Klicke Sam zweimal. Text und Klasse wechseln gemeinsam. Bei den anderen Personen ändert sich nichts.
- **Filter:** Lade die Seite neu und aktiviere die Checkbox. Nur Ada ist sichtbar. Klicke Ada, damit die Liste leer wird. Deaktiviere die Checkbox. Alle drei Personen sind wieder sichtbar und abwesend.
- **Shadow DOM:** Orange liegt im Dokument, Blau im Shadow DOM. `document.querySelector("#inside")` ergibt `null`, `host.shadowRoot.querySelector("#inside")` liefert den Button einer offenen Root. Definiere in der Konsole vorher `const host = document.querySelector("#demo-host")`.

`npm run build` baut alle Übungs- und Lösungsseiten. Mit `npm run preview` kannst du den Build lokal öffnen.
