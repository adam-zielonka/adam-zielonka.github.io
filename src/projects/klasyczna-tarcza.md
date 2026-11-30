---
id: "klasyczna-tarcza"
name: "Klasyczna"
category: "App"
summary: "A classic analog watch face for the Garmin Instinct 2S, with the date along the screen's cut corners."
stack: ["Monkey C", "Connect IQ", "Python"]
source: "https://github.com/adam-zielonka/klasyczna-tarcza"
releases: "https://github.com/adam-zielonka/klasyczna-tarcza/releases/latest"
order: 21
---

### The idea

A legible analog face for the Garmin Instinct 2S, with a numeral at every hour, the moon phase and the date where the hands never reach. The weekday, day of the month and month run diagonally along three cut corners of the screen, in Polish. It comes in a dark and a light variant that can be installed side by side.

### How it works

The watch has a 163 × 156 one-bit display and cannot rotate text, so a Python script renders every corner label as a rotated bitmap set against the cut edge. It also finds the largest dial that leaves room for the labels and hands that radius to the Monkey C code. The dial ticks continue under the round subscreen window, where the moon phase is computed from the mean synodic month. Signed builds of both variants are available in GitHub Releases.
