import { run as runTui, type TuiInput } from "@gia-cli/tui"
import { Global } from "@gia-cli/core/global"
import { AppNodeBuilder } from "@gia-cli/core/effect/app-node-builder"
import { Effect } from "effect"

export function run(input: TuiInput) {
  return runTui(input).pipe(Effect.provide(AppNodeBuilder.build(Global.node)))
}
