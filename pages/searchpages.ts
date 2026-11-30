import { Page, Locator } from '@playwright/test';

export class SearchPage {
    readonly page: Page;
    readonly searchInput: Locator;
    readonly searchButton: Locator;
    readonly pliersResult: Locator;

    constructor(page: Page) {
        this.page = page;

        // Locators
        this.searchInput = page.getByRole('textbox');
        this.searchButton = page.getByRole('button', {
            name: 'Search',
        });
        this.pliersResult = page
    .locator('[data-test="product-name"]')
    .filter({ hasText: /pliers/i });
    }

    // Actions
    async open() {
        await this.page.goto('https://practicesoftwaretesting.com/');
    }

    async searchFor(product: string) {
        await this.searchInput.fill(product);
        await this.searchButton.click();
    }
}