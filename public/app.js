'use strict'
const one = (selector, parent = document) => parent.querySelector(selector)
const all = (selector, parent = document) => Array.from(parent.querySelectorAll(selector))
const stage = one('.showcase')
const projects = all('.project')
const backgrounds = all('.scene')
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
let active = 0

const translations = {
  ja: {
    gameText: '午前4時47分、雨上がりの新橋。\n愛車「彗星GT」で、夜明け前の東京を駆け抜ける。',
    filmText: '高速道路から、水辺の高架線、そして東京タワーへ。\n夜が明ける一瞬を切り取った、16秒の短編映像。',
    radioText: '「彗星GT」のカーラジオから流れる音楽。\n街の光とリズムが重なる、16秒のループ。',
    play: 'ゲームをプレイ', trailer: 'PR動画を見る', watch: '映像を再生', listen: '音楽を聴く',
    prev: '前の作品', next: '次の作品', close: '閉じる', back: '作品に戻る', fullscreen: '全画面切り替え', help: '遊び方',
    bio: 'ri1209x のゲーム、映像、音楽を集めました。\n短編映像『東京 2047 ｜ 夜明け前』では、新橋の道路から運河を走る列車を追い、東京タワーまでの街並みを16秒で描いています。\nゲーム『NIGHTSHIFT』では、映像に登場した車を運転できます。ラジオをつけて、映像では通り過ぎた路地にも入ってみてください。',
    credits: 'クレジット', attribution: 'ゲーム、映像、音楽は「東京 2047」より。サイトのキービジュアルはAIで制作したイメージイラストです。',
    mission: '最初の依頼は「夜明けの配達」。新橋のスタート地点から、正面の黄色い目印まで143m進むと荷物を受け取れます。左下の地図の黄色いルートをたどり、有明を目指してください。',
    touch: 'スマホは横向きがおすすめです。左下の矢印でハンドル、右下のボタンで加速・減速。画面をドラッグして周囲を見渡せます。動作が重い場合は、ポーズ画面の「操作・設定」で画質を「軽量」に変更できます。プレイには WebGL 2 が必要です。',
    keys: ['運転・徒歩移動','ブースト / 走る','ドリフト / ジャンプ','車の乗り降り','視点切り替え','マップ・依頼・ガレージ','ポーズ・設定','サウンド切り替え','道路に復帰'],
    toggleAudio: '再生・一時停止', seek: '再生位置',
  },
  en: {
    gameText: '4:47 AM. The rain has stopped in Shimbashi.\nRace the dawn in your Suisei GT.',
    filmText: 'From the highway to the elevated rails.\nSixteen seconds of Tokyo before dawn.',
    radioText: 'A track from the radio of the Suisei GT.\nCity lights and sound on a 16-second loop.',
    play: 'Play game', trailer: 'Watch trailer', watch: 'Watch film', listen: 'Listen now',
    prev: 'Previous work', next: 'Next work', close: 'Close', back: 'Back to works', fullscreen: 'Toggle fullscreen', help: 'How to play',
    bio: 'Games, film and music by ri1209x.\nIn sixteen seconds, Tokyo 2047 — Before Dawn takes you from the streets of Shimbashi to a train above the canal, then up to Tokyo Tower.\nNightshift puts you behind the wheel of the car from the film. Turn up the radio and explore the streets you passed along the way.',
    credits: 'Credits', attribution: 'Game, film and music from Tokyo 2047. The portfolio cover illustrations were made with generative AI.',
    mission: 'For your first delivery, drive 143 m straight ahead to the yellow marker in Shimbashi to collect the package. Follow the yellow route on the minimap to Ariake. The game interface is in Japanese.',
    touch: 'On a phone, try landscape mode. Steer on the left and use the pedals on the right. Drag to look around. If performance drops, pause and select 操作・設定 → 軽量 for lighter graphics. Requires WebGL 2.',
    keys: ['Drive or walk','Boost / run','Drift / jump','Enter or exit car','Switch camera','Map, jobs and garage','Pause and settings','Toggle game audio','Reset to road'],
    toggleAudio: 'Play or pause', seek: 'Playback position',
  }
}

function setLanguage(lang) {
  const copy = translations[lang]
  document.documentElement.lang = lang
  one('#jp').setAttribute('aria-pressed', lang === 'ja')
  one('#en').setAttribute('aria-pressed', lang === 'en')
  all('[data-key]').forEach(el => el.textContent = copy[el.dataset.key])
  all('[data-label]').forEach(el => el.setAttribute('aria-label', copy[el.dataset.label]))
  const list = one('#controls')
  list.replaceChildren()
  const keys = ['WASD / ↑←↓→','Shift','Space','E / F','C','M','Esc / P','V','R']
  keys.forEach((key, i) => {
    const name = document.createElement('dt')
    const value = document.createElement('dd')
    name.textContent = copy.keys[i]
    value.textContent = key
    list.append(name, value)
  })
  try { localStorage.setItem('ri1209x.lang', lang) } catch {}
}
let language = 'ja'
try { if (localStorage.getItem('ri1209x.lang') === 'en') language = 'en' } catch {}
one('#jp').onclick = () => setLanguage('ja')
one('#en').onclick = () => setLanguage('en')
setLanguage(language)

function selectProject(index) {
  active = (index + projects.length) % projects.length
  stage.dataset.project = active
  projects.forEach((project,i) => {
    project.hidden = i !== active
    backgrounds[i].classList.toggle('current', i === active)
    project.classList.toggle('enter', i === active)
  })
  all('[data-slide]').forEach(link => link.setAttribute('aria-pressed', Number(link.dataset.slide) === active))
  one('#number').textContent = String(active + 1).padStart(2,'0')
  document.title = 'ri1209x — ' + ['TOKYO 2047 NIGHTSHIFT','BEFORE DAWN','NIGHT RADIO'][active]
}
one('#home').onclick = event => {
  event.preventDefault()
  if (active !== 0) selectProject(0)
}
one('#prev').onclick = () => selectProject(active-1)
one('#next').onclick = () => selectProject(active+1)
all('[data-slide]').forEach(item => item.onclick = () => {
  item.closest('dialog')?.close()
  selectProject(Number(item.dataset.slide))
})
document.addEventListener('keydown',event => {
  if (one('dialog[open]') || event.ctrlKey || event.altKey || event.metaKey) return
  if (['ArrowRight','ArrowLeft'].includes(event.key)) {
    event.preventDefault()
    selectProject(active+(event.key === 'ArrowRight' ? 1 : -1))
  }
})
let gesture
stage.addEventListener('touchstart', event => {
  gesture = event.touches.length === 1 ? event.touches[0] : null
}, {passive:true})
stage.addEventListener('touchend', event => {
  if (!gesture) return
  const dx = event.changedTouches[0].clientX - gesture.clientX
  const dy = event.changedTouches[0].clientY - gesture.clientY
  if (Math.abs(dx) > 52 && Math.abs(dx) > Math.abs(dy)*1.6) selectProject(active + (dx < 0 ? 1 : -1))
  gesture = null
}, {passive:true})

// Keep the page soundtrack, game mixer and film from playing over one another.
const music = one('#music')
const video = one('video')
const player = one('#player')
const movie = one('#movie')
const game = one('#game')
const guide = one('#howto')
let soundOn = false
let radioPlaying = false
let context, analyser, samples

function updateMusic() {
  const playing = player.open ? radioPlaying : soundOn
  const wanted = playing && !movie.open && !game.open && !document.hidden
  if (!wanted) music.pause()
  else {
    if (context?.state === 'suspended') context.resume().catch(()=>{})
    music.volume = player.open ? .82 : .42
    music.play().catch(error => {
      if (error.name === 'AbortError') return
      soundOn = false
      radioPlaying = false
      updateMusic()
    })
  }
  one('#sound').setAttribute('aria-pressed',soundOn)
  one('.sound-label b').textContent = soundOn ? 'On' : 'Off'
  one('#audio-play use').setAttribute('href',radioPlaying ? '#i-pause' : '#i-play')
}
one('#sound').onclick = () => { soundOn = !soundOn; updateMusic() }
one('#audio-play').onclick = () => { radioPlaying = !radioPlaying; updateMusic() }
one('#seek').oninput = event => { music.currentTime = Number(event.target.value) }
music.addEventListener('timeupdate',() => {
  one('#time').textContent = '00:' + String(Math.floor(music.currentTime)).padStart(2,'0')
  one('#seek').value = music.currentTime
})
document.addEventListener('visibilitychange', () => {
  if (document.hidden) video.pause()
  updateMusic()
})

// The game is the unmodified HTML build. Mounting on demand also releases the
// WebGL context and its audio when the visitor returns to the portfolio.
let continueAfterHelp = false
function mountGame() {
  const frame = document.createElement('iframe')
  frame.title = 'Tokyo 2047 Nightshift'
  frame.allow = 'autoplay; fullscreen'
  frame.src = 'Tokyo_2047_Nightshift.html'
  frame.onload = () => {
    if (game.open && !guide.open) frame.focus()
  }
  one('.game-stage').replaceChildren(frame)
}
function toggleGamePause() {
  const frame = one('iframe',game)
  const pause = frame?.contentDocument?.querySelector('button[data-action="pause"]')
  pause?.click()
}
one('#help').onclick = () => {
  const hud = one('iframe',game)?.contentDocument?.getElementById('hud')
  continueAfterHelp = Boolean(hud && !hud.hidden)
  if (continueAfterHelp) toggleGamePause()
  guide.showModal()
}
guide.addEventListener('close', () => {
  if (continueAfterHelp && game.open) toggleGamePause()
  one('iframe',game)?.focus()
})
// Escape belongs to the game's own pause menu.
game.addEventListener('cancel', event => {
  event.preventDefault()
  one('iframe',game)?.focus()
})

function openPanel(name) {
  const panel = document.getElementById(name)
  const previous = one('dialog[open]')
  if (previous) previous.close()
  panel.showModal()
  if (panel === game) mountGame()
  if (panel === player) {
    radioPlaying = true
    setupSpectrum()
  }
  updateMusic()
  if (panel === movie) {
    video.currentTime = 0
    video.play().catch(() => {}) // Native video controls remain available.
  }
}
all('[data-open]').forEach(button => button.onclick = () => openPanel(button.dataset.open))
all('[data-close]').forEach(button => button.onclick = () => button.closest('dialog').close())
all('dialog').forEach(panel => {
  panel.addEventListener('click',event => {
    if (event.target !== panel || !panel.classList.contains('sheet')) return
    const rect = panel.getBoundingClientRect()
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) panel.close()
  })
  panel.addEventListener('close',() => {
    if (panel.open) return
    if (panel === movie) video.pause()
    if (panel === game) one('.game-stage').replaceChildren()
    if (panel === player) {
      radioPlaying = false
      cancelAnimationFrame(spectrumFrame)
    }
    if (panel.classList.contains('screen') && document.fullscreenElement) document.exitFullscreen().catch(()=>{})
    updateMusic()
  })
})
all('[data-fullscreen]').forEach(button => {
  button.hidden = !document.fullscreenEnabled
  button.onclick = async () => {
    try {
      if (document.fullscreenElement) await document.exitFullscreen()
      else await document.documentElement.requestFullscreen()
    } catch { button.hidden = true }
    if (game.open) one('iframe',game)?.focus()
  }
})

function sizeCanvas(canvas) {
  const scale = Math.min(2,window.devicePixelRatio || 1)
  const {width,height} = canvas.getBoundingClientRect()
  canvas.width = Math.round(width * scale)
  canvas.height = Math.round(height * scale)
  const ctx = canvas.getContext('2d')
  ctx.setTransform(scale,0,0,scale,0,0)
  return {width,height,ctx}
}
let spectrum, spectrumFrame
function setupSpectrum() {
  if (!context && window.AudioContext && (location.protocol !== 'file:' || music.src.startsWith('data:'))) {
    try {
      context = new AudioContext()
      analyser = context.createAnalyser()
      analyser.fftSize = 2048
      analyser.smoothingTimeConstant = .82
      samples = new Uint8Array(analyser.frequencyBinCount)
      context.createMediaElementSource(music).connect(analyser).connect(context.destination)
    } catch { analyser = null }
  }
  spectrum = sizeCanvas(one('#spectrum'))
  cancelAnimationFrame(spectrumFrame)
  spectrumFrame = requestAnimationFrame(drawSpectrum)
}
function drawSpectrum(t) {
  if (!player.open) return
  const {ctx,width,height} = spectrum
  ctx.clearRect(0,0,width,height)
  analyser?.getByteFrequencyData(samples)
  const n = Math.floor(width/5)
  const mid = height*.5
  const color = ctx.createLinearGradient(0,0,width,0)
  color.addColorStop(0,'#ff5123')
  color.addColorStop(.46,'#fff1da')
  color.addColorStop(1,'#f491ff')
  ctx.fillStyle = color
  for (let i=0;i<n;i++) {
    const progress = i/n
    // Log-spaced bins keep bass and treble visible on the same scale.
    const bin = Math.floor(Math.pow(480,progress))
    const level = analyser ? samples[bin]/255 : .5 + .23*Math.sin(t*.002+i*.31)
    const amplitude = radioPlaying && !reducedMotion.matches ? level : .012
    const h = 2 + (height-4)*Math.pow(amplitude,2)*Math.pow(Math.sin(progress*Math.PI),.65)
    ctx.fillRect(i*5,mid-h/2,2.5,h)
  }
  spectrumFrame = requestAnimationFrame(drawSpectrum)
}
window.addEventListener('resize',() => {
  if (player.open) spectrum = sizeCanvas(one('#spectrum'))
})

// Ambient light is drawn in the coordinate space of each illustration.
// Follow object-fit: cover so beacons stay on their towers, even in portrait.
const atmosphere = one('#atmosphere')
const motorway = document.createElementNS('http://www.w3.org/2000/svg','path')
motorway.setAttribute('d','M 743 848 C 830 817 810 778 715 748 C 637 722 448 685 508 634 C 547 604 822 591 723 548 C 701 538 619 515 708 502')
const roadLength = motorway.getTotalLength()
const beacons = [[935,86],[75,109],[133,116],[214,194],[743,334],[1108,318],[27,602],[310,543],[1207,454],[529,461]]
const dust = Array.from({length:84}, () => ({
  x:Math.random(), y:Math.random(), size:Math.random(), rate:Math.random()+.45
}))
let surface, crops, lastTime = 0, animation
function measureScene() {
  surface = sizeCanvas(atmosphere)
  crops = backgrounds.map(scene => {
    const img = one('img',scene)
    const [ox,oy] = getComputedStyle(img).objectPosition.split(' ').map(parseFloat)
    const s = Math.max(img.offsetWidth/1672,img.offsetHeight/941)
    return {s,left:(img.offsetWidth-1672*s)*ox/100,top:(img.offsetHeight-941*s)*oy/100}
  })
}
function glow(ctx,x,y,radius,alpha,hue) {
  ctx.globalAlpha = Math.max(0,Math.min(1,alpha))
  const gradient = ctx.createRadialGradient(x,y,0,x,y,radius)
  gradient.addColorStop(0,'#fffde1')
  gradient.addColorStop(.22,hue)
  gradient.addColorStop(1,hue+'00')
  ctx.fillStyle = gradient
  ctx.fillRect(x-radius,y-radius,radius*2,radius*2)
}
function illustrate(t) {
  animation = requestAnimationFrame(illustrate)
  if (t-lastTime < 38 || !surface) return
  lastTime = t
  const {width,height,ctx} = surface
  ctx.clearRect(0,0,width,height)
  const {s,left,top} = crops[active]
  const seconds = t/1000
  ctx.save()
  ctx.translate(left,top)
  ctx.scale(s,s)
  ctx.globalCompositeOperation = 'lighter'
  if (active === 0) {
    beacons.forEach(([x,y],i) => {
      const pulse = Math.pow(Math.max(0,Math.cos(2.75*seconds+i*2)),7)
      glow(ctx,x,y,i === 0 ? 12 : 7,pulse*.95,'#ff1905')
    })
    for (let i=0;i<10;i++) {
      const pos = (i/10+seconds*.059)%1
      const point = motorway.getPointAtLength(pos*roadLength)
      glow(ctx,point.x,point.y,6-3*pos,.95,'#ffa138')
    }
  }
  for (const d of dust) {
    const tick = seconds*d.rate
    if (active === 1) {
      const y = (d.y*985+tick*660)%985
      const x = (d.x*1750-y*.28+1750)%1750
      ctx.globalAlpha = .12 + d.size*.28
      ctx.strokeStyle = '#abd9ff'
      ctx.lineWidth = .45 + d.size*.5
      ctx.beginPath()
      ctx.moveTo(x,y)
      ctx.lineTo(x+6*d.rate,y-22*d.rate)
      ctx.stroke()
    } else {
      const x = (d.x*1700+1700-(tick*24)%1700)%1700
      const y = (d.y*790+790-(tick*10)%790)%790+130+Math.sin(tick)*16
      const alpha = Math.pow(Math.max(0,Math.sin(tick*1.5+d.y*20)),3)
      glow(ctx,x,y,1.2+3.6*d.size,alpha*.68,active===0 ? '#ff8420' : '#ff90c8')
    }
  }
  ctx.restore()
}
function syncMotion() {
  cancelAnimationFrame(animation)
  atmosphere.hidden = reducedMotion.matches
  if (reducedMotion.matches || document.hidden || one('dialog[open]')) return
  measureScene()
  animation = requestAnimationFrame(illustrate)
}
new ResizeObserver(measureScene).observe(stage)
reducedMotion.addEventListener('change',syncMotion)
document.addEventListener('visibilitychange',syncMotion)
const watches = new MutationObserver(syncMotion)
all('dialog').forEach(dialog => watches.observe(dialog,{attributes:true,attributeFilter:['open']}))
syncMotion()
