import { RGBA } from "@opentui/core"
import { For } from "solid-js"
import { useTheme } from "../context/theme"
import { logo, logoCellRows, logoPalette, type LogoRgb } from "../logo"

function rgba(color: LogoRgb) {
  return RGBA.fromInts(color[0], color[1], color[2])
}

export function Logo() {
  const { mode } = useTheme()

  const rows = () =>
    logoCellRows(logoPalette[mode()]).map((row) =>
      row.map((cell) => ({
        char: cell.char,
        fg: rgba(cell.fg),
        bg: cell.bg ? rgba(cell.bg) : undefined,
      })),
    )

  const subtitle = () => rgba(logoPalette[mode()].subtitle)

  return (
    <box alignItems="center">
      <For each={rows()}>
        {(row) => (
          <box flexDirection="row">
            <For each={row}>
              {(cell) => (
                <text fg={cell.fg} bg={cell.bg} selectable={false}>
                  {cell.char}
                </text>
              )}
            </For>
          </box>
        )}
      </For>
      <text fg={subtitle()} selectable={false}>
        {logo.subtitle}
      </text>
    </box>
  )
}
