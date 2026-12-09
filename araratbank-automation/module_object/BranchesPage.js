import { SELECTORS } from "../support/selectors";
import { branchesPageLabels, pageTitles } from "../support/messages";
import { environment } from "../support/environment";
import { PlaywrightMethods } from "../support/PlaywrightMethods";

export class BranchesPage {
  constructor(page, language = environment.language) {
    this.page = page;
    this.language = language;
    this.labels = branchesPageLabels[language];
  }

  async assert_branches_page_opened() {
    await PlaywrightMethods.assert_page_url_includes_text(this.page, `/${this.language}/branches`);
    await PlaywrightMethods.assert_page_title(this.page, pageTitles[this.language].branches);
    await PlaywrightMethods.assert_element_visible(this.page, SELECTORS.branchesSectionHeading, { NAME: this.labels.branches });
    await PlaywrightMethods.assert_element_visible(this.page, SELECTORS.branchesSectionHeading, { NAME: this.labels.atms });
  }
}
