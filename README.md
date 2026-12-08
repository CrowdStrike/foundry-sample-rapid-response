![CrowdStrike Falcon](/images/cs-logo.png?raw=true)

# Rapid Response sample Foundry app

The Rapid Response sample Foundry app is a community-driven, open source project which serves as an example of an app which can be built using CrowdStrike's Foundry ecosystem.
`foundry-sample-rapid-response` is an open source project, not a CrowdStrike product. As such, it carries no formal support, expressed or implied.

This app is one of several App Templates included in Foundry that you can use to jumpstart your development. It comes complete with a set of 
preconfigured capabilities aligned to its business purpose. Deploy this app from the Templates page with a single click in the Foundry UI, or 
create an app from this template using the CLI.

> [!IMPORTANT]  
> To deploy this sample app, you need access to the Falcon console.

## Description

The Rapid Response sample Foundry app provides a way to orchestrate execution of executables and removal of files
across Windows-based systems, either by targeting specific hosts or by targeting the host groups.

This app illustrates the following functionality amongst other components:
* use of saved searches
* use of RTR script orchestration via workflows, including scheduling
* use of UI components and extensions
* use of file uploads
* use of functions

The UI page creates RTR jobs with a four-step wizard: details, query, target hosts, and schedule:

[![The first step of the Create Job wizard, with fields for the job name, description, and people to notify](app_docs/rapid-response-create-job.png)](app_docs/rapid-response-create-job.png)

## Prerequisites

* The Foundry CLI (instructions below).
* [pre-commit](https://pre-commit.com/) for secret scanning
* Go 1.26+ (needed if modifying the app's functions). See https://go.dev/learn for installation instructions.
* Node 22+ and [pnpm](https://pnpm.io/installation) (needed if modifying the app's UI). See https://nodejs.org/en/download for installation instructions.

### Install the Foundry CLI

You can install the Foundry CLI with Scoop on Windows or Homebrew on Linux/macOS.

**Windows**:

Install [Scoop](https://scoop.sh/). Then, add the Foundry CLI bucket and install the Foundry CLI.

```shell
scoop bucket add foundry https://github.com/crowdstrike/scoop-foundry-cli.git
scoop install foundry
```

Or, you can download the [latest Windows zip file](https://assets.foundry.crowdstrike.com/cli/latest/foundry_Windows_x86_64.zip), expand it, and add the install directory to your PATH environment variable.

**Linux and macOS**:

Install [Homebrew](https://docs.brew.sh/Installation). Then, add the Foundry CLI repository to the list of formulae that Homebrew uses and install the CLI:

```shell
brew tap crowdstrike/foundry-cli
brew install crowdstrike/foundry-cli/foundry
```

Run `foundry version` to verify it's installed correctly.

## Getting Started

Clone this sample to your local system, or [download as a zip file](https://github.com/CrowdStrike/foundry-sample-rapid-response/archive/refs/heads/main.zip).

```shell
git clone https://github.com/CrowdStrike/foundry-sample-rapid-response
cd foundry-sample-rapid-response
```

Set up secret scanning:

```shell
pip install pre-commit
pre-commit install
```

Log in to Foundry:

```shell
foundry login
```

Select the following permissions:

- [x] Create and run RTR scripts
- [x] Create, execute and test workflow templates
- [x] Create, run and view API integrations
- [x] Create, edit, delete, and list queries

Deploy the app:

```shell
foundry apps deploy
```

> [!TIP]
> If you get an error that the name already exists, change the name to something unique to your CID in `manifest.yml`.

Once the deployment has finished, you can release the app:

```shell
foundry apps release
```

Next, go to **Foundry** > **App catalog**, find your app, and install it. Select the **Open App** button in the success dialog.

> [!TIP]
> If the app doesn't load, reload the page.

You should be able to create a job and save it.

## About this sample app

### Foundry capabilities used

* **Collections.** Used by the app to store state information, such as metadata about created jobs, execution history, and an audit log.
* **Functions.** Backend business logic for invoking workflows, normalizing and aggregating data to be returned to the UI, and modifying the state of the collections.
* **Queries.** Query results of RTR script execution to extract metadata about on which hosts the scripts successfully executed.
* **RTR scripts.** Executes executables on a target system. Removes files from a targeted system.
* **UI navigation.** Adds the app to the Falcon navigation for easy access.
* **UI pages.** Custom UI pages to display results and manage the app.
* **Workflow templates.** Workflows for orchestrating the execution of the jobs against individual hosts and host groups.

### Languages and frameworks used

* Functions
  * Go
  * CrowdStrike Foundry Function Go SDK (https://github.com/CrowdStrike/foundry-fn-go)
* RTR scripts
  * PowerShell
* UI
  * HTML, CSS
  * TypeScript, React, React Router
  * React Hook Form and Zod for forms and validation
  * Shoelace web components, Framer Motion
  * Vite for builds, Vitest for tests

### Directory structure

* `collections`. Schemas used in the collections used by this app.
* `functions`
  * `Func_Jobs`: Creates and updates jobs, invokes workflows, and manages the audit log.
  * `job_history`: Manages the job execution history.
* `rtr-scripts`
  * `check_file_exist`: RTR script which checks if an executable or file is present on a Windows system.
  * `remove_file`: RTR script which removes a file or executable if the file is present on a Windows system.
* `saved-searches/Query_By_WorkflowRootExecutionID`: Saved search for retrieving events by a workflow execution ID.
* `ui/pages/rapid-response-react`: Single Page Application which serves as the frontend of the app.
* `workflows`: Workflow template definitions. Fusion workflows are created from the templates in this directory.
  * `Install_software_Job_Template.yml`: Workflow to upload and invoke an executable via RTR on hosts. Results are written to LogScale.
  * `Notify_job_execution_template.yml`: Workflow which notifies the `job_history` function to report results of the `Install_software_Job_Template` and `Remove_file_template.yml`.
  * `Remove_file_template.yml`: Workflow to remove files from targeted hosts. Results are written to LogScale.

### Developing the UI

The UI page lives in `ui/pages/rapid-response-react` and uses pnpm. Run the `pnpm` commands below from that directory and `foundry` commands from the repo root.

```shell
cd ui/pages/rapid-response-react
pnpm install
```

**Standalone mode.** Run `pnpm vite` and open the URL Vite prints (usually http://localhost:5173). The Foundry bridge is mocked, so `falcon.connect()`, API calls, and functions return fake data from `src/mock`. You don't need the Falcon console for this.

**Developer mode in the Falcon console.** The page runs in an iframe in the Falcon console, which loads it from `http://localhost:25678` when developer mode is on. Run `pnpm dev` to type-check and rebuild `dist` on every change, then run `foundry ui run` from the repo root to serve `dist` at that address. To use mock data in the console, start the build with `VITE_MOCK_BRIDGE_ENABLED=true pnpm dev`.

**Build, test, and lint.**

```shell
pnpm build        # type-check and write the production bundle to dist
pnpm test         # Vitest, in watch mode (add --run for a single run)
pnpm lint         # ESLint
```

`dist` is committed because `manifest.yml` deploys it as is, so run `pnpm build` and commit the result after changing the UI. The build also writes `stats.html`, a treemap of the bundle that shows which dependencies take up the most space.

## Foundry resources

- [Falcon Foundry documentation](https://docs.crowdstrike.com/access?ft:originId=c3d64B8e)
- [Getting started with Falcon Foundry](https://docs.crowdstrike.com/access?ft:originId=ae43a973)

## Secret Scanning

This repository enforces secret scanning on every commit via the [pre-commit](https://pre-commit.com/) framework using [betterleaks](https://github.com/betterleaks/betterleaks), a tool that detects secrets and credentials in source code before they are committed.

### Setup

```bash
# Install pre-commit (run once)
brew install pre-commit

# Register the git hook (run once after cloning)
pre-commit install
```

### How it works

On each `git commit`, betterleaks scans all staged files for secrets and credentials.

| Scenario | Result |
|----------|--------|
| Secret detected in staged files | Commit blocked |
| No secrets found | Commit allowed |
| pre-commit not installed | No hook runs (secrets not scanned) |

**Bypass (false positives only):**
```bash
git commit --no-verify
```

---

<p align="center"><img src="https://raw.githubusercontent.com/CrowdStrike/falconpy/main/docs/asset/cs-logo-footer.png"><BR/><img width="300px" src="https://raw.githubusercontent.com/CrowdStrike/falconpy/main/docs/asset/adversary-goblin-panda.png"></P>
<h3><P align="center">WE STOP BREACHES</P></h3>
