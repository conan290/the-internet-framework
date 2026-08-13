# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: apitesting.spec.ts >> probando los screenshots
- Location: tests/apitesting.spec.ts:34:5

# Error details

```
Error: expect(page).toHaveScreenshot(expected) failed

  942 pixels (ratio 0.01 of all image pixels) are different.

Call log:
  - Expect "toHaveScreenshot" with timeout 5000ms
    - verifying given screenshot expectation
  - taking page screenshot
    - disabled all CSS animations
  - waiting for fonts to load...
  - fonts loaded
  - 942 pixels (ratio 0.01 of all image pixels) are different.
  - waiting 100ms before taking screenshot
  - taking page screenshot
    - disabled all CSS animations
  - waiting for fonts to load...
  - fonts loaded
  - captured a stable screenshot
  - 942 pixels (ratio 0.01 of all image pixels) are different.

```

# Page snapshot

```yaml
- generic [ref=e2]:
  - navigation [ref=e3]:
    - generic [ref=e5]:
      - generic [ref=e6]:
        - link "Gmail" [ref=e8] [cursor=pointer]:
          - /url: https://mail.google.com/mail/&ogbl
        - link "Busca Imágenes" [ref=e10] [cursor=pointer]:
          - /url: https://www.google.com/imghp?hl=es-419&ogbl
          - text: Imágenes
      - button "Apps de Google" [ref=e13] [cursor=pointer]
      - link "Acceder" [ref=e18] [cursor=pointer]:
        - /url: https://accounts.google.com/ServiceLogin?hl=es-419&passive=true&continue=https://www.google.com/&ec=futura_exp_og_so_72776762_e
  - img "Google" [ref=e21]
  - search [ref=e29]:
    - generic [ref=e31]:
      - generic [ref=e33]:
        - combobox "Buscar" [active] [ref=e40]
        - generic [ref=e41]:
          - generic [ref=e42]:
            - button "Búsqueda por voz" [ref=e43] [cursor=pointer]
            - button "Búsqueda por imagen" [ref=e46] [cursor=pointer]
          - link "Modo IA" [ref=e49] [cursor=pointer]
      - generic [ref=e62]:
        - button "Buscar con Google" [ref=e63] [cursor=pointer]
        - button "Voy a tener suerte" [ref=e64] [cursor=pointer]
  - generic [ref=e67]:
    - text: "Google disponible en:"
    - link "English" [ref=e68] [cursor=pointer]:
      - /url: https://www.google.com/setprefs?sig=0_1aAGyAyUcRHLxKA6O4WRPO_vL2I%3D&hl=en&source=homepage&sa=X&ved=0ahUKEwipob-225iWAxWSlu4BHVJzGLsQ2ZgBCBU
  - contentinfo [ref=e70]:
    - generic [ref=e71]: México
    - generic [ref=e72]:
      - generic [ref=e73]:
        - link "Sobre Google" [ref=e74] [cursor=pointer]:
          - /url: https://about.google/?utm_source=google-MX&utm_medium=referral&utm_campaign=hp-footer&fg=1
        - link "Publicidad" [ref=e75] [cursor=pointer]:
          - /url: https://www.google.com/intl/es-419_mx/ads/?subid=ww-ww-et-g-awa-a-g_hpafoot1_1!o2&utm_source=google.com&utm_medium=referral&utm_campaign=google_hpafooter&fg=1
        - link "Negocios" [ref=e76] [cursor=pointer]:
          - /url: https://www.google.com/services/?subid=ww-ww-et-g-awa-a-g_hpbfoot1_1!o2&utm_source=google.com&utm_medium=referral&utm_campaign=google_hpbfooter&fg=1
        - link "Cómo funciona la Búsqueda" [ref=e77] [cursor=pointer]:
          - /url: https://google.com/search/howsearchworks/?fg=1
      - generic [ref=e78]:
        - link "Privacidad" [ref=e79] [cursor=pointer]:
          - /url: https://policies.google.com/privacy?hl=es-419&fg=1
        - link "Condiciones" [ref=e80] [cursor=pointer]:
          - /url: https://policies.google.com/terms?hl=es-419&fg=1
        - button "Configuración" [ref=e84] [cursor=pointer]
```

# Test source

```ts
  1  | import {z} from 'zod'
  2  | import {test, expect} from '@playwright/test'
  3  | 
  4  | const apiSchema = z.object({
  5  |     id: z.number(),
  6  |     price: z.number(),
  7  |     title: z.string(),
  8  | })
  9  | 
  10 | test('practicing api testing', async ({playwright}) => {
  11 |     const apiContext = await playwright.request.newContext({
  12 |         baseURL: 'https://dummyjson.com',
  13 |     })
  14 |     const response = await apiContext.get('/products/1')
  15 |     await expect(response.ok()).toBeTruthy()
  16 |     const body = await response.json()
  17 |     expect(() => apiSchema.parse(body)).not.toThrow()
  18 | })
  19 | 
  20 | test('again with dropdowns', async ({page}) => {
  21 |     await page.goto('https://the-internet.herokuapp.com/dropdown')
  22 |     await page.getByRole('combobox', {name: ''}).selectOption('Option 2')
  23 |     await expect(page.getByRole('combobox', {name: ''})).toHaveValue('2')
  24 | })
  25 | 
  26 | test('testing blockers', async ({page}) => {
  27 |     await page.route('**analytics**', async (route) => {
  28 |         await route.abort()
  29 |     })
  30 | 
  31 |     await page.goto('https://mi-tienda.com/products')
  32 | })
  33 | 
  34 | test('probando los screenshots', async ({page}) => {
  35 |     await page.goto('https://www.google.com')
> 36 |     await expect(page).toHaveScreenshot()
     |                        ^ Error: expect(page).toHaveScreenshot(expected) failed
  37 | })
```