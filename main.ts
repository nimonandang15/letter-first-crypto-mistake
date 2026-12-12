import { mkdirSync, writeFileSync } from "node:fs";

const lines = [
  "Hey, I saw the screenshot before you deleted it.",
  "",
  "I know that stomach-drop: forty dollars to an address that looked right, and you refreshing the explorer like it might change its mind. It won't. That stings worse than the money.",
  "",
  "So when a stranger writes, \"I can recover it — just verify your wallet,\" close it. Tonight's one lesson: the first mistake costs what it costs, but shame rushes us into a second, worse one. Nobody who could undo it needs your seed phrase or a rescue fee.",
  "",
  "Phone face-down. I'll bring tea and fried bananas; tomorrow we'll do the next transfer together, slowly, out loud. You paid the tuition once; don't pay again to prove you learned.",
  "",
  "In your corner,",
  "me",
];

const text = lines.join("\n") + "\n";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text, "utf8");
console.log(text.length);
