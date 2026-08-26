export * as PublicEventManifest from "./public-event-manifest"

import { Event } from "@gia-cli/schema/event"
import { EventManifest } from "@gia-cli/schema/event-manifest"

export const Definitions = EventManifest.ServerDefinitions
export const Latest = Event.latest(Definitions)
