import { chromium } from 'playwright'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

// Public pages only. The only value typed is a public ZIP code to move past a navigation step.
// Never submits, creates accounts, or reaches identity verification or payment.
const rawDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../raw-es')
fs.mkdirSync(rawDir, { recursive: true })
const profileDir = fs.mkdtempSync(path.join(os.tmpdir(), 'es-walkthrough-'))

const context = await chromium.launchPersistentContext(profileDir, {
  executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  headless: true,
  viewport: { width: 1280, height: 900 },
})
const page = context.pages()[0] || (await context.newPage())
const shot = async (name) => {
  await page.waitForTimeout(1000)
  await page.screenshot({ path: path.join(rawDir, `${name}.png`), fullPage: true })
  console.log('captured', name)
}
const next = async () => {
  await page.locator('input[name=next]:visible').click()
  await page.waitForLoadState('networkidle').catch(() => undefined)
}

try {
  await page.goto('https://www.ssa.gov/es/numero-y-tarjeta/replace-card', { waitUntil: 'networkidle', timeout: 60000 })
  await shot('ssa-card-es')

  await page.goto(
    'https://doh.wa.gov/es/licenses-permits-and-certificates/vital-records/ordering-vital-record/solicitud-de-un-acta-de-nacimiento',
    { waitUntil: 'networkidle', timeout: 60000 },
  )
  await shot('doh-birth-es')

  await page.goto(
    'https://www.washingtonconnection.org/eapplication/home.go?action=Introduction&source=&locale=es_es',
    { waitUntil: 'networkidle', timeout: 60000 },
  )
  const dialog = page.getByRole('dialog')
  if (await dialog.isVisible().catch(() => false)) await dialog.locator('button').last().click()
  await shot('wc-intro-es')

  await next()
  await next()
  await page.locator('#zipCode').fill('98101')
  await next()
  const basicFood = page.getByLabel('Alimentos Básicos', { exact: false }).first()
  await basicFood.check().catch(() => console.log('could not check Basic Food'))
  await shot('wc-needs-es')
} finally {
  await context.close()
  fs.rmSync(profileDir, { recursive: true, force: true })
}
