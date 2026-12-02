# Rapid Response

Rapid Response installs software on, or removes files from, Windows hosts. You create a job that says what to do and which hosts to act on, and the app runs it with Real Time Response (RTR) through a Falcon Fusion workflow, once or on a schedule.

## What the app needs

- Windows hosts with the Falcon sensor. Jobs run RTR commands, so the hosts need to be reachable by RTR.
- Permission to install Falcon Foundry apps.

The app asks for these API scopes when you install it: Real time response (admin): write, Hosts: read and write, Host groups: read, Workflow: read and write, and User Management: read.

## Create a job

Open **Rapid Response** from the app's navigation and select **Create job**. The job wizard has four steps.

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
