const sharp = require('sharp')
const fs = require('fs')
const path = require('path')
const https = require('https')
const http = require('http')

const INPUT = process.argv[2]
const SCENE = process.argv[3] || 'scene'
const TILE = 512

const LEVELS = [
  { w: 512, cols: 2, rows: 1 },
  { w: 2000, cols: 4, rows: 2 },
  { w: 4000, cols: 8, rows: 4 },
  { w: 8000, cols: 16, rows: 8 },
  { w: 16000, cols: 32, rows: 16 },
]

const OUT_DIR = path.join(__dirname, '..', 'public', 'tiles', SCENE)

function download(url) {
  return new Promise((resolve, reject) => {
    const mod = url.startsWith('https') ? https : http
    const chunks = []
    mod.get(url, (res) => {
      if ([301, 302, 303, 307, 308].includes(res.statusCode)) {
        download(res.headers.location).then(resolve).catch(reject)
        return
      }
      res.on('data', c => chunks.push(c))
      res.on('end', () => resolve(Buffer.concat(chunks)))
      res.on('error', reject)
    })
  })
}

async function run() {
  if (!INPUT) {
    console.log('用法: node scripts/tile.js <图片路径或URL> [场景名]')
    console.log('  node scripts/tile.js pano.jpg scene-1')
    console.log('  node scripts/tile.js https://xxx.com/pano.jpg scene-1')
    process.exit(1)
  }

  let inputBuf
  if (INPUT.startsWith('http')) {
    console.log('下载中...')
    inputBuf = await download(INPUT)
    console.log(`下载完成 (${(inputBuf.length / 1024 / 1024).toFixed(1)} MB)`)
  } else {
    inputBuf = INPUT
  }

  const meta = await sharp(inputBuf).metadata()
  console.log(`原图: ${meta.width}x${meta.height}`)

  const applicable = LEVELS.filter(l => l.w <= meta.width)
  if (applicable.length === 0) {
    console.log('原图太小，无需切瓦片，直接生成缩略图')
    const thumbDir = path.join(OUT_DIR)
    fs.mkdirSync(thumbDir, { recursive: true })
    await sharp(inputBuf).resize(800, 400).jpeg({ quality: 70 }).toFile(path.join(thumbDir, 'thumb.jpg'))
    console.log('缩略图已生成')
    return
  }

  for (let l = 0; l < applicable.length; l++) {
    const { w, cols, rows } = applicable[l]
    const h = Math.round(w / 2)
    const dir = path.join(OUT_DIR, `L${l}`)
    fs.mkdirSync(dir, { recursive: true })

    const resized = await sharp(inputBuf).resize(w, h).jpeg().toBuffer()

    let count = 0
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        await sharp(resized)
          .extract({ left: c * TILE, top: r * TILE, width: Math.min(TILE, w - c * TILE), height: Math.min(TILE, h - r * TILE) })
          .jpeg({ quality: 85 })
          .toFile(path.join(dir, `${c}_${r}.jpg`))
        count++
      }
    }
    console.log(`L${l} (${w}x${h}, ${cols}x${rows}) → ${count} 片`)
  }

  const thumbPath = path.join(OUT_DIR, 'thumb.jpg')
  await sharp(inputBuf).resize(800, 400).jpeg({ quality: 70 }).toFile(thumbPath)
  console.log('缩略图: thumb.jpg')
  console.log('完成!')
}

run().catch(e => { console.error(e); process.exit(1) })
