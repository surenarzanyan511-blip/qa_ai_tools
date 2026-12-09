const by_role = (role, name) => ({ kind: "role", role, name });
const by_id = (id) => ({ kind: "id", value: id });
const by_css = (value) => ({ kind: "css", value });

export const SELECTORS = {
  headerMenuItem: by_css("header nav .second-list__item > .second-list__link:text-is('%NAME%'):visible"),
  headerBranchesLink: by_role("link", "%NAME%"),
  headerOnlineBankingLink: by_role("link", "%NAME%"),
  headerMenuLinks: by_css("header nav a[href]"),
  headerLanguageButton: by_role("button", "%NAME%"),
  headerLanguageLink: by_role("link", "%NAME%"),
  headerMobileMenuButton: by_css("header .burger[data-class='additional-menu lock']"),

  promoPopup: by_id("info-modal3"),
  promoPopupCloseButton: by_css(".modal__notification-inner-close"),

  homeExchangeRatesHeading: by_role("heading", "%NAME%"),
  homeExchangeRatesTable: by_css(".exchange__table:visible"),
  homeNewsLink: by_role("link", "%NAME%"),
  homeBlogLink: by_role("link", "%NAME%"),

  branchesSectionHeading: by_role("heading", "%NAME%"),
};
