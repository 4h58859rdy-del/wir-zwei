// Eure Figuren. Name = so wie ihr euch in der App nennt (Groß/Klein egal).
// Weitere Figuren: Bild (rund, 160x160) in figures/ legen und hier eintragen.
export const FIGURES = [
  { key: "lena", name: "Lena", img: "figures/lena.png" },
  { key: "florian", name: "Florian", img: "figures/florian.png" },
];

export function figureFor(name) {
  const n = String(name ?? "").trim().toLowerCase();
  if (!n) return null;
  return FIGURES.find(f => f.name.toLowerCase() === n || n.startsWith(f.name.toLowerCase().slice(0, 3)))
    ?? null;
}
