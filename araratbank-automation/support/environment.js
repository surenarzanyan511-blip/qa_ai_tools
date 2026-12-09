function strip_trailing_slash(url) {
  return url.replace(/\/+$/, "");
}

const siteUrl = strip_trailing_slash(process.env.BASE_URL || "https://www.araratbank.am");

export const environment = {
  url: siteUrl,
  apiUrl: siteUrl,
  language: process.env.SITE_LANGUAGE || "hy",
};
