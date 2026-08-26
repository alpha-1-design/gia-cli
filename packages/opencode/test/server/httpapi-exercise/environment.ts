import { Flag } from "@gia-cli/core/flag/flag"
import { Effect } from "effect"
import path from "path"

const preserveExerciseGlobalRoot = !!process.env.GIA_CLI_HTTPAPI_EXERCISE_GLOBAL
export const exerciseGlobalRoot =
  process.env.GIA_CLI_HTTPAPI_EXERCISE_GLOBAL ??
  path.join(process.env.TMPDIR ?? "/tmp", `gia-cli-httpapi-global-${process.pid}`)
process.env.XDG_DATA_HOME = path.join(exerciseGlobalRoot, "data")
process.env.XDG_CONFIG_HOME = path.join(exerciseGlobalRoot, "config")
process.env.XDG_STATE_HOME = path.join(exerciseGlobalRoot, "state")
process.env.XDG_CACHE_HOME = path.join(exerciseGlobalRoot, "cache")
process.env.GIA_CLI_DISABLE_SHARE = "true"
export const exerciseConfigDirectory = path.join(exerciseGlobalRoot, "config", "opencode")
export const exerciseDataDirectory = path.join(exerciseGlobalRoot, "data", "opencode")

const preserveExerciseDatabase = !!process.env.GIA_CLI_HTTPAPI_EXERCISE_DB
export const exerciseDatabasePath =
  process.env.GIA_CLI_HTTPAPI_EXERCISE_DB ??
  path.join(process.env.TMPDIR ?? "/tmp", `gia-cli-httpapi-exercise-${process.pid}.db`)
process.env.GIA_CLI_DB = exerciseDatabasePath
Flag.GIA_CLI_DB = exerciseDatabasePath

export const original = {
  GIA_CLI_SERVER_PASSWORD: Flag.GIA_CLI_SERVER_PASSWORD,
  GIA_CLI_SERVER_USERNAME: Flag.GIA_CLI_SERVER_USERNAME,
}

export const cleanupExercisePaths = Effect.promise(async () => {
  const fs = await import("fs/promises")
  if (!preserveExerciseDatabase) {
    await Promise.all(
      [exerciseDatabasePath, `${exerciseDatabasePath}-wal`, `${exerciseDatabasePath}-shm`].map((file) =>
        fs.rm(file, { force: true }).catch(() => undefined),
      ),
    )
  }
  if (!preserveExerciseGlobalRoot)
    await fs.rm(exerciseGlobalRoot, { recursive: true, force: true }).catch(() => undefined)
})
