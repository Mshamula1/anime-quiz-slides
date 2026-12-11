const { chromium } = require('playwright'); const { spawn } = require('child_process'); const fs = require('fs');
(async () => {
  const b = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }); const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  p.on('pageerror', (e) => console.log('ERR', e.message));
  await p.goto('file://' + __dirname + '/index.html'); await p.waitForFunction('window.ready'); await p.evaluate(() => document.fonts.load('80px Bungee')); await p.evaluate(() => document.fonts.load('80px "Noto Color Emoji"'));
  const grab = (f) => p.evaluate((f) => { drawFrame(f); return document.getElementById('c').toDataURL('image/jpeg', 0.92).split(',')[1]; }, f);
  if (process.argv[2] === '--stills') { for (const f of process.argv[3].split(',').map(Number)) fs.writeFileSync(`still_${f}.jpg`, Buffer.from(await grab(f), 'base64')); await b.close(); return; }
  const n = JSON.parse(fs.readFileSync('sim.json')).frames.length;
  const ff = spawn('ffmpeg', ['-loglevel', 'error', '-y', '-f', 'image2pipe', '-framerate', '30', '-c:v', 'mjpeg', '-i', '-', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '18', '-pix_fmt', 'yuv420p', process.argv[2]], { stdio: ['pipe', 'inherit', 'inherit'] });
  for (let i = 0; i < n; i++) { const buf = Buffer.from(await grab(i), 'base64'); if (!ff.stdin.write(buf)) await new Promise((r) => ff.stdin.once('drain', r)); }
  ff.stdin.end(); await new Promise((r) => ff.on('close', r)); await b.close(); console.log('done');
})();
