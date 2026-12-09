import { expect, test } from '@playwright/test';
import { mkdirSync, readFileSync } from 'node:fs';
const route='/privati/spese-condivise/gruppi-e-raccolte/';
const evidence='outputs/gruppi-raccolte-20261203';
mkdirSync(evidence,{recursive:true});

test('sharing: responsive, complete local images, navigation and metadata',async({page,request})=>{
 test.setTimeout(120_000);
 const errors:string[]=[];const external:string[]=[];
 page.on('pageerror',e=>errors.push(e.message));
 page.on('request',r=>{if(!['127.0.0.1','localhost'].includes(new URL(r.url()).hostname))external.push(r.url())});
 for(const width of [320,390,503,600,768,1024,1440]){
  await page.setViewportSize({width,height:900});await page.goto(route);await page.evaluate(()=>document.fonts.ready);
  for(const s of await page.locator('main section').all())await s.scrollIntoViewIfNeeded();
  await page.locator('main img').evaluateAll(imgs=>Promise.all(imgs.map(img=>(img as HTMLImageElement).decode())));
  expect(await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth)).toBe(0);
  const clipped=await page.locator('main *').evaluateAll(els=>els.filter(e=>{const r=e.getBoundingClientRect();return r.width>0&&(r.left < -1||r.right>innerWidth+1)}).map(e=>e.tagName+'.'+e.className));expect(clipped).toEqual([]);
  const fonts=await page.locator('main p:not(.eyebrow)').evaluateAll(els=>els.map(e=>parseFloat(getComputedStyle(e).fontSize)));expect(fonts.every(n=>n>=16)).toBe(true);
  if(width>900){
   const screen=await page.locator('#group-videos .sharing-video-screen').boundingBox();
   const choices=await page.locator('#group-videos .sharing-video-choices').boundingBox();
   expect(Math.abs(screen!.y-choices!.y)).toBeLessThan(1);
   expect(Math.abs(screen!.height-choices!.height)).toBeLessThan(1);
  }
  const fundsHeading=await page.locator('.sharing-funds-heading').boundingBox();
  const fundsVideo=await page.locator('.sharing-funds-video').boundingBox();
  const fundsCopy=await page.locator('.sharing-funds-copy').boundingBox();
  const fundsScreen=await page.locator('#funds-tutorial .sharing-video-screen').boundingBox();
  if(width>900){
   expect(Math.abs(fundsHeading!.x+fundsHeading!.width/2-width/2)).toBeLessThan(1);
   expect(fundsScreen!.x).toBeGreaterThanOrEqual(fundsCopy!.x+fundsCopy!.width);
   const flashScreen=await page.locator('#flash-tutorial .sharing-video-screen').boundingBox();
   expect(Math.abs(fundsScreen!.x-flashScreen!.x)).toBeLessThan(1);
   expect(Math.abs(fundsScreen!.width-flashScreen!.width)).toBeLessThan(1);
  }else{
   expect(fundsVideo!.y).toBeGreaterThanOrEqual(fundsCopy!.y+fundsCopy!.height-1);
  }
  await expect(page.locator('.sharing-related article')).toHaveCount(1);
  expect(await page.locator('.sharing-funds-copy').evaluate(e=>getComputedStyle(e).backgroundColor)).toBe('rgba(0, 0, 0, 0)');
  expect(await page.locator('.sharing-related article').evaluate(e=>getComputedStyle(e).backgroundColor)).toBe('rgba(0, 0, 0, 0)');
  await expect(page.locator('.sharing-next .sharing-next-transfer')).toContainText('Devi restituire una somma di denaro');
  if(width>=768){const tops=await page.locator('.sharing-tools h2').evaluateAll(els=>els.map(e=>e.getBoundingClientRect().top));expect(Math.max(...tops)-Math.min(...tops)).toBeLessThan(1);
   const actions=await page.locator('.sharing-tools a').evaluateAll(els=>els.map(e=>e.getBoundingClientRect().top));expect(Math.max(...actions)-Math.min(...actions)).toBeLessThan(1);}
  if([390,503,768,1440].includes(width)){await page.evaluate(()=>scrollTo(0,0));await page.screenshot({path:`${evidence}/gruppi-raccolte-${width}.png`,fullPage:true,style:'astro-dev-toolbar{display:none!important}'});}
 }
 await expect(page.locator('main h1')).toHaveCount(1);await expect(page.locator('meta[name=robots]')).toHaveAttribute('content','noindex, follow');
 await expect(page.locator('link[rel=canonical]')).toHaveAttribute('href','https://tinaba.bancaprofilo.it'+route);
 await expect(page.locator('meta[property="og:image"]')).toHaveAttribute('content',/social\/gruppi-raccolte.jpg$/);
 await expect(page.locator('main')).not.toContainText(/gift\s*card/i);
 for(const href of await page.locator('main a[href]').evaluateAll(els=>[...new Set(els.map(e=>e.getAttribute('href')!))])){
  if(href.startsWith('#')){await expect(page.locator(href)).toHaveCount(1);await page.locator(`a[href="${href}"]`).first().click();expect(await page.locator(href).evaluate(e=>e.getBoundingClientRect().top>=document.querySelector('header')!.getBoundingClientRect().bottom-1)).toBe(true);}
  else if(href.startsWith('/')){expect((await request.get(href.split('#')[0],{maxRedirects:0})).status(),href).toBe(200);}
 }
 const faq=page.locator('#assistenza-gruppi').getByRole('link',{name:'Vai alle FAQ'});await page.locator('.sharing-next .cc-next-links a').last().focus();await page.keyboard.press('Tab');await expect(faq).toBeFocused();expect(await faq.evaluate(e=>getComputedStyle(e).outlineStyle)).not.toBe('none');
 await page.goto(route);await page.keyboard.press('Tab');await expect(page.locator('.skip-link')).toBeFocused();expect(await page.evaluate(()=>matchMedia('(prefers-reduced-motion: reduce)').matches)).toBe(true);
 expect(errors).toEqual([]);expect(external).toEqual([]);
});

test('sharing content remains complete without JavaScript and excludes Gift Card',async({browser})=>{
 const context=await browser.newContext({javaScriptEnabled:false});const page=await context.newPage();await page.goto(route,{waitUntil:'domcontentloaded'});
 for(const id of ['gruppi','raccolta-flash','raccolta-fondi','assistenza-gruppi'])await expect(page.locator('#'+id)).toBeVisible();
 await expect(page.locator('#gruppi')).toContainText('in proporzione ai contributi versati');
 await expect(page.locator('.sharing-flash-steps li')).toHaveCount(3);await expect(page.locator('#raccolta-fondi')).toContainText('anche chi non usa l’App Tinaba');
 await expect(page.locator('#raccolta-fondi')).toContainText('senza dover anticipare per tutti');
 await expect(page.locator('.sharing-related')).toContainText('Non ci sono commissioni o costi di gestione: ogni euro donato arriva a destinazione.');
 await expect(page.locator('#gruppi #groups-tutorial')).toHaveCount(0);
 await expect(page.locator('#raccolta-flash #flash-tutorial')).toBeVisible();
 await expect(page.locator('#raccolta-fondi #funds-tutorial')).toBeVisible();
 await expect(page.locator('main')).not.toContainText(/gift\s*card/i);await expect(page.locator('#sharing-help-title')).toHaveText('Domande su Gruppi e raccolte?');await context.close();
});

test('sharing sources and previous routes redirect directly; sitemap has only the consolidated page',async({request})=>{
 const redirects=JSON.parse(readFileSync('docs/legacy-url-redirects.json','utf8')) as {source:string;destination:string}[];
 const merged=redirects.filter(r=>r.destination.startsWith(route));expect(merged).toHaveLength(6);
 for(const item of merged){const response=await request.get(item.source,{maxRedirects:0});expect(response.status(),item.source).toBe(301);expect(response.headers().location).toBe(item.destination);}
 const sitemap=await(await request.get('/sitemap.xml')).text();expect(sitemap).toContain('https://tinaba.bancaprofilo.it'+route);expect(sitemap).not.toContain('https://tinaba.bancaprofilo.it/condivisione/');
});

test('group videos load only on request, switch correctly and can be closed from the keyboard',async({page})=>{
 const embeds:string[]=[];
 await page.route('https://www.youtube-nocookie.com/embed/**',route=>{
  embeds.push(route.request().url());
  return route.fulfill({contentType:'text/html',body:'<!doctype html><title>Player di prova</title><p>Player richiesto</p>'});
 });
 await page.goto(route);
 await expect(page.locator('[data-group-videos] iframe')).toHaveCount(0);expect(embeds).toEqual([]);
 for(const [selector,ids] of [
  ['#group-videos',['NZ6lgeEws2k','x30WIZKeLXU','ZEQxpy9e770','TcsxVGO5c2k']],
  ['#flash-tutorial',['IR_vsCHk-I4']],
  ['#funds-tutorial',['zD9yvBqSP54']],
 ] as const){
 const gallery=page.locator(selector);
 const choices=gallery.locator(ids.length===1 ? '.sharing-video-placeholder a' : '.sharing-video-choices a');
 await expect(choices).toHaveCount(ids.length);
 for(let i=0;i<ids.length;i++){
  await choices.nth(i).focus();await page.keyboard.press('Enter');
  await expect(gallery.locator('iframe')).toHaveAttribute('src',`https://www.youtube-nocookie.com/embed/${ids[i]}?rel=0`);
  await expect(gallery.locator('iframe')).toHaveAttribute('title',/^Video Tinaba:/);
  await expect(gallery.locator('iframe')).toBeFocused();
  await expect(choices.nth(i)).toHaveAttribute('aria-current','true');
 }
 await gallery.getByRole('button',{name:'Chiudi il video'}).focus();await page.keyboard.press('Enter');
 await expect(gallery.locator('iframe')).toHaveCount(0);await expect(choices.last()).toBeFocused();
 await expect(gallery.locator('.sharing-video-placeholder')).toBeVisible();
 }
});
