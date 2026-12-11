// Renders the Resources page videos (public/videos/*.mp4 + poster .jpg).
// Each video is an HTML page animated with CSS; Playwright steps through it
// frame by frame and ffmpeg encodes the frames, so output is deterministic.
// Run: node scripts/resource-videos.mjs [file-name]   (needs playwright and ffmpeg installed)
// Sound: narration takes and the music bed live in scripts/audio.
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { chromium } from 'playwright';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const out = path.join(root, 'public/videos');
const img = (name) => pathToFileURL(path.join(root, 'src/assets/images', name)).href;
const IMG = {
  stone: img('hero_architecture_monolith_1796239487732.jpg'),
  board: img('executive_boardroom_advisory_1796239488517.jpg'),
  craft: img('operating_craft_facility_1796239488177.jpg'),
  estate: img('real_assets_commercial_1796239488311.jpg'),
};
const LOGO = pathToFileURL(
  path.join(root, 'public/assets/aistudio/perdura_shaded_logo_option3_transparent_806c9d0b.png'),
).href;
const FPS = 30;

// vo: [start, end] seconds of this scene's line in scripts/audio/<file>.mp3 (one narration take per video).
const end = (vo) => ({ type: 'end', dur: 4.5, vo });
const VIDEOS = [
  {
    file: 'permanent-capital',
    scenes: [
      { type: 'title', bg: IMG.stone, dur: 4, vo: [0, 2.3], kicker: 'Perdura Capital', h: 'Permanent Capital, Explained' },
      { bg: IMG.board, dur: 8.4, vo: [2.6, 9.55], h: 'Most private equity runs on a clock.', sub: 'A fund has a fixed life. Every company it buys must eventually be sold.' },
      { bg: IMG.stone, dur: 6, vo: [9.95, 14.4], h: 'Permanent capital has no clock.', sub: 'No fund deadline. No forced exit. Ownership measured in decades.' },
      { bg: IMG.craft, dur: 8.7, vo: [14.9, 22.1], kicker: 'What that changes', points: ['Decisions judged on long-term cash flow', 'Earnings reinvested in people, systems, and equipment', 'Conservative debt that survives a hard year'] },
      { bg: IMG.estate, dur: 5, vo: [22.4, 25.15], h: 'Built for owners who care what happens next.', sub: 'Your name, your team, and your customers stay whole.' },
      end([25.65, 26.75]),
    ],
  },
  {
    file: 'three-disciplines',
    scenes: [
      { type: 'title', bg: IMG.stone, dur: 4, vo: [0, 1.55], kicker: 'Perdura Capital', h: 'Three Disciplines of Capital' },
      { bg: IMG.craft, dur: 8, vo: [2.2, 8.75], kicker: '01 · Equity', h: 'Permanent stakes in essential businesses.', sub: 'Majority or minority. Management stays. No exit timeline.' },
      { bg: IMG.estate, dur: 8, vo: [9.6, 16], kicker: '02 · Real Estate', h: 'Income-producing property, sourced off-market.', sub: 'Underwritten for steady yield and capital preservation.' },
      { bg: IMG.stone, dur: 7.3, vo: [16.9, 22.65], kicker: '03 · Lending', h: 'Private credit fitted to the business.', sub: 'Senior and subordinated debt, and bridge facilities.' },
      { bg: IMG.board, dur: 5.6, vo: [23.45, 27.4], h: 'One patient balance sheet.', sub: 'Three ways to back enduring operators.' },
      end([27.85, 28.9]),
    ],
  },
  {
    file: 'power-of-patience',
    scenes: [
      { type: 'title', bg: IMG.board, dur: 4, vo: [0, 1.65], kicker: 'Perdura Capital', h: 'The Power of Patience' },
      { bg: IMG.stone, dur: 5, vo: [2.45, 5.25], h: 'Compounding rewards the owner who stays.', sub: 'The same return, held for longer, produces a very different result.' },
      {
        type: 'chart', dur: 14.4, vo: [6.26, 18.95], kicker: 'Illustration', h: '$1.0M compounding at 10% a year',
        // 1.1^5, 1.1^15, 1.1^25; third value is when the bar rises, timed to the narration
        bars: [['5 years', 1.61, 3.9], ['15 years', 4.18, 7.6], ['25 years', 10.83, 10.6]],
        note: 'Arithmetic illustration only. Not a forecast or a statement of any actual return.',
      },
      { bg: IMG.estate, dur: 5.5, vo: [19.76, 23.8], h: 'Time is the advantage.', sub: 'Permanent capital is structured to use it.' },
      end([24.55, 25.6]),
    ],
  },
];

const css = `
@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=block');
*{margin:0;box-sizing:border-box}
body{width:1280px;height:720px;overflow:hidden;background:#111E2E;font-family:'Plus Jakarta Sans',sans-serif;color:#FAF8F4}
.scene{position:absolute;inset:0;overflow:hidden;animation:scene linear both}
.last{animation-name:scenein}
.bg{position:absolute;inset:0;background-size:cover;background-position:center;animation:kb linear both}
.shade{position:absolute;inset:0;background:linear-gradient(90deg,rgba(17,30,46,.94) 0%,rgba(17,30,46,.82) 48%,rgba(17,30,46,.45) 100%)}
.body{position:absolute;left:96px;right:96px;top:0;bottom:0;display:flex;flex-direction:column;justify-content:center}
.rise{animation:rise .9s cubic-bezier(.16,1,.3,1) both}
.rule{width:72px;height:3px;background:#C49B6C;margin-bottom:28px;transform-origin:left;animation:grow .8s cubic-bezier(.16,1,.3,1) both}
.kicker{font-size:19px;font-weight:700;letter-spacing:.2em;text-transform:uppercase;color:#D6B084;margin-bottom:22px}
h1{font-family:'Cormorant Garamond',serif;font-weight:700;font-size:74px;line-height:1.04;letter-spacing:-.01em;max-width:900px;text-wrap:balance}
.title h1{font-size:98px}
.sub{font-size:27px;line-height:1.5;color:#DCE3EA;max-width:760px;margin-top:28px}
.point{display:flex;align-items:center;gap:22px;font-family:'Cormorant Garamond',serif;font-weight:600;font-size:44px;line-height:1.15;padding:20px 0;border-bottom:1px solid rgba(214,176,132,.35);max-width:960px}
.point i{width:10px;height:10px;border-radius:50%;background:#C49B6C;flex:none}
.chart h1{font-size:54px}
.bars{display:flex;align-items:flex-end;gap:96px;height:360px;margin-top:34px;border-bottom:2px solid rgba(214,176,132,.6)}
.bar{width:270px;position:relative;background:linear-gradient(180deg,#D6B084,#9E6330);transform-origin:bottom;animation:barup 1.6s cubic-bezier(.16,1,.3,1) both}
.val{position:absolute;left:0;right:0;font-family:'Cormorant Garamond',serif;font-weight:700;font-size:50px;text-align:center}
.labels{display:flex;gap:96px;margin-top:14px}
.labels span{width:270px;text-align:center;font-size:21px;font-weight:600;color:#DCE3EA}
.col{position:relative;width:270px;height:100%;display:flex;align-items:flex-end}
.note{font-size:16px;color:#9FB0C0;margin-top:22px}
.end{background:#F4F1EA;color:#2A3B4C}
.end .body{align-items:center;text-align:center}
.end img{height:150px;margin-bottom:26px}
.end h1{font-size:76px;color:#2A3B4C}
.end .sub{color:#9E6330;font-weight:600;letter-spacing:.06em;font-size:24px;margin-top:18px}
@keyframes scene{0%{opacity:0}var(--in){opacity:1}var(--out){opacity:1}100%{opacity:0}}
@keyframes scenein{0%{opacity:0}var(--in){opacity:1}100%{opacity:1}}
@keyframes kb{from{transform:scale(1.03)}to{transform:scale(1.15)}}
@keyframes rise{from{opacity:0;transform:translateY(30px)}to{opacity:1;transform:none}}
@keyframes grow{from{transform:scaleX(0)}to{transform:scaleX(1)}}
@keyframes barup{from{transform:scaleY(0)}to{transform:scaleY(1)}}
`;

const esc = (t) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;');

function html(video) {
  let start = 0;
  const scenes = video.scenes.map((s, i) => {
    const at = (offset) => `style="animation-delay:${(start + offset).toFixed(2)}s"`;
    let inner;
    if (s.type === 'end') {
      inner = `<div class="body"><img class="rise" ${at(0.4)} src="${LOGO}"><h1 class="rise" ${at(0.7)}>Perdura Capital</h1><div class="sub rise" ${at(1.1)}>perduracapital.com/resources</div></div>`;
    } else if (s.type === 'chart') {
      const max = Math.max(...s.bars.map((b) => b[1]));
      inner = `<div class="body"><div class="rule" ${at(0.3)}></div><div class="kicker rise" ${at(0.4)}>${esc(s.kicker)}</div><h1 class="rise" ${at(0.6)}>${esc(s.h)}</h1><div class="bars">${s.bars
        .map(([, v, t]) => {
          const h = Math.round((v / max) * 285);
          return `<div class="col"><div class="val rise" style="bottom:${h + 8}px;animation-delay:${(start + t + 0.9).toFixed(2)}s">$${v.toFixed(2)}M</div><div class="bar" style="height:${h}px;animation-delay:${(start + t).toFixed(2)}s"></div></div>`;
        })
        .join('')}</div><div class="labels">${s.bars.map(([l]) => `<span>${esc(l)}</span>`).join('')}</div><div class="note rise" ${at(1.2)}>${esc(s.note)}</div></div>`;
    } else {
      inner =
        `<div class="bg" style="background-image:url('${s.bg}');animation-delay:${start}s;animation-duration:${s.dur + 0.5}s"></div><div class="shade"></div><div class="body"><div class="rule" ${at(0.3)}></div>` +
        (s.kicker ? `<div class="kicker rise" ${at(0.45)}>${esc(s.kicker)}</div>` : '') +
        (s.h ? `<h1 class="rise" ${at(0.65)}>${esc(s.h)}</h1>` : '') +
        (s.sub ? `<div class="sub rise" ${at(1.25)}>${esc(s.sub)}</div>` : '') +
        (s.points ? s.points.map((p, j) => `<div class="point rise" ${at(0.9 + j * 1.1)}><i></i>${esc(p)}</div>`).join('') : '') +
        `</div>`;
    }
    const last = i === video.scenes.length - 1;
    // Scenes overlap by 0.6s so each one fades in over the previous.
    const dur = s.dur + 0.6;
    const el = `<section class="scene ${s.type ?? ''} ${last ? 'last' : ''}" style="animation-delay:${start}s;animation-duration:${dur}s;--in:${((0.6 / dur) * 100).toFixed(1)}%;--out:${((s.dur / dur) * 100).toFixed(1)}%">${inner}</section>`;
    start += s.dur;
    return el;
  });
  return { total: start, page: `<!doctype html><meta charset="utf-8"><style>${css}</style>${scenes.join('')}` };
}

fs.mkdirSync(out, { recursive: true });

// Narration (input 1) is cut per scene and starts VO_LEAD after the scene does; music (input 2,
// "Romantic Inspiration" by Rafael Krux, CC0 via FreePD) sits underneath and ducks while the voice speaks.
const audio = path.join(root, 'scripts/audio');
const VO_LEAD = 0.7;
function mix(scenes, total) {
  let start = 0;
  const clips = scenes.map((s, i) => {
    const [a, b] = s.vo;
    if (b - a + VO_LEAD + 0.3 > s.dur) throw new Error(`scene ${i}: narration (${(b - a).toFixed(1)}s) does not fit in ${s.dur}s`);
    const clip = `[1:a]atrim=${a}:${b},asetpts=PTS-STARTPTS,afade=t=in:d=0.05,afade=t=out:st=${(b - a - 0.08).toFixed(2)}:d=0.08,adelay=${Math.round((start + VO_LEAD) * 1000)}:all=1[v${i}]`;
    start += s.dur;
    return clip;
  });
  return [
    ...clips,
    `${scenes.map((_, i) => `[v${i}]`).join('')}amix=inputs=${scenes.length}:normalize=0,apad=whole_dur=${total},asplit[vo][key]`,
    `[2:a]atrim=0:${total},volume=0.42,afade=t=in:d=1.5,afade=t=out:st=${total - 3}:d=3[bed]`,
    `[bed][key]sidechaincompress=threshold=0.02:ratio=6:attack=150:release=900[duck]`,
    `[vo][duck]amix=inputs=2:normalize=0,alimiter=limit=0.79:level=0[a]`,
  ].join(';');
}
const proxy = process.env.HTTPS_PROXY;
const browser = await chromium.launch(proxy ? { proxy: { server: proxy } } : {});
// Optional argument: render one video by file name.
for (const video of VIDEOS.filter((v) => !process.argv[2] || v.file === process.argv[2])) {
  const { total, page: markup } = html(video);
  // Keyframe percentages cannot be CSS variables, so inline them per scene.
  const tmp = path.join(out, `.${video.file}.html`);
  fs.writeFileSync(tmp, markup.replace(/<section class="scene([^"]*)" style="([^"]*)--in:([\d.]+%);--out:([\d.]+%)">/g, (_, cls, style, i, o) => {
    const name = `s${Math.random().toString(36).slice(2, 8)}`;
    const frames = cls.includes('last')
      ? `0%{opacity:0}${i}{opacity:1}100%{opacity:1}`
      : `0%{opacity:0}${i}{opacity:1}${o}{opacity:1}100%{opacity:0}`;
    return `<style>@keyframes ${name}{${frames}}</style><section class="scene${cls}" style="${style}animation-name:${name}">`;
  }));
  const page = await browser.newPage({ viewport: { width: 1280, height: 720 }, deviceScaleFactor: 1.5, ignoreHTTPSErrors: !!proxy });
  await page.goto(pathToFileURL(tmp).href, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  const seek = (t) =>
    page.evaluate((ms) => {
      for (const a of document.getAnimations()) {
        a.pause();
        a.currentTime = ms;
      }
    }, t * 1000);

  const ff = spawn(
    'ffmpeg',
    ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', String(FPS), '-i', '-',
      '-i', path.join(audio, `${video.file}.mp3`), '-i', path.join(audio, 'music.mp3'),
      '-filter_complex', mix(video.scenes, total), '-map', '0:v', '-map', '[a]', '-c:a', 'aac', '-b:a', '160k', '-t', String(total),
      '-c:v', 'libx264', '-preset', 'slow', '-crf', '24', '-pix_fmt', 'yuv420p', '-movflags', '+faststart',
      path.join(out, `${video.file}.mp4`)],
    { stdio: ['pipe', 'inherit', 'inherit'] },
  );
  for (let f = 0; f < total * FPS; f++) {
    await seek(f / FPS);
    const frame = await page.screenshot({ type: 'jpeg', quality: 95 });
    if (!ff.stdin.write(frame)) await new Promise((r) => ff.stdin.once('drain', r));
  }
  ff.stdin.end();
  await new Promise((r) => ff.on('close', r));

  await seek(3.5); // poster: the settled title card
  await page.screenshot({ type: 'jpeg', quality: 82, scale: 'css', path: path.join(out, `${video.file}.jpg`) });
  await page.close();
  fs.rmSync(tmp);
  console.log(`${video.file}.mp4  ${total}s`);
}
await browser.close();
