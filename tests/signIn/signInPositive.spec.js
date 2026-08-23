import { test } from '@playwright/test';
import { SignInPage } from '../../src/pages/SignInPage';
import { HomePage } from '../../src/pages/HomePage';

test('Successful `Sign in` flow test', async ({ page }) => {
  const signInPage = new SignInPage(page);
  const homePage = new HomePage(page);

  await signInPage.open();
  await signInPage.fillEmailField('tester123@tester.te');
  await signInPage.fillPasswordField('testuch');
  await signInPage.clickSignInButton();
  await homePage.assertYourFeedTabIsVisible();
});
