import { test, expect } from './fixtures.js';

test.describe('problem_user', () => {
  // BUG 1 (4.2.1): urutan Z ke A tidak berubah, terjadi di semua browser
  test.fail('sort Z ke A berfungsi', async ({ loginPage, inventoryPage }) => {
    await loginPage.goto();
    await loginPage.login('problem_user', 'secret_sauce');
    await inventoryPage.sortBy('za');
    const nama = await inventoryPage.itemNames.allTextContents();
    expect(nama).toEqual([...nama].sort().reverse());
  });

  // Test ini tidak mengandung bug, jadi tidak diberi test.fail
  test('tambah ke keranjang berfungsi', async ({ loginPage, inventoryPage }) => {
    await loginPage.goto();
    await loginPage.login('problem_user', 'secret_sauce');
    await inventoryPage.addToCart('Sauce Labs Backpack');
    await expect(inventoryPage.cartBadge).toHaveText('1');
  });

  // BUG 2 (4.2.2): gambar produk sama. Terlihat konsisten di chromium,
  // tidak konsisten di firefox, dan tidak terjadi di webkit.
  test('gambar setiap produk berbeda', async ({ loginPage, page, browserName }) => {
    test.skip(browserName === 'firefox', 'Bug gambar tidak konsisten di firefox');
    test.fail(browserName === 'chromium' || browserName === 'webkit', 'Bug gambar sama, terlihat di chromium dan webkit (CI)');
    await loginPage.goto();
    await loginPage.login('problem_user', 'secret_sauce');
    const gambar = await page.locator('.inventory_item_img img').evaluateAll(
      (els) => els.map((el) => el.getAttribute('src'))
    );
    expect(new Set(gambar).size).toBe(gambar.length);
  });

  // BUG 3 (4.2.3): sort harga termurah tidak berfungsi, terjadi di semua browser
  test.fail('urutkan harga dari termurah (lohi)', async ({ loginPage, inventoryPage }) => {
    await loginPage.goto();
    await loginPage.login('problem_user', 'secret_sauce');
    await inventoryPage.sortBy('lohi');
    const teks = await inventoryPage.itemPrices.allTextContents();
    const harga = teks.map((t) => parseFloat(t.replace('$', '')));
    expect(harga).toEqual([...harga].sort((a, b) => a - b));
  });
});