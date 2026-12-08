/**
 * E2E tests for the Create Job flow, which loads hosts, host groups, users, and
 * RTR put files from the Falcon APIs and saves jobs through the Func_Jobs function.
 */

import { test, expect } from '../src/fixtures';

test.describe('Rapid Response Create Job', () => {
  test('should load users, RTR put files, hosts, and host groups into the Create Job form', async ({
    page,
    rapidResponseHomePage,
    allJobsPage,
    createJobPage,
  }) => {
    await rapidResponseHomePage.navigateToInstalledApp();
    await rapidResponseHomePage.navigateToAllJobs();

    // The Create Job loader lists RTR put files, which needs RTR admin access
    const putFilesResponse = page.waitForResponse((resp) => resp.url().includes('put-files'), { timeout: 30000 });
    await allJobsPage.clickCreateJob();
    expect((await putFilesResponse).ok()).toBeTruthy();
    await createJobPage.waitForForm();

    // Users come from the user management API
    const notifyOptions = await createJobPage.openNotifyOptions();
    await expect(notifyOptions.first()).toBeVisible({ timeout: 15000 });
    await page.keyboard.press('Escape');

    await createJobPage.fillJobDetails(`e2e-lookup-${Date.now()}`);
    await createJobPage.fillRemoveFileQuery('e2e-test.txt', 'C:\\Temp');
    await createJobPage.waitForTargetStep();

    // Host groups come from the device aggregates and host group APIs
    await expect(createJobPage.hostGroupSelect().locator('sl-option').first()).toBeAttached();

    // Hosts come from the device query and entities APIs
    await createJobPage.chooseIndividualHosts();
    await expect(createJobPage.hostSelect().locator('sl-option').first()).toBeAttached();
  });

  test('should save a draft job and list it in All Jobs and the Audit Log', async ({
    rapidResponseHomePage,
    allJobsPage,
    createJobPage,
  }) => {
    // A job without a schedule is saved as a draft: it's stored in the app's collections
    // and never provisions a workflow or runs on a host. Uninstalling the app removes it.
    const jobName = `e2e-draft-${Date.now()}`;

    await rapidResponseHomePage.navigateToInstalledApp();
    await rapidResponseHomePage.navigateToAllJobs();
    await allJobsPage.clickCreateJob();
    await createJobPage.waitForForm();

    await createJobPage.fillJobDetails(jobName);
    await createJobPage.fillRemoveFileQuery('e2e-test.txt', 'C:\\Temp');
    await createJobPage.waitForTargetStep();
    await createJobPage.chooseIndividualHosts();
    await createJobPage.selectFirstHost();
    await createJobPage.next();
    await createJobPage.save();

    await expect(createJobPage.jobLink(jobName)).toBeVisible({ timeout: 30000 });

    await rapidResponseHomePage.navigateToAuditLog();
    await expect(createJobPage.jobLink(jobName).first()).toBeVisible({ timeout: 15000 });
  });
});
