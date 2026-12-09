import { test } from "@playwright/test";
import { FlowShopping } from "../../flows/FlowShopping";
import { Header } from "../../module_object/Header";
import { CartPage } from "../../module_object/CartPage";
import { ProductPage } from "../../module_object/ProductPage";
import { CatalogPage } from "../../module_object/CatalogPage";
import { productDetails } from "../../support/messages";

test.describe("Cart management", { tag: "@regression" }, () => {
  let updatedQuantity;
  let searchTerm;
  let searchedProduct;
  let searchedProductQuantity;
  let searchedProductCartLines;

  test.beforeAll("Test data preparation", () => {
    updatedQuantity = 3;
    searchTerm = "pliers";
    searchedProduct = productDetails.pliers;
    searchedProductQuantity = 1;
    searchedProductCartLines = [{ unitPrice: searchedProduct.price, quantity: searchedProductQuantity }];
  });

  test("TC09 Change a cart quantity and verify the line price and total update", async ({ page }) => {
    const flowShopping = new FlowShopping(page);
    const header = new Header(page);
    const cartPage = new CartPage(page);
    const productPage = new ProductPage(page);

    const product = await flowShopping.add_first_catalog_product_to_cart();
    const unitPrice = await productPage.get_product_unit_price();
    await header.open_cart();
    await cartPage.update_product_quantity(product.name, updatedQuantity);
    await cartPage.assert_line_price_and_total(product.name, unitPrice, updatedQuantity);
  });

  test("TC10 Remove the only product and verify the cart is empty", async ({ page }) => {
    const flowShopping = new FlowShopping(page);
    const header = new Header(page);
    const cartPage = new CartPage(page);

    const product = await flowShopping.add_first_catalog_product_to_cart();
    await header.open_cart();
    await cartPage.remove_product(product.name);
    await cartPage.assert_cart_is_empty(product.name);
  });

  test("TC29 Search for pliers, add one to the cart and verify the line and cart total", async ({ page }) => {
    const catalogPage = new CatalogPage(page);
    const productPage = new ProductPage(page);
    const header = new Header(page);
    const cartPage = new CartPage(page);

    await catalogPage.open_catalog();
    await catalogPage.search_for_product(searchTerm);
    await catalogPage.open_product(searchedProduct.name);
    await productPage.add_product_to_cart();
    await header.open_cart();
    await cartPage.assert_cart_line(searchedProduct.name, searchedProductQuantity, searchedProduct.price);
    await cartPage.assert_cart_total(searchedProductCartLines);
  });
});
