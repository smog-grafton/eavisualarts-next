import { chromium } from 'playwright-core';
const browser = await chromium.launch({executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',headless:true});
const paths=['/','/our-work','/our-work/arts-and-culture','/our-work/media-and-free-expression','/our-work/faith-and-belonging','/our-work/digital-safety','/our-work/documentation-and-storytelling','/our-work/ai-and-creativity','/belonging-forum','/campaigns','/learning','/news','/services'];
let failures=0;
for (const width of [320,375,390,430,768,1024,1280,1440,1920]) {
 const page=await browser.newPage({viewport:{width,height:900}});
 for(const path of paths){const response=await page.goto(`http://localhost:3000${path}`,{waitUntil:'load'});await page.evaluate(()=>document.fonts.ready);const overflow=await page.evaluate(()=>document.documentElement.scrollWidth>window.innerWidth);if(!response?.ok()||overflow){console.log(`FAIL ${width} ${path} status=${response?.status()} overflow=${overflow}`);failures++}}
 if(width===390){await page.goto('http://localhost:3000/');await page.screenshot({path:'/tmp/eava-mobile-viewport.png'});await page.getByRole('button',{name:'Open menu'}).click();if(!await page.getByRole('dialog',{name:'Navigation'}).isVisible())failures++;await page.keyboard.press('Escape');if(await page.getByRole('dialog',{name:'Navigation'}).count())failures++}
 if(width===1440){await page.goto('http://localhost:3000/');await page.getByRole('button',{name:'Our work'}).click();if(!await page.getByText('All our work').isVisible())failures++;await page.keyboard.press('Escape');}
 await page.close();
}
console.log(`Browser checks: ${failures} failure(s)`);await browser.close();if(failures)process.exitCode=1;
