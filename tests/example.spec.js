const { test, expect } = require('@playwright/test');

const caminho = 'file:///C:/Users/Ana%20Flavia%20Lunedo/Desktop/Faculdade/att%20lucca/index.html';

test('abrir página principal', async ({ page }) => {
  await page.goto(caminho);

  await expect(page.locator('body')).toBeVisible();
});

test('verificar título da página', async ({ page }) => {
  await page.goto(caminho);

  await expect(page).toHaveTitle(/Loja Qualidade FAG/i);
});

test('verificar botão finalizar pedido', async ({ page }) => {
  await page.goto(caminho);

  const botao = page.locator('#finalizar');

  await expect(botao).toBeVisible();
});

test('verificar botão aplicar cupom', async ({ page }) => {
  await page.goto(caminho);

  const botao = page.locator('#aplicar-cupom');

  await expect(botao).toBeVisible();
});

test('verificar produtos na tela', async ({ page }) => {
  await page.goto(caminho);

  await expect(page.locator('[data-testid="adicionar-1"]')).toBeVisible();
  await expect(page.locator('[data-testid="adicionar-2"]')).toBeVisible();
});

test('clicar em adicionar ao carrinho', async ({ page }) => {
  await page.goto(caminho);

  await page.locator('[data-testid="adicionar-1"]').click();
});