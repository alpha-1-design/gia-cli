import { AgentV2 } from "@gia-cli/core/agent"
import { AISDK } from "@gia-cli/core/aisdk"
import { Catalog } from "@gia-cli/core/catalog"
import { CommandV2 } from "@gia-cli/core/command"
import { Credential } from "@gia-cli/core/credential"
import { AppNodeBuilder } from "@gia-cli/core/effect/app-node-builder"
import { LayerNodePlatform } from "@gia-cli/core/effect/app-node-platform"
import { LayerNode } from "@gia-cli/core/effect/layer-node"
import { EventV2 } from "@gia-cli/core/event"
import { FileSystem } from "@gia-cli/core/filesystem"
import { FSUtil } from "@gia-cli/core/fs-util"
import { Integration } from "@gia-cli/core/integration"
import { Location } from "@gia-cli/core/location"
import { Npm } from "@gia-cli/core/npm"
import { PluginV2 } from "@gia-cli/core/plugin"
import { Reference } from "@gia-cli/core/reference"
import { SkillV2 } from "@gia-cli/core/skill"
import { Effect, Layer } from "effect"
import { tempLocationLayer } from "../fixture/location"

const npmLayer = Layer.succeed(
  Npm.Service,
  Npm.Service.of({
    add: () => Effect.succeed({ directory: "", entrypoint: undefined }),
    install: () => Effect.void,
    which: () => Effect.succeed(undefined),
  }),
)

export const PluginTestLayer = AppNodeBuilder.build(
  LayerNode.group([
    FileSystem.node,
    FSUtil.node,
    Location.node,
    Npm.node,
    Credential.node,
    EventV2.node,
    LayerNodePlatform.httpClient,
    PluginV2.node,
    AgentV2.node,
    AISDK.node,
    Catalog.node,
    CommandV2.node,
    Integration.node,
    Reference.node,
    SkillV2.node,
  ]),
  [
    [Location.node, tempLocationLayer],
    [Npm.node, npmLayer],
  ],
)
