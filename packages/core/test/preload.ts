import path from "path"

process.env.GIA_CLI_DB = ":memory:"
process.env.GIA_CLI_MODELS_PATH = path.join(import.meta.dir, "plugin", "fixtures", "models-dev.json")
process.env.GIA_CLI_DISABLE_MODELS_FETCH = "true"
