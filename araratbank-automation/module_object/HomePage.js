import { SELECTORS } from "../support/selectors";
import { homePageLabels, pageTitles } from "../support/messages";
import { environment } from "../support/environment";
import { PlaywrightMethods } from "../support/PlaywrightMethods";

export class HomePage {
  constructor(page, language = environment.language) {
    this.page = page;
    this.language = language;
    this.labels = homePageLabels[language];
  }

  async open_home_page() {
    await PlaywrightMethods.open_url(this.page, `/${this.language}/`);
    await this.close_promo_popup_if_shown();
  }

  async close_promo_popup_if_shown() {
    await PlaywrightMethods.close_dialog_if_visible(this.page, SELECTORS.promoPopup, SELECTORS.promoPopupCloseButton);
  }

  async assert_home_page_opened() {
    await PlaywrightMethods.assert_page_url_includes_text(this.page, `/${this.language}/`);
    await PlaywrightMethods.assert_page_title(this.page, pageTitles[this.language].home);
    await PlaywrightMethods.assert_page_language(this.page, this.language);
  }

  async assert_main_sections_visible() {
    await PlaywrightMethods.assert_element_visible(this.page, SELECTORS.homeExchangeRatesHeading, { NAME: this.labels.exchangeRates });
    await PlaywrightMethods.assert_element_visible(this.page, SELECTORS.homeExchangeRatesForm);
    await PlaywrightMethods.assert_element_visible(this.page, SELECTORS.homeNewsLink, { NAME: this.labels.news });
    await PlaywrightMethods.assert_element_visible(this.page, SELECTORS.homeBlogLink, { NAME: this.labels.blog });
  }

  async assert_promo_popup_closed() {
    await PlaywrightMethods.assert_element_visible(this.page, SELECTORS.homeExchangeRatesHeading, { NAME: this.labels.exchangeRates });
    await PlaywrightMethods.assert_element_hidden(this.page, SELECTORS.promoPopup);
  }
}
