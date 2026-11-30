import { test, expect } from '@playwright/test';
import { SearchPage } from '../pages/searchpages';

const PRODUCT_NAME = 'Pliers';
const EXPECTED_QUANTITY = '1';
const EXPECTED_UNIT_PRICE = '$12.01';
const EXPECTED_LINE_TOTAL = '$12.01';
const EXPECTED_CART_TOTAL = '$12.01';

test('Add a product to the cart and verify its details', async ({ page }) => {
    const searchPage = new SearchPage(page);

    await searchPage.open();
    await searchPage.searchFor('pliers');

    const productCard = page
        .locator('[data-test^="product-"]')
        .filter({
            has: page.getByRole('heading', {
                name: PRODUCT_NAME,
                exact: true,
            }),
        });

    await expect(productCard).toBeVisible();
    await productCard.click();

    await expect(page.getByRole('heading', {
        name: PRODUCT_NAME,
        exact: true,
    })).toBeVisible();
    await expect(page.getByText(EXPECTED_UNIT_PRICE, { exact: true })).toBeVisible();

    await page.locator('[data-test="add-to-cart"]').click();
    await expect(page.getByRole('alert'))
        .toHaveText('Product added to shopping cart.');

    const navigationToggle = page.getByRole('button', {
        name: 'Toggle navigation',
    });
    if (await navigationToggle.isVisible()) {
        await navigationToggle.click();
    }

    const cartLink = page.locator('[data-test="nav-cart"]');
    await expect(cartLink).toBeVisible();
    await cartLink.click();

    const productRow = page.getByRole('row').filter({
        has: page.getByRole('cell', {
            name: PRODUCT_NAME,
            exact: true,
        }),
    });
    await expect(productRow).toHaveCount(1);
    await expect(productRow.getByRole('spinbutton', {
        name: `Quantity for ${PRODUCT_NAME}`,
    })).toHaveValue(EXPECTED_QUANTITY);
    await expect(productRow.getByRole('cell').nth(2))
        .toHaveText(EXPECTED_UNIT_PRICE);
    await expect(productRow.getByRole('cell').nth(3))
        .toHaveText(EXPECTED_LINE_TOTAL);

    const cartTotalRow = page.getByRole('row').filter({
        has: page.getByText('Total', { exact: true }),
    });
    await expect(cartTotalRow.getByRole('cell').nth(3))
        .toHaveText(EXPECTED_CART_TOTAL);
});
