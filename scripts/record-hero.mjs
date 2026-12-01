process.env.PLAYWRIGHT_BROWSERS_PATH ||= '.local/pw-browsers'
const { chromium } = await import('playwright')
const browser = await chromium.launch({
  channel:process.env.BROWSER_CHANNEL || (process.platform==='win32'?'msedge':'chromium'),
  executablePath:process.env.CHROMIUM_PATH,
  args:['--use-angle=swiftshader','--enable-unsafe-swiftshader']
})
try {
  const page=await browser.newPage({viewport:{width:1280,height:800},recordVideo:{dir:'.local',size:{width:1280,height:800}}})
  const video=page.video()
  await page.goto(process.env.PREVIEW_URL || 'http://127.0.0.1:4173')
  await page.locator('canvas').waitFor()
  const frame=await page.locator('.viewport').boundingBox()
  await page.mouse.move(frame.x+30,frame.y+50,{steps:25})
  await page.waitForTimeout(650)
  await page.getByRole('button',{name:'Inspect goalkeeper 01'}).hover()
  await page.waitForTimeout(1600)
  await page.mouse.move(1,1,{steps:25})
  await page.waitForTimeout(1000)
  await page.getByRole('button',{name:'Full view'}).click()
  await page.waitForTimeout(1000)
  await page.mouse.wheel(0,530)
  await page.waitForTimeout(550)
  for(const i of [0,1,2,3]){
    await page.locator('.work-index a').nth(i).hover()
    await page.waitForTimeout(450)
  }
  await page.locator('.journey li').first().scrollIntoViewIfNeeded()
  await page.waitForTimeout(800)
  await page.close()
  await video.saveAs('review/phase5/hero-and-motion.webm')
  await video.delete()
} finally {await browser.close()}
