import { test } from "@playwright/test";
import { HomePage } from "../../module_object/HomePage";
import { Header } from "../../module_object/Header";

test.describe("Home page", { tag: "@smoke" }, () => {
  let armenian;
  let english;

  test.beforeAll("Test data preparation", () => {
    armenian = "hy";
    english = "en";
  });

  test("TC01 Open the Armenian home page and verify the main sections are shown", async ({ page }) => {
    const homePage = new HomePage(page, armenian);
    const header = new Header(page, armenian);

    await homePage.open_home_page();
    await homePage.assert_home_page_opened();
    await homePage.assert_main_sections_visible();
    await header.assert_menu_items_listed();
  });

  test("TC02 Open the English home page and verify the main sections are shown", async ({ page }) => {
    const homePage = new HomePage(page, english);
    const header = new Header(page, english);

    await homePage.open_home_page();
    await homePage.assert_home_page_opened();
    await homePage.assert_main_sections_visible();
    await header.assert_menu_items_listed();
  });
});
