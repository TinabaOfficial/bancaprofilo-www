import { expect, test } from '@playwright/test';

test('Valore Mese and Scuola share responsive visual rules', async ({ page }) => {
  for (const width of [390, 744, 1024, 1440]) {
    await page.setViewportSize({width, height: 900});
    const states = [];
    for (const route of ['/privati/promozioni/valore-mese/', '/privati/promozioni/valore-scuola/']) {
      await page.goto(route);
      states.push(await page.evaluate(() => {
        const style = (selector: string) => {
          const element = document.querySelector(selector)!;
          const css = getComputedStyle(element);
          return {color: css.color, background: css.backgroundColor, font: css.fontFamily,
            size: css.fontSize, padding: css.padding, radius: css.borderRadius};
        };
        const groups = [...document.querySelectorAll('.school-steps')].map(group =>
          [...group.querySelectorAll('.school-step')].map(card => ({
            title: card.querySelector('h3')!.getBoundingClientRect().top,
            paragraph: card.querySelector('p')!.getBoundingClientRect().top,
            height: card.getBoundingClientRect().height,
          })));
        return {hero: document.querySelector('.school-hero figure')!.getBoundingClientRect().height,
          card: style('.school-how .school-step'), icon: style('.school-step .profile-service-icon'),
          heading: style('.school-heading h2'), section: style('.school-section'),
          texture: getComputedStyle(document.querySelector('.school-texture')!).opacity, groups};
      }));
    }
    for (const key of ['hero', 'card', 'icon', 'heading', 'section', 'texture'] as const) {
      expect(states[0][key]).toEqual(states[1][key]);
    }
    if (width > 800) for (const state of states) for (const group of state.groups) {
      for (const key of ['title', 'paragraph', 'height'] as const) {
        const values = group.map(card => card[key]);
        expect(Math.max(...values) - Math.min(...values)).toBeLessThan(1);
      }
    }
  }
});
