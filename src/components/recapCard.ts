/**
 * Draws the end-of-game recap as a 1080×1350 PNG (an Instagram portrait / WhatsApp image).
 * Canvas text uses the page's loaded fonts; the logo is the live SVG turned into an image.
 */
export interface CardInput {
  dir: 'rtl' | 'ltr'
  kicker: string
  title: string
  titleColor: string
  rows: { name: string; score: string; color: string }[]
  heading: string
  lines: { text: string; color: string }[]
  footer: string
  logo: SVGSVGElement | null
}

const W = 1080
const H = 1350

const cssVar = (name: string) => getComputedStyle(document.documentElement).getPropertyValue(name).trim()

function loadSvg(svg: SVGSVGElement): Promise<HTMLImageElement> {
  const clone = svg.cloneNode(true) as SVGSVGElement
  clone.setAttribute('xmlns', 'http://www.w3.org/2000/svg')
  // Freeze the animations so the snapshot shows the finished title.
  clone.querySelectorAll('animate, animateTransform, set').forEach((n) => n.remove())
  const url = URL.createObjectURL(new Blob([new XMLSerializer().serializeToString(clone)], { type: 'image/svg+xml' }))
  return new Promise((res, rej) => {
    const img = new Image()
    img.onload = () => {
      URL.revokeObjectURL(url)
      res(img)
    }
    img.onerror = rej
    img.src = url
  })
}

/** Shrink the font until the text fits the width. */
function fit(ctx: CanvasRenderingContext2D, text: string, weight: string, size: number, family: string, maxW: number) {
  let s = size
  do {
    ctx.font = `${weight} ${s}px ${family}`
    if (ctx.measureText(text).width <= maxW) break
    s -= 2
  } while (s > 18)
  return s
}

/** Split text into lines that fit the width. */
function wrap(ctx: CanvasRenderingContext2D, text: string, maxW: number) {
  const words = text.split(' ')
  const lines: string[] = []
  let cur = ''
  for (const w of words) {
    const next = cur ? `${cur} ${w}` : w
    if (ctx.measureText(next).width > maxW && cur) {
      lines.push(cur)
      cur = w
    } else cur = next
  }
  if (cur) lines.push(cur)
  return lines
}

function roundRect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  ctx.beginPath()
  ctx.roundRect(x, y, w, h, r)
}

export async function drawRecapCard(c: CardInput): Promise<Blob> {
  await document.fonts.ready
  const canvas = document.createElement('canvas')
  canvas.width = W
  canvas.height = H
  const base = canvas.getContext('2d')!
  // Content goes on its own layer so it can be centred vertically once its height is known.
  const layer = document.createElement('canvas')
  layer.width = W
  layer.height = H
  const ctx = layer.getContext('2d')!
  const display = cssVar('--display') || 'sans-serif'
  const text = cssVar('--font') || 'sans-serif'
  const bg = cssVar('--bg')
  const surface = cssVar('--surface')
  const paper = cssVar('--paper')
  const dim = cssVar('--text-dim')
  const accent = cssVar('--accent')
  ctx.direction = c.dir
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'

  // Background: brand night sky with small diamonds, like the board pattern.
  base.fillStyle = bg
  base.fillRect(0, 0, W, H)
  base.fillStyle = paper + '14'
  for (let y = 40; y < H; y += 90)
    for (let x = (y / 90) % 2 ? 45 : 0; x < W + 45; x += 90) {
      base.beginPath()
      base.moveTo(x, y - 6)
      base.lineTo(x + 6, y)
      base.lineTo(x, y + 6)
      base.lineTo(x - 6, y)
      base.fill()
    }

  let y = 70
  if (c.logo) {
    try {
      const img = await loadSvg(c.logo)
      const w = 440
      const h = (img.height / img.width) * w || 170
      ctx.drawImage(img, (W - w) / 2, y, w, h)
      y += h + 30
    } catch {
      y += 40
    }
  }

  ctx.fillStyle = dim
  ctx.font = `700 40px ${text}`
  ctx.fillText(c.kicker, W / 2, y + 20)
  y += 90
  const ts = fit(ctx, c.title, '400', 120, display, W - 140)
  ctx.font = `400 ${ts}px ${display}`
  ctx.fillStyle = c.titleColor
  const titleY = y + 10
  ctx.fillText(c.title, W / 2, titleY)
  y += ts * 0.6 + 60

  // Scoreboard rows.
  const rowH = 84
  for (const r of c.rows) {
    roundRect(ctx, 120, y, W - 240, rowH - 14, 22)
    ctx.fillStyle = surface
    ctx.fill()
    ctx.fillStyle = r.color
    roundRect(ctx, c.dir === 'rtl' ? W - 120 - 18 : 120, y, 18, rowH - 14, 9)
    ctx.fill()
    ctx.font = `700 40px ${text}`
    ctx.fillStyle = paper
    ctx.textAlign = c.dir === 'rtl' ? 'right' : 'left'
    ctx.fillText(r.name, c.dir === 'rtl' ? W - 170 : 170, y + (rowH - 14) / 2)
    ctx.textAlign = c.dir === 'rtl' ? 'left' : 'right'
    ctx.font = `400 46px ${display}`
    ctx.fillStyle = r.color
    ctx.fillText(r.score, c.dir === 'rtl' ? 160 : W - 160, y + (rowH - 14) / 2)
    y += rowH
  }
  ctx.textAlign = 'center'

  // Highlights.
  if (c.lines.length) {
    y += 30
    ctx.font = `700 34px ${text}`
    ctx.fillStyle = accent
    ctx.fillText(c.heading, W / 2, y)
    y += 56
    ctx.font = `600 36px ${text}`
    for (const l of c.lines) {
      for (const part of wrap(ctx, l.text, W - 200)) {
        if (y > H - 120) break
        ctx.fillStyle = l.color
        ctx.fillText(part, W / 2, y)
        y += 48
      }
      y += 16
    }
  }

  // Centre the content between the top and the footer, with a glow behind the winner's name.
  const shift = Math.max(0, (H - 130 - y) / 2)
  const glow = base.createRadialGradient(W / 2, titleY + shift, 40, W / 2, titleY + shift, 600)
  glow.addColorStop(0, c.titleColor + '66')
  glow.addColorStop(1, bg + '00')
  base.fillStyle = glow
  base.fillRect(0, 0, W, H)
  base.drawImage(layer, 0, shift)

  base.direction = c.dir
  base.textAlign = 'center'
  base.textBaseline = 'middle'
  base.font = `600 30px ${text}`
  base.fillStyle = dim
  base.fillText(c.footer, W / 2, H - 60)

  return new Promise((res, rej) => canvas.toBlob((b) => (b ? res(b) : rej(new Error('toBlob failed'))), 'image/png'))
}

interface DownloadsNs {
  save: (r: { filename: string; data: Blob }) => Promise<{ status: string }>
}
let downloadsNs: Promise<DownloadsNs | null> | null = null

/** Inside the Claude artifact viewer, files are saved through its `downloads` capability. */
export function warmDownloads(): Promise<DownloadsNs | null> {
  const c = (window as unknown as { claude?: { use?: (n: string) => Promise<unknown> } }).claude
  if (!c?.use) return Promise.resolve(null)
  downloadsNs ??= c.use('downloads').then((x) => (x as DownloadsNs | null) ?? null, () => null)
  return downloadsNs
}

/** Share the image where the browser can (phones), otherwise download it. Returns 'shared' or 'saved'. */
export async function shareOrSave(blob: Blob, filename: string, title: string): Promise<'shared' | 'saved'> {
  const file = new File([blob], filename, { type: 'image/png' })
  if (navigator.canShare?.({ files: [file] })) {
    try {
      await navigator.share({ files: [file], title })
      return 'shared'
    } catch (e) {
      if ((e as Error).name === 'AbortError') return 'shared'
    }
  }
  const ns = await Promise.race([warmDownloads(), new Promise<null>((r) => setTimeout(() => r(null), 1500))])
  if (ns) {
    try {
      await ns.save({ filename, data: blob })
      return 'saved'
    } catch {
      return 'shared'
    }
  }
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  document.body.appendChild(a)
  a.click()
  a.remove()
  setTimeout(() => URL.revokeObjectURL(url), 2000)
  return 'saved'
}
