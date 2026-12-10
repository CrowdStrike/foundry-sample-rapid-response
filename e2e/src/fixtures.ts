import { test as baseTest } from '@playwright/test';
import { config } from '@crowdstrike/foundry-playwright';
import { RapidResponseHomePage } from './pages/RapidResponseHomePage';
import { AllJobsPage } from './pages/AllJobsPage';
import { RunHistoryPage } from './pages/RunHistoryPage';
import { AuditLogPage } from './pages/AuditLogPage';
import { CreateJobPage } from './pages/CreateJobPage';

type FoundryFixtures = {
  rapidResponseHomePage: RapidResponseHomePage;
  allJobsPage: AllJobsPage;
  runHistoryPage: RunHistoryPage;
  auditLogPage: AuditLogPage;
  createJobPage: CreateJobPage;
  appName: string;
};

export const test = baseTest.extend<FoundryFixtures>({
  rapidResponseHomePage: async ({ page }, use) => {
    await use(new RapidResponseHomePage(page));
  },

  allJobsPage: async ({ page }, use) => {
    await use(new AllJobsPage(page));
  },

  runHistoryPage: async ({ page }, use) => {
    await use(new RunHistoryPage(page));
  },

  auditLogPage: async ({ page }, use) => {
    await use(new AuditLogPage(page));
  },

  createJobPage: async ({ page }, use) => {
    await use(new CreateJobPage(page));
  },

  appName: async ({}, use) => {
    await use(config.appName);
  },
});

export { expect } from '@playwright/test';
