declare global {
  const GIA_CLI_VERSION: string
  const GIA_CLI_CHANNEL: string
}

export const InstallationVersion = typeof GIA_CLI_VERSION === "string" ? GIA_CLI_VERSION : "local"
export const InstallationChannel = typeof GIA_CLI_CHANNEL === "string" ? GIA_CLI_CHANNEL : "local"
export const InstallationLocal = InstallationChannel === "local"
