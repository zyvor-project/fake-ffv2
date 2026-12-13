const { createCanvas, GlobalFonts, loadImage } = require('@napi-rs/canvas')
const path = require('path')
const fs = require('fs')

const ASSETS_DIR = path.join(__dirname, 'assets')

const ASSETS = {
  font: path.join(ASSETS_DIR, 'fonts', 'TeutonNormal.otf'),
}

const LOBBY_COUNT = 30
const SQUAD4_LOBBY_COUNT = 17
const SQUAD5_LOBBY_COUNT = 24

function getLobbyPath(num) {
  return path.join(ASSETS_DIR, 'lobby', 'solo', `${num}.jpg`)
}

function getSquadLobbyPath(mode, num) {
  return path.join(ASSETS_DIR, 'lobby', mode, `${num}.jpeg`)
}

const config = {
  canvas: { width: 1920, height: 3416 },
  username: {
    a: 2650,
    b: 2790,
    c: 727,
    d: 1319,
    centerX: 1009,
    fontSize: 85,
    maxChars: 20,
  },
  squad: {
    xOffsets4: {
      9: -255,
      11: -272,
      12: -255,
      13: -261,
      14: -267,
      15: -229,
      16: -264,
      17: -300,
    },
    xOffsets5: {
      5: 18,
      6: 33, 7: 33, 8: 33, 9: 33, 10: 33,
      11: 31, 12: 31, 13: 31, 14: 31, 15: 31, 16: 31, 17: 31, 18: 31,
      19: 15, 20: 15, 21: 15, 22: 15, 23: 15,
    },
    slots: [
      { a: 1264, b: 1347, c: 489, d: 898, centerX: 694, fontSize: 57, maxChars: 20 },
      { a: 1585, b: 1665, c: 1078, d: 1487, centerX: 1283, fontSize: 57, maxChars: 20 },
      { a: 1881, b: 1961, c: 1683, d: 2087, centerX: 1885, fontSize: 57, maxChars: 20 },
      { a: 1585, b: 1666, c: 2283, d: 2692, centerX: 2488, fontSize: 57, maxChars: 20 },
      { a: 1265, b: 1347, c: 2890, d: 3297, centerX: 3094, fontSize: 57, maxChars: 20 },
    ],
    slots4: [
      { a: 1491, b: 1570, c: 625, d: 1034, centerX: 830, fontSize: 57, maxChars: 20 },
      { a: 1647, b: 1728, c: 1360, d: 1770, centerX: 1565, fontSize: 57, maxChars: 20 },
      { a: 1490, b: 1570, c: 2097, d: 2505, centerX: 2301, fontSize: 57, maxChars: 20 },
      { a: 1276, b: 1358, c: 2776, d: 3185, centerX: 2981, fontSize: 57, maxChars: 20 },
    ],
    slots4_3704: [
      { a: 1467, b: 1549, c: 625, d: 1012, centerX: 818, fontSize: 57, maxChars: 20 },
      { a: 1620, b: 1702, c: 1346, d: 1734, centerX: 1540, fontSize: 57, maxChars: 20 },
      { a: 1467, b: 1549, c: 2070, d: 2456, centerX: 2263, fontSize: 57, maxChars: 20 },
      { a: 1257, b: 1338, c: 2739, d: 3126, centerX: 2932, fontSize: 57, maxChars: 20 },
    ],
    slots4Overrides: {
      10: [
        { a: 1474, b: 1556, c: 610, d: 1004, centerX: 807, fontSize: 57, maxChars: 20 },
        { a: 1629, b: 1712, c: 1343, d: 1738, centerX: 1540, fontSize: 57, maxChars: 20 },
        { a: 1474, b: 1557, c: 2076, d: 2471, centerX: 2273, fontSize: 57, maxChars: 20 },
        { a: 1259, b: 1341, c: 2754, d: 3148, centerX: 2951, fontSize: 57, maxChars: 20 },
      ],
    },
    slots4_1920: [
      { a: 610, b: 644, c: 450, d: 616, centerX: 533, fontSize: 24, maxChars: 20 },
      { a: 673, b: 707, c: 747, d: 913, centerX: 830, fontSize: 24, maxChars: 20 },
      { a: 610, b: 644, c: 1048, d: 1214, centerX: 1131, fontSize: 24, maxChars: 20 },
      { a: 522, b: 556, c: 1328, d: 1494, centerX: 1411, fontSize: 24, maxChars: 20 },
    ],
    slots5_2612: [
      { a: 877, b: 934, c: 287, d: 572, centerX: 430, fontSize: 40, maxChars: 20 },
      { a: 1098, b: 1156, c: 694, d: 980, centerX: 837, fontSize: 40, maxChars: 20 },
      { a: 1304, b: 1362, c: 1115, d: 1400, centerX: 1258, fontSize: 40, maxChars: 20 },
      { a: 1100, b: 1157, c: 1535, d: 1820, centerX: 1678, fontSize: 40, maxChars: 20 },
      { a: 877, b: 934, c: 1958, d: 2225, centerX: 2092, fontSize: 40, maxChars: 20 },
    ],
  },
  debug: false,
}

let fontLoaded = false

function loadFont() {
  if (fontLoaded) return
  if (!fs.existsSync(ASSETS.font)) {
    throw new Error(`Font tidak ditemukan: ${ASSETS.font}`)
  }
  GlobalFonts.registerFromPath(ASSETS.font, 'TeutonNormal')
  fontLoaded = true
}

function drawGradientUsername(ctx, username, cfg) {
  if (username === '' || username === null) return
  const { a, b, c, d, fontSize, maxChars } = cfg
  const name = String(username ?? 'Player').slice(0, maxChars)
  const boxW = d - c
  const boxH = b - a
  const cx = cfg.centerX ?? (c + boxW / 2)

  let size = fontSize
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'

  while (size > 12) {
    ctx.font = `${size}px TeutonNormal`
    if (ctx.measureText(name).width <= boxW) break
    size -= 1
  }

  ctx.font = `${size}px TeutonNormal`
  const centerY = a + boxH / 2
  const textW = ctx.measureText(name).width
  const gradX1 = cx - textW / 2
  const gradX2 = cx + textW / 2

  const grad = ctx.createLinearGradient(gradX1, centerY, gradX2, centerY)
  grad.addColorStop(0.00, '#FFFDE7')
  grad.addColorStop(0.35, '#FFE57F')
  grad.addColorStop(0.70, '#FFB300')
  grad.addColorStop(1.00, '#FF8F00')

  const scale = size / 85
  ctx.save()
  ctx.shadowColor = 'rgba(0,0,0,0.7)'
  ctx.shadowBlur = 8 * scale
  ctx.shadowOffsetX = 3 * scale
  ctx.shadowOffsetY = 4 * scale
  ctx.fillStyle = grad
  ctx.fillText(name, cx, centerY)
  ctx.restore()
}

function drawDebugSafeZone(ctx, cfg) {
  const { a, b, c, d } = cfg
  const x = c
  const y = a
  const w = d - c
  const h = b - a
  const cx = x + w / 2
  const cy = y + h / 2

  ctx.save()
  ctx.lineWidth = 2
  ctx.strokeStyle = 'rgba(255, 0, 0, 0.85)'
  ctx.strokeRect(x, y, w, h)
  ctx.font = 'bold 22px TeutonNormal'
  ctx.fillStyle = 'rgba(255, 0, 0, 0.9)'
  ctx.textAlign = 'left'
  ctx.textBaseline = 'top'
  ctx.fillText(`safe zone ${w}x${h}`, x + 5, y + 5)
  ctx.strokeStyle = 'rgba(255, 220, 0, 0.85)'
  ctx.lineWidth = 1.5
  ctx.beginPath()
  ctx.moveTo(cx - 14, cy)
  ctx.lineTo(cx + 14, cy)
  ctx.moveTo(cx, cy - 14)
  ctx.lineTo(cx, cy + 14)
  ctx.stroke()
  ctx.fillStyle = 'rgba(255, 220, 0, 0.85)'
  ctx.beginPath()
  ctx.arc(cx, cy, 4, 0, Math.PI * 2)
  ctx.fill()
  ctx.restore()
}

async function renderCard({ lobbyPath, width = null, height = null, entries, outputDir, outputFilename }) {
  loadFont()

  if (!fs.existsSync(lobbyPath)) {
    throw new Error(`Lobby tidak ditemukan: ${lobbyPath}`)
  }

  const lobbyImg = await loadImage(lobbyPath)
  const canvasW = width || lobbyImg.width
  const canvasH = height || lobbyImg.height

  const canvas = createCanvas(canvasW, canvasH)
  const ctx = canvas.getContext('2d')

  ctx.drawImage(lobbyImg, 0, 0, canvasW, canvasH)

  for (const { text, slot } of entries) {
    drawGradientUsername(ctx, text, slot)
    if (config.debug) drawDebugSafeZone(ctx, slot)
  }

  const buffer = await canvas.encode('jpeg', 100)

  const outputFolder = path.join(outputDir, 'fake-ff')
  if (!fs.existsSync(outputFolder)) fs.mkdirSync(outputFolder, { recursive: true })

  const outputPath = path.join(outputFolder, outputFilename)
  fs.writeFileSync(outputPath, buffer)
  return outputPath
}

function clampLobby(lobby, maxCount) {
  return lobby
    ? Math.max(1, Math.min(Number(lobby), maxCount))
    : Math.floor(Math.random() * maxCount) + 1
}

function resolveSquadMode(mode, rawList) {
  if (mode === 'squad4') return 'squad4'
  if (mode === 'squad5') return 'squad5'
  if (rawList.length > 0 && rawList.length <= 4) return 'squad4'
  return 'squad5'
}

function sanitizeFilename(name, fallback) {
  return String(name || fallback).replace(/[<>:"/\\|?*]/g, '_')
}

function getSquadSlots(squadMode, lobbyNum) {
  const { squad } = config
  let baseSlots
  let dx = 0

  if (squadMode === 'squad4') {
    if (squad.slots4Overrides[lobbyNum]) baseSlots = squad.slots4Overrides[lobbyNum]
    else if (lobbyNum >= 11) baseSlots = squad.slots4_1920
    else if (lobbyNum >= 7) baseSlots = squad.slots4_3704
    else baseSlots = squad.slots4
    dx = squad.xOffsets4[lobbyNum] || 0
  } else {
    baseSlots = lobbyNum === 24 ? squad.slots5_2612 : squad.slots
    dx = lobbyNum === 24 ? 0 : (squad.xOffsets5[lobbyNum] || 0)
  }

  return dx
    ? baseSlots.map((s) => ({ ...s, c: s.c + dx, d: s.d + dx, centerX: s.centerX + dx }))
    : baseSlots
}

async function generateFF({ username = 'Player', usernames = null, mode = null, lobby = null, outputDir = './' } = {}) {
  const isSquad =
    mode === 'squad' ||
    mode === 'squad4' ||
    mode === 'squad5' ||
    Array.isArray(usernames) ||
    Array.isArray(username)

  if (isSquad) {
    const rawList = Array.isArray(usernames)
      ? usernames
      : Array.isArray(username)
        ? username
        : [username]

    const squadMode = resolveSquadMode(mode, rawList)
    const maxCount = squadMode === 'squad4' ? SQUAD4_LOBBY_COUNT : SQUAD5_LOBBY_COUNT
    const lobbyNum = clampLobby(lobby, maxCount)
    const activeSlots = getSquadSlots(squadMode, lobbyNum)

    const resolvedNames = activeSlots.map((_, i) =>
      rawList[i] === undefined ? 'Player' : rawList[i]
    )

    const firstValid = resolvedNames.find((n) => n !== '' && n !== null)
    const safeName = sanitizeFilename(firstValid, squadMode)

    const outputPath = await renderCard({
      lobbyPath: getSquadLobbyPath(squadMode, lobbyNum),
      entries: activeSlots.map((slot, i) => ({ text: resolvedNames[i], slot })),
      outputDir,
      outputFilename: `${safeName}-${squadMode}.jpg`,
    })

    return {
      status: 'success',
      code: 200,
      mode: squadMode,
      usernames: resolvedNames,
      lobby: lobbyNum,
      result: outputPath,
    }
  }

  const lobbyNum = clampLobby(lobby, LOBBY_COUNT)
  const { width, height } = config.canvas
  const safeName = sanitizeFilename(username, 'Player')

  const outputPath = await renderCard({
    lobbyPath: getLobbyPath(lobbyNum),
    width,
    height,
    entries: [{ text: username, slot: config.username }],
    outputDir,
    outputFilename: `${safeName}.jpg`,
  })

  return {
    status: 'success',
    code: 200,
    username,
    lobby: lobbyNum,
    result: outputPath,
  }
}

function generateSquad(options = {}) {
  return generateFF({ ...options, mode: options.mode || 'squad' })
}

function generateSquad4(options = {}) {
  return generateFF({ ...options, mode: 'squad4' })
}

function generateSquad5(options = {}) {
  return generateFF({ ...options, mode: 'squad5' })
}

module.exports = generateFF
module.exports.generateFF = generateFF
module.exports.generateSquad = generateSquad
module.exports.generateSquad4 = generateSquad4
module.exports.generateSquad5 = generateSquad5
module.exports.config = config
