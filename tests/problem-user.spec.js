import { test, expect } from './fixtures.js';

test.describe('problem_user', () => {
  test('sort Z ke A berfungsi', async ({ loginPage, inventoryPage }) => {
    await loginPage.goto();
    await loginPage.login('problem_user', 'secret_sauce');
    await inventoryPage.sortBy('za');
    const nama = await inventoryPage.itemNames.allTextContents();
    expect(nama).toEqual([...nama].sort().reverse());
  });

  test('tambah ke keranjang berfungsi', async ({ loginPage, inventoryPage }) => {
    await loginPage.goto();
    await loginPage.login('problem_user', 'secret_sauce');
    await inventoryPage.addToCart('Sauce Labs Backpack');
    await expect(inventoryPage.cartBadge).toHaveText('1');
  });

  test('gambar setiap produk berbeda', async ({ loginPage, page }) => {
    await loginPage.goto();
    await loginPage.login('problem_user', 'secret_sauce');
    const gambar = await page.locator('.inventory_item_img img').evaluateAll(
      (els) => els.map((el) => el.getAttribute('src'))
    );
    expect(new Set(gambar).size).toBe(gambar.length);
  });

  test('urutkan harga dari termurah (lohi)', async ({ loginPage, inventoryPage }) => {
    await loginPage.goto();
    await loginPage.login('problem_user', 'secret_sauce');
    await inventoryPage.sortBy('lohi');
    const teks = await inventoryPage.itemPrices.allTextContents();
    const harga = teks.map((t) => parseFloat(t.replace('$', '')));
    expect(harga).toEqual([...harga].sort((a, b) => a - b));
  });
});