import { test, expect } from '@playwright/test';
import { SearchPage } from '../pages/searchpages';

test('Search for pliers and display matching products', async ({ page }) => {
    const searchPage = new SearchPage(page);

    await searchPage.open();
    await searchPage.searchFor('pliers');

    await expect(searchPage.productNames).toHaveCount(4);

    for (let i = 0; i < 4; i++) {
        await expect(searchPage.productNames.nth(i))
            .toContainText(/pliers/i);
    }
});