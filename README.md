# dprime-cli

A Devtool CLI with interactive menus and direct subcommands for scaffolding projects, managing development workflows, publishing to npm, and keeping the CLI up to date.

## Installation

Install globally via npm:

```bash
npm install -g dprime-cli
```

## Features & Commands

### 1. Project Scaffolding (`create`)

Set up and configure new projects using `dprime create`:

```bash
dprime create <project-name> [options]
```

#### Create Options

| Flag | Description |
| :--- | :--- |
| `-f, --frontend` | Frontend setup using Vite |
| `-b, --backend` | Backend setup using Hono |
| `-p, --database` | Database setup using PostgreSQL and Drizzle ORM |
| `-c, --cli` | CLI tooling using TypeScript, Commander.js, execa, and `@clack/prompts` |
| `No shortflag, --all` | Set up all templates (excluding CLI) |

### 2. Development (`dev`)

Run `dprime dev` without a subcommand to open the interactive selection menu, or call subcommands directly:

```bash
# Open interactive menu
dprime dev

# Run dev-mode
dprime dev run

# Build project
dprime dev build
```

### 3. Publishing (`publish`)

Build your project, update the version, and publish directly to npm. Running `dprime publish` without a version flag opens an interactive selection menu (`patch`, `minor`, `major`, or `skip`):

```bash
# Interactive version selection
dprime publish

# Publish with a specific version bump
dprime publish [options]
```

#### Publish Options

| Flag | Description |
| :--- | :--- |
| `-M, --major` | Major version update - v1.0.0 |
| `-m, --minor` | Minor version update - v0.1.0 |
| `-p, --patch` | Patch version update - v0.0.1 |
| `-n, --none` | Keep current version (skips interactive menu) |
| `-h, --help` | Display help for command |

### 4. CLI Updates (`update`)

Check if a newer version of `dprime-cli` is available on npm and update the global installation:

```bash
dprime update [options]
```

#### Update Options

| Flag | Description |
| :--- | :--- |
| `-m, --major-include` | Includes major version updates (`dprime-cli@latest`) |
| `-h, --help` | Display help for command |

### 5. CLI Development Utilities (`cli-dev`)

Internal helper commands for developing and testing all `dprime` features in an isolated `CliTest` directory:

```bash
dprime cli-dev [options]
```

#### CLI-Dev Options

| Flag | Description |
| :--- | :--- |
| `-r, --reset` | Deletes the `CliTest` directory and resets all tests |
| `-c, --create` | Tests all `create` commands |
| `-d, --dev` | Tests `dev` commands (`build`, `run`) inside `CliTest/dev-tests` |
| `-a, --all` | Runs all feature tests (`create` and `dev`) |

## Help & Version

```bash
dprime --version
dprime create -h
dprime dev -h
dprime publish -h
dprime update -h
dprime cli-dev -h
```

## Tech Stack

- **TypeScript**
- **Commander.js** – CLI routing & subcommands
- **@clack/prompts** – Interactive menus & spinners
- **execa** – Subprocess execution

## License

MIT License

Copyright 2026 DPRIME

Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the “Software”), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED “AS IS”, WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.