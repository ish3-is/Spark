import {chromium} from '@playwright/test';
import {mkdir,writeFile} from 'node:fs/promises';
await mkdir('deliverables/review',{recursive:true});const browser=await chromium.launch();const page=await browser.newPage({viewport:{width:1440,height:900}});await page.addInitScript(()=>localStorage.setItem('rm-space','demo'));const errors=[];page.on('pageerror',e=>errors.push(e.message));const routes=['overview','buildings','floors','labs','devices','explorer','operations','readiness','automation','issues','tasks','analytics','reports','activity','data','settings','about'];
for(const route of routes){await page.goto('http://127.0.0.1:5173/Spark/#'+route);await page.locator('h1').first().waitFor();await page.evaluate(()=>document.fonts.ready);await page.screenshot({path:`deliverables/review/${route}.png`,fullPage:true});}
await writeFile('deliverables/review/browser-errors.json',JSON.stringify(errors));await browser.close();
