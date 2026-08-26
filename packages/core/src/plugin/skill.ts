/// <reference path="../markdown.d.ts" />

export * as SkillPlugin from "./skill"

import { define } from "./internal"
import { Effect } from "effect"
import { AbsolutePath } from "../schema"
import { SkillV2 } from "../skill"
import customizeGiaCliContent from "./skill/customize-gia-cli.md" with { type: "text" }

export const CustomizeOpencodeContent = customizeGiaCliContent

export const Plugin = define({
  id: "skill",
  effect: Effect.fn(function* (ctx) {
    yield* ctx.skill.transform((draft) => {
      draft.source(
        SkillV2.EmbeddedSource.make({
          type: "embedded",
          skill: SkillV2.Info.make({
            name: "customize-gia-cli",
            description:
              "Use ONLY when the user is editing or creating gia-cli's own configuration: gia-cli.json, gia-cli.jsonc, files under .gia-cli/, or files under ~/.config/gia-cli/. Also use when creating or fixing gia-cli agents, subagents, commands, skills, plugins, MCP servers, or permission rules. Do not use for the user's own application code, or for any project that is not configuring gia-cli itself.",
            location: AbsolutePath.make("/builtin/customize-gia-cli.md"),
            content: CustomizeOpencodeContent,
          }),
        }),
      )
    })
  }),
})
