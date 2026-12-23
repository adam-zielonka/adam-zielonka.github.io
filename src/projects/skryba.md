---
id: "skryba"
name: "Skryba"
category: "App"
summary: "A self-hosted writing studio for books, journals and loose texts that keeps every version."
stack: ["TypeScript", "React", "Node.js", "SQLite"]
source: "https://github.com/adam-zielonka/skryba"
demo: "https://adam-zielonka.github.io/skryba/"
order: 22
---

### The idea

One place for everything written on paper, by voice or at the keyboard. Books keep their chapters in order, with an outline, word goals and export to EPUB, DOCX, PDF or Markdown. Journals arrange entries by date, and folders hold loose texts. It works on a computer and a phone, also offline. The interface is in Polish.

### How it works

The server stores texts in SQLite as an append-only log of events, and the browser rebuilds the library from it using the same TypeScript code. Edits wait in a local queue until the network returns; if two devices change the same text, both versions are kept. Claude reads photos of handwritten pages and helps with proofreading, while a transcription program such as Whisper can turn recordings into text. The public demo runs entirely in the browser with sample texts and sample Claude answers, and forgets changes on refresh.
