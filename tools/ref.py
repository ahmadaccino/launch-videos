#!/usr/bin/env python3
"""Set up a reference video for study.

  ref.py init NAME URL [--project DIR] [--composition ID]
      downloads URL (yt-dlp) to refs/NAME/source.mp4, extracts half-resolution
      frames, detects cuts and builds the overview contact sheets
  ref.py init NAME /path/to/video.mp4      same, from a local file
  ref.py frames --ref NAME                 re-extract frames (after a fresh clone)
  ref.py audio --ref NAME [--project DIR]  copy the soundtrack into <project>/public/soundtrack.m4a
  ref.py info --ref NAME                   print the stored metadata and shot statistics
"""
import json, os, shutil, subprocess, sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import lv


def run(cmd, **kw):
    return subprocess.run(cmd, check=True, **kw)


def probe(path):
    out = run(['ffprobe', '-v', 'error', '-select_streams', 'v:0', '-show_entries', 'stream=width,height,r_frame_rate',
               '-show_entries', 'format=duration', '-of', 'json', path], capture_output=True, text=True).stdout
    data = json.loads(out)
    stream = data['streams'][0]
    num, den = stream['r_frame_rate'].split('/')
    return {'width': int(stream['width']), 'height': int(stream['height']), 'fps': round(int(num) / int(den), 3),
            'duration': round(float(data['format']['duration']), 3)}


def extract_frames(ref):
    frames = os.path.join(ref, 'frames')
    shutil.rmtree(frames, ignore_errors=True)
    os.makedirs(frames)
    run(['ffmpeg', '-hide_banner', '-loglevel', 'error', '-y', '-i', os.path.join(ref, 'source.mp4'),
         '-vf', 'scale=trunc(iw/4)*2:trunc(ih/4)*2', '-q:v', '3', '-start_number', '0', os.path.join(frames, 'f_%05d.jpg')])
    return len(os.listdir(frames))


def tool(name, *args, ref):
    run([sys.executable, os.path.join(lv.ROOT, 'tools', name), *[str(a) for a in args], '--ref', ref])


def init(argv):
    opts = {}
    for flag in ('--composition',):
        if flag in argv:
            i = argv.index(flag); opts[flag] = argv[i + 1]; del argv[i:i + 2]
    if len(argv) != 2:
        sys.exit(__doc__)
    name, url = argv
    ref = os.path.join(lv.REFS, name)
    os.makedirs(ref, exist_ok=True)
    src = os.path.join(ref, 'source.mp4')
    if os.path.exists(src):
        print(f'{src} exists, keeping it')
    elif os.path.exists(url):
        shutil.copy(url, src)
    else:
        run(['yt-dlp', '--quiet', '--no-warnings', '--no-progress', '--merge-output-format', 'mp4',
             '-o', os.path.join(ref, 'source.%(ext)s'), url])
    meta = probe(src)
    count = extract_frames(ref)
    cfg_path = os.path.join(ref, 'ref.json')
    cfg = json.load(open(cfg_path)) if os.path.exists(cfg_path) else {}
    cfg.update({'name': name, 'url': url if not os.path.exists(url) else cfg.get('url'), 'source': 'source.mp4', **meta,
                'frames': count, 'half': [meta['width'] // 4 * 2, meta['height'] // 4 * 2]})
    if lv._PROJECT:
        cfg['project'] = lv._PROJECT
    if '--composition' in opts:
        cfg['composition'] = opts['--composition']
    with open(cfg_path, 'w') as fh:
        json.dump(cfg, fh, indent=2)
        fh.write('\n')
    print(f'{name}: {meta["width"]}x{meta["height"]} {meta["fps"]}fps, {count} frames, {meta["duration"]}s')
    tool('cuts.py', ref=name)
    sheets = os.path.join(ref, 'sheets')
    shutil.rmtree(sheets, ignore_errors=True)
    os.makedirs(sheets)
    step = max(1, round(meta['fps']))          # one tile a second
    per = 48 * step
    for i, start in enumerate(range(0, count, per)):
        tool('sheet.py', 'ref', start, min(count - 1, start + per - step), step, '--cols', 6, '--tw', 320,
             '--out', os.path.join(sheets, f'overview_{i + 1:02d}.jpg'), ref=name)


def frames():
    count = extract_frames(lv.ref_dir())
    print(f'{count} frames in {lv.ref_dir()}/frames')


def audio():
    dest = os.path.join(lv.project_dir(), 'public', 'soundtrack.m4a')
    os.makedirs(os.path.dirname(dest), exist_ok=True)
    run(['ffmpeg', '-hide_banner', '-loglevel', 'error', '-y', '-i', lv.source(), '-vn', '-c:a', 'copy', dest])
    print(dest)


def info():
    print(json.dumps(lv.cfg(), indent=2))
    cuts = os.path.join(lv.ref_dir(), 'cuts.json')
    if os.path.exists(cuts):
        data = json.load(open(cuts))
        print(f'{len(data["cuts"])} hard cuts; median shot {data["median_shot_frames"]} frames; shortest {data["shortest_shot_frames"]}; longest {data["longest_shot_frames"]}')


if __name__ == '__main__':
    if len(sys.argv) < 2 or sys.argv[1] not in ('init', 'frames', 'audio', 'info'):
        sys.exit(__doc__)
    cmd = sys.argv[1]
    if cmd == 'init':
        init(sys.argv[2:])
    else:
        {'frames': frames, 'audio': audio, 'info': info}[cmd]()
