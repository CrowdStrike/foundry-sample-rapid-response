# Rapid response

Rapid response installs software on Windows hosts and removes files from them. Each job says what to install or remove and which hosts to act on. The app runs the job through a Falcon Fusion workflow that uses Real Time Response (RTR), either once or on a schedule.

## Prerequisites

- **Falcon Foundry, Falcon Insight, Falcon Next-Gen SIEM, or Charlotte Agentic SOAR.** Any one of these [lets you install Falcon Foundry apps](https://docs.crowdstrike.com/access?ft:originId=y3b1305d). The base [execution entitlement tier](https://docs.crowdstrike.com/access?ft:originId=oe5fed33) includes 10,000 action executions a month.
- **Real Time Response.** Each job runs RTR commands on its hosts through a Falcon Fusion workflow, so the hosts need the Falcon sensor, must run Windows, and must be reachable by RTR.
- **Scopes.** The app asks for these API scopes when you install it:
  - **Real time response (admin): write** to manage RTR put files and run the install and remove commands on hosts.
  - **Hosts: read and write** to list the hosts you can target and count the hosts in each host group.
  - **Host groups: read** to list the host groups you can target.
  - **Workflow: read and write** to create the Falcon Fusion workflow that runs each job and notifies people when it finishes.
  - **User Management: read** to list the people you can notify about a job.
- **Roles.** Installing needs App User, App Developer, or Falcon Administrator. The app defines no roles of its own, so anyone in your CID can open it and create jobs that run on your hosts once it's installed.

## Create a job

Open **Rapid response** from the app's navigation and select **Create job**. The job wizard has four steps.

1. **Enter details.** Give the job a unique name, and optionally a description and the people to notify.

   ![The first step of the Create Job wizard, with fields for the job name, description, and people to notify](rapid-response-create-job.png)

2. **Build query.** Choose the job type:
   - **Install** runs an executable on the hosts. Upload a new file, or select one of your RTR put files.
   - **Remove** deletes a file at the path you enter.
3. **Choose target hosts.** Select specific hosts or host groups. If a host is offline, the job runs when it comes back online, for up to 7 days.
4. **Set schedule.** Run the job now, or schedule it for later.

## See the results

The app's navigation has three pages:

- **All Jobs** lists every job, with its targeted hosts and when it runs.
- **Run History** shows each run, with its status (completed, failed, or in progress), when it ran, and how long it took.
- **Audit Log** records each change to a job: what was done, who did it, when, and the job version.
