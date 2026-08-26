export * as File from "./file"

import { Revert } from "@gia-cli/schema/revert"

export const Diff = Revert.FileDiff
export type Diff = typeof Diff.Type
