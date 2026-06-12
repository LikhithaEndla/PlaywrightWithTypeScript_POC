import {test,expect} from "playwright/test";
test("Launch SauceDemo website", async ({page}) => {
  await page.goto("https://www.saucedemo.com/");
  let title = await page.title();
  console.log(title);
  await expect(page).toHaveTitle("Swag Labs");
});

test("Login to SauceDemo website",async ({page})=>{
    await page.goto("https://www.saucedemo.com/");
    await page.getByPlaceholder("Username").fill("standard_user");
    await page.getByPlaceholder("Password").fill("secret_sauce");
    await page.getByRole("button",{name:"Login"}).click();
    // Correct way: use Playwright assertion with auto-retry
    await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html");
});