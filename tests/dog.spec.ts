import { test, expect } from '@playwright/test';

test.describe('E2E tests', () => {
    test('3) dog image is retrieved successfully on page load', async ({ page }) => {
        const responsePromise = page.waitForResponse(response =>
            response.url().includes('/api/dogs/random') && response.status() === 200
        );

        // open page with image
        await page.goto('http://localhost:5173/');
        await responsePromise;

        // check image has a source value
        const dogImage = page.locator('.dog-image');
        const src = await dogImage.getAttribute('src');
        expect(src).toBeTruthy();

        // check source value starts with https://
        expect(src?.startsWith('https://')).toBe(true);
    });

    test('4) dog image is retrieved successfully when button is clicked', async ({ page }) => {
        await page.goto('http://localhost:5173/');
        await page.waitForResponse(response =>
            response.url().includes('/api/dogs/random') && response.status() === 200
        );

        const responsePromise = page.waitForResponse(response =>
            response.url().includes('/api/dogs/random') && response.status() === 200
        );

        // click button
        await page.locator('.fetch-button').click();
        await responsePromise;

        // check image has a source value
        const dogImage = page.locator('.dog-image');
        const src = await dogImage.getAttribute('src');
        expect(src).toBeTruthy();

        // check source value starts with https://
        expect(src?.startsWith('https://')).toBe(true);
    });

    test('5) displays error message when API call fails', async ({ page }) => {
        await page.route('**/api/dogs/random', route => route.abort());
        await page.goto('http://localhost:5173/');

        // page has an element containing word error (use regular expression)
        const errorElement = page.locator('.error');
        await expect(errorElement).toContainText(/error/i);

        // element with error text is visible
        await expect(errorElement).toBeVisible();
    });
});
