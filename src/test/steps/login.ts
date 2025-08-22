import { Given, When, Then } from '@cucumber/cucumber';
import { chromium } from 'playwright';
import assert from 'assert';
import path from 'path';
import { setDefaultTimeout } from '@cucumber/cucumber';
setDefaultTimeout(999999); 

const storagePath = path.join(process.cwd(), 'storageState.json');

Given('Student access the URL given', async function () {
  this.browser = await chromium.launch({ headless: false });
  this.context = await this.browser.newContext();
  this.page = await this.context.newPage();

  // Extend timeouts for slow website
  this.page.setDefaultNavigationTimeout(999999); 
  this.page.setDefaultTimeout(999999);

  await this.page.goto(
    'https://oic-vbcs-dev-vb-frk0uwpiewks.builder.eu-frankfurt-1.ocp.oraclecloud.com/ic/builder/rt/UBooking/2.0/webApps/spacebookingapp-user/',
    { waitUntil: 'load' }
  );
});

When('I enter {string} and {string}', async function (username, password) {
  await this.page.getByRole('textbox', { name: 'username@utp.edu.my' }).fill(username);
  await this.page.getByRole('button', { name: 'Next' }).click();
  await this.page.getByRole('textbox', { name: /Enter the password for/ }).fill(password);
  await this.page.getByRole('button', { name: 'Sign in' }).click();
  await this.page.getByRole('button', { name: 'Yes' }).click();
  await this.page.waitForSelector('text=Space Filter', { timeout: 999999 });
});

Then('I should be logged in successfully', async function () {
  const visible = await this.page.isVisible('text=Space Filter');
  assert.strictEqual(visible, true, 'Not on main page after login');
  await this.context.storageState({ path: storagePath });
  await this.browser.close();
});
