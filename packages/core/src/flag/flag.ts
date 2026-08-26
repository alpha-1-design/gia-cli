import { Config } from "effect"

export function truthy(key: string) {
  const value = process.env[key]?.toLowerCase()
  return value === "true" || value === "1"
}

const copy = process.env["GIA_CLI_EXPERIMENTAL_DISABLE_COPY_ON_SELECT"]
const fff = process.env["GIA_CLI_DISABLE_FFF"]

function enabledByExperimental(key: string) {
  return process.env[key] === undefined ? truthy("GIA_CLI_EXPERIMENTAL") : truthy(key)
}

export const Flag = {
  OTEL_EXPORTER_OTLP_ENDPOINT: process.env["OTEL_EXPORTER_OTLP_ENDPOINT"],
  OTEL_EXPORTER_OTLP_HEADERS: process.env["OTEL_EXPORTER_OTLP_HEADERS"],

  GIA_CLI_AUTO_HEAP_SNAPSHOT: truthy("GIA_CLI_AUTO_HEAP_SNAPSHOT"),
  GIA_CLI_GIT_BASH_PATH: process.env["GIA_CLI_GIT_BASH_PATH"],
  GIA_CLI_CONFIG: process.env["GIA_CLI_CONFIG"],
  GIA_CLI_CONFIG_CONTENT: process.env["GIA_CLI_CONFIG_CONTENT"],
  GIA_CLI_DISABLE_AUTOUPDATE: truthy("GIA_CLI_DISABLE_AUTOUPDATE"),
  GIA_CLI_ALWAYS_NOTIFY_UPDATE: truthy("GIA_CLI_ALWAYS_NOTIFY_UPDATE"),
  GIA_CLI_DISABLE_PRUNE: truthy("GIA_CLI_DISABLE_PRUNE"),
  GIA_CLI_DISABLE_TERMINAL_TITLE: truthy("GIA_CLI_DISABLE_TERMINAL_TITLE"),
  GIA_CLI_SHOW_TTFD: truthy("GIA_CLI_SHOW_TTFD"),
  GIA_CLI_DISABLE_AUTOCOMPACT: truthy("GIA_CLI_DISABLE_AUTOCOMPACT"),
  GIA_CLI_DISABLE_MODELS_FETCH: truthy("GIA_CLI_DISABLE_MODELS_FETCH"),
  GIA_CLI_DISABLE_MOUSE: truthy("GIA_CLI_DISABLE_MOUSE"),
  GIA_CLI_FAKE_VCS: process.env["GIA_CLI_FAKE_VCS"],
  GIA_CLI_SERVER_PASSWORD: process.env["GIA_CLI_SERVER_PASSWORD"],
  GIA_CLI_SERVER_USERNAME: process.env["GIA_CLI_SERVER_USERNAME"],
  GIA_CLI_DISABLE_FFF: fff === undefined ? process.platform === "win32" : truthy("GIA_CLI_DISABLE_FFF"),

  // Experimental
  GIA_CLI_EXPERIMENTAL_FILEWATCHER: Config.boolean("GIA_CLI_EXPERIMENTAL_FILEWATCHER").pipe(
    Config.withDefault(false),
  ),
  GIA_CLI_EXPERIMENTAL_DISABLE_FILEWATCHER: Config.boolean("GIA_CLI_EXPERIMENTAL_DISABLE_FILEWATCHER").pipe(
    Config.withDefault(false),
  ),
  GIA_CLI_EXPERIMENTAL_DISABLE_COPY_ON_SELECT:
    copy === undefined ? process.platform === "win32" : truthy("GIA_CLI_EXPERIMENTAL_DISABLE_COPY_ON_SELECT"),
  GIA_CLI_MODELS_URL: process.env["GIA_CLI_MODELS_URL"],
  GIA_CLI_MODELS_PATH: process.env["GIA_CLI_MODELS_PATH"],
  GIA_CLI_DB: process.env["GIA_CLI_DB"],

  GIA_CLI_WORKSPACE_ID: process.env["GIA_CLI_WORKSPACE_ID"],
  GIA_CLI_EXPERIMENTAL_WORKSPACES: enabledByExperimental("GIA_CLI_EXPERIMENTAL_WORKSPACES"),

  // Evaluated at access time (not module load) because tests, the CLI, and
  // external tooling set these env vars at runtime.
  get GIA_CLI_DISABLE_PROJECT_CONFIG() {
    return truthy("GIA_CLI_DISABLE_PROJECT_CONFIG")
  },
  get GIA_CLI_EXPERIMENTAL_REFERENCES() {
    return enabledByExperimental("GIA_CLI_EXPERIMENTAL_REFERENCES")
  },
  get GIA_CLI_TUI_CONFIG() {
    return process.env["GIA_CLI_TUI_CONFIG"]
  },
  get GIA_CLI_CONFIG_DIR() {
    return process.env["GIA_CLI_CONFIG_DIR"]
  },
  get GIA_CLI_PURE() {
    return truthy("GIA_CLI_PURE")
  },
  get GIA_CLI_PERMISSION() {
    return process.env["GIA_CLI_PERMISSION"]
  },
  get GIA_CLI_PLUGIN_META_FILE() {
    return process.env["GIA_CLI_PLUGIN_META_FILE"]
  },
  get GIA_CLI_CLIENT() {
    return process.env["GIA_CLI_CLIENT"] ?? "cli"
  },
}
