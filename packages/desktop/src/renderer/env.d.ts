import type { ElectronAPI } from "../preload/types"

declare global {
  interface Window {
    api: ElectronAPI
    __GIA_CLI__?: {
      deepLinks?: string[]
    }
  }
}
