/**
 * CreateJobPage - The multi-step Create Job form
 */

import { Page, FrameLocator, Locator } from '@playwright/test';
import { BasePage } from '@crowdstrike/foundry-playwright';

export class CreateJobPage extends BasePage {
  private readonly frame: FrameLocator;

  constructor(page: Page) {
    super(page, 'CreateJobPage');
    this.frame = page.frameLocator('iframe[name="portal"]').first();
  }

  protected getPagePath(): string {
    return '#/create-job';
  }

  protected async verifyPageLoaded(): Promise<void> {
    await this.frame.getByRole('heading', { name: 'Add details about this job' }).waitFor({ state: 'visible', timeout: 30000 });
  }

  async waitForForm(): Promise<void> {
    await this.verifyPageLoaded();
    this.logger.success('Create Job form loaded');
  }

  /**
   * Options in the "Notify these people" select, loaded from user management
   */
  async openNotifyOptions(): Promise<Locator> {
    this.logger.step('Open "Notify these people" options');
    await this.frame.locator('.select__control').click();
    return this.frame.locator('.select__option');
  }

  async fillJobDetails(jobName: string): Promise<void> {
    this.logger.step(`Fill job details: ${jobName}`);
    await this.frame.locator('#jobName').fill(jobName);
    await this.next();
  }

  async fillRemoveFileQuery(fileName: string, filePath: string): Promise<void> {
    this.logger.step('Choose the Remove file job type');
    await this.frame.locator('#remove').check();
    await this.frame.locator('#fileName').fill(fileName);
    await this.frame.locator('#filePath').fill(filePath);
    await this.next();
  }

  /** Host select on the "Choose target hosts" step (shown after choosing "Host(s)") */
  hostSelect(): Locator {
    // The host group select comes first in the DOM, even when it's hidden
    return this.frame.locator('sl-select').nth(1);
  }

  async waitForTargetStep(): Promise<void> {
    await this.frame.getByRole('heading', { name: 'Choose target hosts' }).waitFor({ state: 'visible', timeout: 15000 });
  }

  async chooseIndividualHosts(): Promise<void> {
    this.logger.step('Target individual hosts');
    await this.frame.locator('#hosts').check();
  }

  async selectFirstHost(): Promise<void> {
    this.logger.step('Select the first host');
    await this.hostSelect().click();
    await this.hostSelect().locator('sl-option').first().click();
    await this.page.keyboard.press('Escape');
  }

  // Steps can briefly render two copies of the form's submit button
  // (during the step transition, or in nested query components), and both submit the same form
  async next(): Promise<void> {
    await this.frame.getByRole('button', { name: 'Next' }).first().click();
  }

  async save(): Promise<void> {
    this.logger.step('Save the job');
    await // The step transition briefly renders two copies of the form's submit button
    await this.frame.getByRole('button', { name: 'Save' }).first().click();
  }

  /** Link to a job in the All Jobs table */
  jobLink(jobName: string): Locator {
    return this.frame.getByRole('link', { name: jobName, exact: true });
  }
}
