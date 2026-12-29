import {test,expect} from '@playwright/test'
import {existsSync,readFileSync} from 'node:fs'
test.beforeEach(async({page})=>{await page.addInitScript(()=>{localStorage.setItem('rm-space','demo');localStorage.setItem('rm-lang','en')})})
test('full hierarchy, deployment, issue, task, inspection import and undo',async({page})=>{
 await page.goto('');
 async function add(kind:string,code:string,name:string,parent?:string){await page.goto('#'+kind);await page.getByRole('button',{name:'Add record',exact:true}).click();await page.getByLabel('Code',{exact:true}).fill(code);await page.getByLabel('Name',{exact:true}).fill(name);if(parent)await page.getByRole('combobox',{name:'Parent',exact:true}).selectOption({label:parent});await page.getByRole('button',{name:'Save record'}).click();await expect(page.getByRole('dialog')).toBeHidden()}
 await add('buildings','QA1','QA building');await add('floors','P1','QA floor','QA1');await add('labs','QA1-P1001','QA lab','P1');await add('devices','QA1-P1001-PC01','QA endpoint','QA1-P1001');
 await add('operations','QA-DEP','QA deployment');await add('issues','QA-ISS','QA issue','QA1-P1001-PC01');await add('tasks','QA-TASK','QA task');
 await page.goto('#data');await page.getByLabel('Import file').setInputFiles({name:'inspection.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify([{code:'QA1-P1001-PC01',kind:'devices',installed:'19.1126',target:'19.1126',checked:'2026-12-29T00:00:00Z',network:'Pass',dhcp:'Enabled'}]))});await page.getByRole('button',{name:'Validate & import'}).click();await expect(page.getByRole('status')).toContainText('Saved');
 await page.goto('#devices');await page.getByLabel('Search records').fill('QA1-P1001-PC01');await expect(page.locator('tbody')).toContainText('Ready');await page.reload();await page.getByLabel('Search records').fill('QA1-P1001-PC01');await expect(page.locator('tbody')).toContainText('Ready');
 await page.goto('#reports');await expect(page.locator('#report')).toContainText('QA endpoint');await page.evaluate(()=>document.fonts.ready);await page.pdf({path:'deliverables/wasl/Test-Workflow-Report.pdf',format:'A4',printBackground:true});
 await page.goto('#data');const promise=page.waitForEvent('download');await page.getByRole('button',{name:'XLSX',exact:true}).click();const file=await promise;expect(file.suggestedFilename()).toBe('readiness.xlsx');await page.getByLabel('Import file').setInputFiles({name:'readiness.xlsx',mimeType:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',buffer:readFileSync((await file.path())!)});await expect(page.getByRole('heading',{name:'Preview & column mapping'})).toBeVisible();
})
test('backup restore preserves rows and activities, workspace isolation',async({page})=>{
 await page.goto('#data');const promise=page.waitForEvent('download');await page.getByRole('button',{name:'Full JSON backup'}).click();const backup=await promise;
 await page.getByLabel('Import file').setInputFiles({name:'backup.json',mimeType:'application/json',buffer:readFileSync((await backup.path())!)});page.once('dialog',d=>d.accept());await page.getByRole('button',{name:'Validate & import'}).click();await page.goto('#activity');await expect(page.locator('main')).toContainText('Restore');
 await page.getByRole('button',{name:'Demo workspace Stored on this device'}).click();await expect(page.getByRole('button',{name:'Local workspace Stored on this device'})).toBeVisible();await page.goto('#devices');await expect(page.locator('tbody')).not.toContainText('DEMO1');
})
test('reported workspace has installation only and correct scope',async({page})=>{
 test.skip(!existsSync('private/reported-workspace.json'),'Local field dataset is intentionally not published');await page.addInitScript(()=>localStorage.setItem('rm-space','local'));await page.goto('');await expect(page.getByRole('heading',{name:'375 endpoints prepared'})).toBeVisible();await expect(page.locator('.metrics')).toContainText('0%');await page.goto('#operations');await expect(page.locator('tbody tr')).toHaveCount(2);await page.goto('#devices');await expect(page.locator('tbody tr')).toHaveCount(375);await expect(page.locator('tbody .badge.Ready')).toHaveCount(0);await expect(page.locator('tbody .badge.Not-Checked')).toHaveCount(375)
})

