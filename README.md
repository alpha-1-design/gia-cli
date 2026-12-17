<p align="center">
  <picture>
    <source srcset="packages/web/src/assets/logo-dark.svg" media="(prefers-color-scheme: dark)">
    <source srcset="packages/web/src/assets/logo-light.svg" media="(prefers-color-scheme: light)">
    <img src="packages/web/src/assets/logo-light.svg" alt="GIA CLI logo" width="420">
  </picture>
</p>
<p align="center">The open source AI coding agent.</p>
<p align="center">
  <a href="https://opencode.ai/discord"><img alt="Discord" src="https://img.shields.io/discord/1391832426048651334?style=flat-square&label=discord" /></a>
  <a href="https://www.npmjs.com/package/opencode-ai"><img alt="npm" src="https://img.shields.io/npm/v/opencode-ai?style=flat-square" /></a>
  <a href="https://github.com/alpha-1-design/gia-cli/actions/workflows/publish.yml"><img alt="Build status" src="https://img.shields.io/github/actions/workflow/status/alpha-1-design/gia-cli/publish.yml?style=flat-square&branch=dev" /></a>
</p>

<p align="center">
  <a href="README.md">English</a> |
  <a href="README.zh.md">简体中文</a> |
  <a href="README.zht.md">繁體中文</a> |
  <a href="README.ko.md">한국어</a> |
  <a href="README.de.md">Deutsch</a> |
  <a href="README.es.md">Español</a> |
  <a href="README.fr.md">Français</a> |
  <a href="README.it.md">Italiano</a> |
  <a href="README.da.md">Dansk</a> |
  <a href="README.ja.md">日本語</a> |
  <a href="README.pl.md">Polski</a> |
  <a href="README.ru.md">Русский</a> |
  <a href="README.bs.md">Bosanski</a> |
  <a href="README.ar.md">العربية</a> |
  <a href="README.no.md">Norsk</a> |
  <a href="README.br.md">Português (Brasil)</a> |
  <a href="README.th.md">ไทย</a> |
  <a href="README.tr.md">Türkçe</a> |
  <a href="README.uk.md">Українська</a> |
  <a href="README.bn.md">বাংলা</a> |
  <a href="README.gr.md">Ελληνικά</a> |
  <a href="README.vi.md">Tiếng Việt</a>
</p>

## Screenshots

GIA CLI home screen in the dark theme:

![GIA CLI home screen, dark theme](terminal-tui.png)

GIA CLI home screen in the light theme:

![GIA CLI home screen, light theme](terminal-tui-light.png)

`gia-cli --help` with the GIA CLI wordmark:

![GIA CLI help output](terminal-help.png)

GIA CLI docs website:

![GIA CLI docs website](website.png)

---

### Installation

```bash
# YOLO
curl -fsSL https://opencode.ai/install | bash

# Package managers
npm i -g opencode-ai@latest        # or bun/pnpm/yarn
scoop install gia-cli             # Windows
choco install gia-cli             # Windows
brew install alpha-1-design/tap/gia-cli # macOS and Linux (recommended, always up to date)
brew install gia-cli              # macOS and Linux (official brew formula, updated less)
sudo pacman -S gia-cli            # Arch Linux (Stable)
paru -S gia-cli-bin               # Arch Linux (Latest from AUR)
mise use -g gia-cli               # Any OS
nix run nixpkgs#gia-cli           # or github:alpha-1-design/gia-cli for latest dev branch
```

> [!TIP]
> Remove versions older than 0.1.x before installing.

### Desktop App (BETA)

`gia-cli` is also available as a desktop application. Download directly from the [releases page](https://github.com/alpha-1-design/gia-cli/releases) or [opencode.ai/download](https://opencode.ai/download).

| Platform              | Download                           |
| --------------------- | ---------------------------------- |
| macOS (Apple Silicon) | `gia-cli-desktop-mac-arm64.dmg`   |
| macOS (Intel)         | `gia-cli-desktop-mac-x64.dmg`     |
| Windows               | `gia-cli-desktop-windows-x64.exe` |
| Linux                 | `.deb`, `.rpm`, or `.AppImage`     |

```bash
# macOS (Homebrew)
brew install --cask gia-cli-desktop
# Windows (Scoop)
scoop bucket add extras; scoop install extras/gia-cli-desktop
```

#### Installation Directory

The install script respects the following priority order for the installation path:

1. `$GIA_CLI_INSTALL_DIR` - Custom installation directory
2. `$XDG_BIN_DIR` - XDG Base Directory Specification compliant path
3. `$HOME/bin` - Standard user binary directory (if it exists or can be created)
4. `$HOME/.gia-cli/bin` - Default fallback

```bash
# Examples
GIA_CLI_INSTALL_DIR=/usr/local/bin curl -fsSL https://opencode.ai/install | bash
XDG_BIN_DIR=$HOME/.local/bin curl -fsSL https://opencode.ai/install | bash
```

### Agents

`gia-cli` includes two built-in agents you can switch between with the `Tab` key.

- **build** - Default, full-access agent for development work
- **plan** - Read-only agent for analysis and code exploration
  - Denies file edits by default
  - Asks permission before running bash commands
  - Ideal for exploring unfamiliar codebases or planning changes

Also included is a **general** subagent for complex searches and multistep tasks.
This is used internally and can be invoked using `@general` in messages.

Learn more about [agents](https://opencode.ai/docs/agents).

### Documentation

For more info on how to configure `gia-cli`, [**head over to our docs**](https://opencode.ai/docs).

### Contributing

If you're interested in contributing to `gia-cli`, please read our [contributing docs](./CONTRIBUTING.md) before submitting a pull request.

### Building on gia-cli

If you are working on a project that's related to GIA CLI and is using "opencode" as part of its name, for example "opencode-dashboard" or "opencode-mobile", please add a note to your README to clarify that it is not built by the OpenCode team and is not affiliated with us in any way.

### Credits

GIA CLI is built on top of [opencode](https://github.com/sst/opencode) (MIT License), an open-source AI coding agent by SST. We're deeply grateful for their work — the terminal agent, tool loop, and architecture come from opencode, with the GIA CLI name, look, and packaging added on top. opencode's original MIT copyright notice is retained in the [LICENSE](./LICENSE).

---

**Join our community** [Discord](https://discord.gg/opencode) | [X.com](https://x.com/opencode)
