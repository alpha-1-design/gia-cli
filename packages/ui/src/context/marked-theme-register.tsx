import { registerCustomTheme } from "@pierre/diffs"
import { GiaTheme } from "./marked-theme"

let registered = false

export function registerGiaTheme() {
  if (registered) return
  registered = true
  registerCustomTheme("GIA CLI", () => Promise.resolve(GiaTheme))
}
