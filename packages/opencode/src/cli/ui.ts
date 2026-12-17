import { EOL } from "os"
import { Schema } from "effect"
import { logo as mark, logoCellRows, logoPalette, type LogoRgb } from "./logo"

export class CancelledError extends Schema.TaggedErrorClass<CancelledError>()("UICancelledError", {}) {}

export const Style = {
  TEXT_HIGHLIGHT: "\x1b[96m",
  TEXT_HIGHLIGHT_BOLD: "\x1b[96m\x1b[1m",
  TEXT_DIM: "\x1b[90m",
  TEXT_DIM_BOLD: "\x1b[90m\x1b[1m",
  TEXT_NORMAL: "\x1b[0m",
  TEXT_NORMAL_BOLD: "\x1b[1m",
  TEXT_WARNING: "\x1b[93m",
  TEXT_WARNING_BOLD: "\x1b[93m\x1b[1m",
  TEXT_DANGER: "\x1b[91m",
  TEXT_DANGER_BOLD: "\x1b[91m\x1b[1m",
  TEXT_SUCCESS: "\x1b[92m",
  TEXT_SUCCESS_BOLD: "\x1b[92m\x1b[1m",
  TEXT_INFO: "\x1b[94m",
  TEXT_INFO_BOLD: "\x1b[94m\x1b[1m",
}

export function println(...message: string[]) {
  print(...message)
  process.stderr.write(EOL)
}

export function print(...message: string[]) {
  blank = false
  process.stderr.write(message.join(" "))
}

let blank = false
export function empty() {
  if (blank) return
  println("" + Style.TEXT_NORMAL)
  blank = true
}

export function logo(pad?: string) {
  const tones = logoPalette.dark
  const rows = logoCellRows(tones)
  const prefix = pad ?? ""

  if (!process.stdout.isTTY && !process.stderr.isTTY) {
    const lines = rows.map((row) => (prefix + row.map((cell) => cell.char).join("")).trimEnd())
    lines.push(prefix + mark.subtitle)
    return lines.join(EOL)
  }

  const reset = "\x1b[0m"
  const fg = (color: LogoRgb) => `\x1b[38;2;${color[0]};${color[1]};${color[2]}m`
  const bg = (color: LogoRgb) => `\x1b[48;2;${color[0]};${color[1]};${color[2]}m`
  const lines = rows.map((row) => {
    const cells = row
      .map((cell) => {
        if (cell.char === " ") return " "
        if (cell.bg) return `${fg(cell.fg)}${bg(cell.bg)}${cell.char}${reset}`
        return `${fg(cell.fg)}${cell.char}${reset}`
      })
      .join("")
    return prefix + cells
  })
  lines.push(prefix + fg(tones.subtitle) + mark.subtitle + reset)
  return lines.join(EOL)
}

export async function input(prompt: string): Promise<string> {
  const readline = require("readline")
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  })

  return new Promise((resolve) => {
    rl.question(prompt, (answer: string) => {
      rl.close()
      resolve(answer.trim())
    })
  })
}

export function error(message: string) {
  if (message.startsWith("Error: ")) {
    message = message.slice("Error: ".length)
  }
  println(Style.TEXT_DANGER_BOLD + "Error: " + Style.TEXT_NORMAL + message)
}

export function markdown(text: string): string {
  return text
}

export * as UI from "./ui"
