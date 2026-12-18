// GIA CLI wordmark, drawn as pixel art and rendered with half-block characters.
// Each terminal cell holds two vertical pixels: top in the foreground color and
// bottom in the background color.
const GLYPHS: Record<string, string[]> = {
  G: [
    "..########..",
    ".##########.",
    "############",
    "############",
    "####....####",
    "####........",
    "####........",
    "####....####",
    "####....####",
    "############",
    "############",
    ".##########.",
    "..########..",
  ],
  I: [
    "####",
    "####",
    "####",
    "####",
    "####",
    "####",
    "####",
    "####",
    "####",
    "####",
    "####",
    "####",
    "####",
  ],
  A: [
    "..########..",
    ".##########.",
    "############",
    "############",
    "####....####",
    "####....####",
    "####....####",
    "############",
    "############",
    "####....####",
    "####....####",
    "####....####",
    "####....####",
  ],
  " ": ["....", "....", "....", "....", "....", "....", "....", "....", "....", "....", "....", "....", "...."],
  C: [
    "..#######..",
    ".#########.",
    "###########",
    "###########",
    "####.......",
    "####.......",
    "####.......",
    "####.......",
    "####.......",
    "###########",
    "###########",
    ".#########.",
    "..#######..",
  ],
  L: [
    "####.....",
    "####.....",
    "####.....",
    "####.....",
    "####.....",
    "####.....",
    "####.....",
    "####.....",
    "####.....",
    "#########",
    "#########",
    ".########",
    "..#######",
  ],
}

const DEPTH = 2
const GLYPH_GAP = 2
const GLYPH_HEIGHT = 13
const WORD = "GIA CLI"

// Empty cells inside the outline of a letter (counters in A and G). The extruded
// shadow must not fill these, or the letters close up and read wrong.
function buildInterior(face: string[][]) {
  const width = face[0]?.length ?? 0
  const interior = Array.from({ length: GLYPH_HEIGHT }, () => Array.from({ length: width }, () => false))
  for (let y = 0; y < GLYPH_HEIGHT; y++) {
    for (let x = 0; x < width; x++) {
      if (face[y]?.[x] !== ".") continue
      let left = false
      let right = false
      for (let i = 0; i < x; i++) if (face[y]?.[i] === "#") left = true
      for (let i = x + 1; i < width; i++) if (face[y]?.[i] === "#") right = true
      let above = false
      let below = false
      for (let i = 0; i < y; i++) if (face[i]?.[x] === "#") above = true
      for (let i = y + 1; i < GLYPH_HEIGHT; i++) if (face[i]?.[x] === "#") below = true
      interior[y][x] = (left && right) || (above && below)
    }
  }
  return interior
}

function buildRows() {
  const face = Array.from({ length: GLYPH_HEIGHT }, () => "")
  Array.from(WORD).forEach((letter, index) => {
    const glyph = GLYPHS[letter]!
    const gap = index === 0 ? "" : ".".repeat(GLYPH_GAP)
    for (let y = 0; y < GLYPH_HEIGHT; y++) {
      face[y] += gap + glyph[y]
    }
  })
  const width = face[0].length
  const rows = face.map((line) => Array.from(line))
  const interior = buildInterior(rows)
  const grid = Array.from({ length: GLYPH_HEIGHT + DEPTH }, () =>
    Array.from({ length: width + DEPTH }, () => " "),
  )
  for (let d = DEPTH; d >= 1; d--) {
    const shade = d === DEPTH ? "D" : "S"
    for (let y = 0; y < GLYPH_HEIGHT; y++) {
      for (let x = 0; x < width; x++) {
        if (rows[y][x] !== "#") continue
        const dx = x + DEPTH - d
        const dy = y + d
        const fx = dx - DEPTH
        if (fx >= 0 && fx < width && dy < GLYPH_HEIGHT && interior[dy][fx]) continue
        grid[dy][dx] = shade
      }
    }
  }
  for (let y = 0; y < GLYPH_HEIGHT; y++) {
    for (let x = 0; x < width; x++) {
      if (rows[y][x] === "#") grid[y][x + DEPTH] = "F"
    }
  }
  return grid.map((row) => row.join(""))
}

const rows = buildRows()

export const logo = {
  rows,
  width: rows[0]?.length ?? 0,
  height: rows.length,
  subtitle: "The open source AI coding agent.",
}

export type LogoRgb = [number, number, number]

export type LogoPalette = {
  face: LogoRgb
  side: LogoRgb
  deep: LogoRgb
  subtitle: LogoRgb
}

export const logoPalette: Record<"dark" | "light", LogoPalette> = {
  dark: {
    face: [255, 241, 219],
    side: [244, 155, 98],
    deep: [217, 123, 68],
    subtitle: [243, 181, 143],
  },
  light: {
    face: [61, 43, 31],
    side: [217, 116, 59],
    deep: [178, 86, 38],
    subtitle: [184, 92, 40],
  },
}

function tone(char: string, palette: LogoPalette): LogoRgb | undefined {
  if (char === "F") return palette.face
  if (char === "S") return palette.side
  if (char === "D") return palette.deep
  return undefined
}

export type LogoCell = {
  char: string
  fg: LogoRgb
  bg?: LogoRgb
}

export function logoCellRows(palette: LogoPalette): LogoCell[][] {
  const width = logo.width
  const cells: LogoCell[][] = []
  for (let y = 0; y < rows.length; y += 2) {
    const top = rows[y] ?? ""
    const bottom = rows[y + 1] ?? ""
    const row: LogoCell[] = []
    for (let x = 0; x < width; x++) {
      const t = tone(top[x] ?? " ", palette)
      const b = tone(bottom[x] ?? " ", palette)
      if (!t && !b) {
        row.push({ char: " ", fg: palette.face })
        continue
      }
      if (t && b) {
        if (t[0] === b[0] && t[1] === b[1] && t[2] === b[2]) {
          row.push({ char: "█", fg: t })
          continue
        }
        row.push({ char: "▀", fg: t, bg: b })
        continue
      }
      if (t) {
        row.push({ char: "▀", fg: t })
        continue
      }
      row.push({ char: "▄", fg: b! })
    }
    cells.push(row)
  }
  return cells
}

export const go = {
  left: ["    ", "█▀▀▀", "█_^█", "▀▀▀▀"],
  right: ["    ", "█▀▀█", "█__█", "▀▀▀▀"],
}

export const marks = "_^~,"
