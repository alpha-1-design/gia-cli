import { Context } from "effect"
import type { InstanceContext } from "@/project/instance-context"
import type { WorkspaceV2 } from "@gia-cli/core/workspace"

export const InstanceRef = Context.Reference<InstanceContext | undefined>("~gia-cli/InstanceRef", {
  defaultValue: () => undefined,
})

export const WorkspaceRef = Context.Reference<WorkspaceV2.ID | undefined>("~gia-cli/WorkspaceRef", {
  defaultValue: () => undefined,
})
