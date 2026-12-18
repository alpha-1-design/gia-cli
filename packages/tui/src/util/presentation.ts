import { logoCellRows, logoPalette, type LogoRgb } from "../logo"

const reset = "\x1b[0m"
const bold = "\x1b[1m"
const dim = "\x1b[90m"

const tones = logoPalette.dark
const rows = logoCellRows(tones)

function fg(color: LogoRgb) {
  return `\x1b[38;2;${color[0]};${color[1]};${color[2]}m`
}

function bg(color: LogoRgb) {
  return `\x1b[48;2;${color[0]};${color[1]};${color[2]}m`
}

function wordmark(pad = "") {
  return rows.map((row) => {
    const cells = row
      .map((cell) => {
        if (cell.char === " ") return " "
        if (cell.bg) return `${fg(cell.fg)}${bg(cell.bg)}${cell.char}${reset}`
        return `${fg(cell.fg)}${cell.char}${reset}`
      })
      .join("")
    return pad + cells
  })
}

export function sessionEpilogue(input: { title: string; sessionID?: string }) {
  const weak = (text: string) => `${dim}${text.padEnd(10, " ")}${reset}`
  return [
    ...wordmark("  "),
    "",
    `  ${weak("Session")}${bold}${input.title}${reset}`,
    `  ${weak("Continue")}${bold}gia-cli -s ${input.sessionID}${reset}`,
    "",
  ].join("\n")
}
