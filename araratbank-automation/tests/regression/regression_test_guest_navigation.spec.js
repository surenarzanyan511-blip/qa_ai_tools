import { test } from "@playwright/test";
import { HomePage } from "../../module_object/HomePage";
import { Header } from "../../module_object/Header";
import { BranchesPage } from "../../module_object/BranchesPage";

test.describe("Header navigation", { tag: "@regression" }, () => {
  let armenian;
  let english;

  test.beforeAll("Test data preparation", () => {
    armenian = "hy";
    english = "en";
  });

  test("TC03 Open the branch map from the header and verify the branches page opens", async ({ page }) => {
    const homePage = new HomePage(page, armenian);
    const header = new Header(page, armenian);
    const branchesPage = new BranchesPage(page, armenian);

    await homePage.open_home_page();
    await header.open_branches_page();
    await branchesPage.assert_branches_page_opened();
  });

  test("TC04 Switch the language from Armenian to English and verify the English page", async ({ page }) => {
    const armenianHomePage = new HomePage(page, armenian);
    const englishHomePage = new HomePage(page, english);
    const header = new Header(page, armenian);

    await armenianHomePage.open_home_page();
    await header.switch_language_to(english);
    await englishHomePage.assert_home_page_opened();
    await englishHomePage.assert_main_sections_visible();
  });
});
