import { SELECTORS } from "../support/selectors";
import { headerLabels, languageLinks } from "../support/messages";
import { environment } from "../support/environment";
import { PlaywrightMethods } from "../support/PlaywrightMethods";

export class Header {
  constructor(page, language = environment.language) {
    this.page = page;
    this.language = language;
    this.labels = headerLabels[language];
  }

  async open_branches_page() {
    await PlaywrightMethods.click_on_element_when_visible(this.page, SELECTORS.headerBranchesLink, { NAME: this.labels.branches });
    await PlaywrightMethods.assert_page_url_includes_text(this.page, `/${this.language}/branches`);
  }

  async switch_language_to(targetLanguage) {
    await PlaywrightMethods.click_on_element_when_visible(this.page, SELECTORS.headerLanguageButton, { NAME: this.labels.languageButton });
    await PlaywrightMethods.click_on_element_when_visible(this.page, SELECTORS.headerLanguageLink, { NAME: languageLinks[targetLanguage] });
    await PlaywrightMethods.assert_page_url_includes_text(this.page, `/${targetLanguage}/`);
    this.language = targetLanguage;
    this.labels = headerLabels[targetLanguage];
  }

  async assert_menu_items_listed() {
    for (const name of this.labels.menuItems) {
      await PlaywrightMethods.assert_element_visible(this.page, SELECTORS.headerMenuItem, { NAME: name });
    }
  }
}
