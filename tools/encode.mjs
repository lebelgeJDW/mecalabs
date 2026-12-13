import { once } from 'node:events'
import { spawn } from 'node:child_process'
export const fps = 25
export async function encode(name, frame) {
  const ff = spawn(
    process.env.FFMPEG || 'ffmpeg',
    [
      '-hide_banner',
      '-loglevel',
      'error',
      '-y',
      '-f',
      'image2pipe',
      '-vcodec',
      'mjpeg',
      '-framerate',
      String(fps),
      '-i',
      'pipe:0',
      '-an',
      '-vcodec',
      'libx264',
      '-preset',
      'veryfast',
      '-crf',
      '19',
      '-pix_fmt',
      'yuv420p',
      '-movflags',
      '+faststart',
      'public/media/' + name + '.mp4',
    ],
    { stdio: ['pipe', 'inherit', 'inherit'] },
  )
  const done = once(ff, 'close')
  try {
    for (let i = 0; i < 30 * fps; i++) {
      if (!ff.stdin.write(await frame(i))) await once(ff.stdin, 'drain')
    }
  } finally {
    ff.stdin.end()
  }
  if ((await done)[0] !== 0) throw new Error('Erreur encodage ' + name)
  console.log(name, '30 s')
}
