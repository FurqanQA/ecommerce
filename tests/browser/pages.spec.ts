import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
test('key pages have no broken local links, overflow or WCAG A/AA violations',async({page,request},testInfo)=>{
await page.addInitScript(()=>{if(!localStorage.getItem('velora-demo-v1'))localStorage.setItem('velora-demo-v1',JSON.stringify({state:{introSeen:true},version:0}));});
for(const route of ['/studio','/shop','/product/v01','/looks','/contact','/delivery','/privacy','/presentation']){await page.goto(route);await expect(page.locator('h1')).toBeVisible();expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),route).toBe(true);const a=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21aa']).analyze();expect.soft(a.violations.map(v=>({id:v.id,nodes:v.nodes.map(n=>n.target)})),route).toEqual([]);}
if(testInfo.project.name==='desktop'){await page.goto('/');const links=await page.locator('a').evaluateAll(as=>Array.from(new Set(as.map(a=>a.getAttribute('href')!).filter(h=>h.startsWith('/')&&!h.startsWith('//')))));for(const href of links){const result=await request.get(href);expect(result.status(),href).toBe(200);}}
});
test('Arabic quick add has readable localized feedback',async({page})=>{await page.addInitScript(()=>localStorage.setItem('velora-demo-v1',JSON.stringify({state:{introSeen:true,language:'ar'},version:0})));await page.goto('/shop');await page.locator('.quick-add-btn').first().click({force:true});await expect(page.getByRole('status')).toContainText('تم تحديث الحقيبة');});
