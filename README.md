# dprime-cli

A Devtool CLI with interactive menus and direct subcommands for scaffolding projects and managing development, build, and npm publish workflows.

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
| `-a, --all` | Set up all templates (excluding CLI) |

### 2. Development & Publishing (`dev`)

Run `dprime dev` without a subcommand to open the interactive selection menu, or call subcommands directly:

```bash
# Open interactive menu
dprime dev

# Run dev-mode
dprime dev run

# Build project
dprime dev build

# Build, update version and publish project to npm
dprime dev publish [options]
```

#### Publish Options

| Flag | Description |
| :--- | :--- |
| `-b, --major` | Major version update - v1.0.0 |
| `-m, --minor` | Minor version update - v0.1.0 |
| `-s, --patch` | Patch version update - v0.0.1 |
| `-h, --help` | Display help for command |

### 3. CLI Development Utilities (`cli-dev`)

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
dprime dev publish -h
dprime cli-dev -h
```

## Tech Stack

- **TypeScript**
- **Commander.js** – CLI routing & subcommands
- **@clack/prompts** – Interactive menus & spinners
- **execa** – Subprocess execution