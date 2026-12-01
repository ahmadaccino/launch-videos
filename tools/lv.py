#!/usr/bin/env python3
"""Shared paths and frame access for the launch-video tools.

Every tool accepts
  --ref NAME       a folder under refs/ (or a path); or set LV_REF
  --project DIR    a Remotion project, relative to the repo root; or set LV_PROJECT
A reference's ref.json names its default project, so --project is only needed
for tools run without a reference.

Coordinates are always full-resolution pixels of the video.
"""
import json, os, subprocess, sys, tempfile

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
REFS = os.path.join(ROOT, 'refs')


def _pop(flag):
    if flag in sys.argv:
        i = sys.argv.index(flag)
        if i + 1 >= len(sys.argv):
            sys.exit(f'{flag} needs a value')
        value = sys.argv[i + 1]
        del sys.argv[i:i + 2]
        return value
    return None


_REF = _pop('--ref') or os.environ.get('LV_REF')
_PROJECT = _pop('--project') or os.environ.get('LV_PROJECT')
_cfg = None


def _find(path, bases):
    for base in bases:
        cand = os.path.abspath(os.path.join(base, path))
        if os.path.isdir(cand):
            return cand
    return None


def ref_names():
    if not os.path.isdir(REFS):
        return []
    return sorted(d for d in os.listdir(REFS) if os.path.exists(os.path.join(REFS, d, 'ref.json')))


def has_ref():
    return bool(_REF)


def ref_dir():
    if not _REF:
        sys.exit('no reference selected: pass --ref NAME or set LV_REF. Available: '
                 + (', '.join(ref_names()) or 'none (run: python3 tools/ref.py init NAME URL)'))
    found = _find(_REF, [REFS, os.getcwd(), ROOT])
    if not found:
        sys.exit(f'reference not found: {_REF}. Available: {", ".join(ref_names()) or "none"}')
    return found


def cfg():
    global _cfg
    if _cfg is None:
        path = os.path.join(ref_dir(), 'ref.json')
        if not os.path.exists(path):
            sys.exit(f'{path} is missing: run python3 tools/ref.py init NAME URL')
        with open(path) as fh:
            _cfg = json.load(fh)
    return _cfg


def project_dir():
    name = _PROJECT or (cfg().get('project') if _REF else None)
    if not name:
        sys.exit('no Remotion project selected: pass --project DIR, set LV_PROJECT, or add "project" to ref.json')
    found = _find(name, [ROOT, os.getcwd()])
    if not found:
        sys.exit(f'Remotion project not found: {name}')
    return found


def source():
    return os.path.join(ref_dir(), cfg().get('source', 'source.mp4'))


def frames_dir():
    d = os.path.join(ref_dir(), 'frames')
    if not os.path.exists(os.path.join(d, 'f_00000.jpg')):
        sys.exit(f'{d} has no frames (they are not committed): run python3 tools/ref.py frames --ref {os.path.basename(ref_dir())}')
    return d


def half_path(n):
    return os.path.join(frames_dir(), f'f_{n:05d}.jpg')


def scale():
    """Full-resolution pixels per pixel of the half-resolution frames."""
    return cfg()['width'] / cfg()['half'][0]


def full_path(n):
    """Exact full-resolution frame `n` of the reference, extracted once and cached.

    Seeking to (n - 0.3) / fps is deliberate: seeking to n / fps lands one frame
    late whenever the timestamp rounds up.
    """
    name = os.path.basename(ref_dir())
    path = os.path.join(tempfile.gettempdir(), f'lv_{name}_{n}.png')
    if not os.path.exists(path):
        subprocess.run(['ffmpeg', '-hide_banner', '-loglevel', 'error', '-y', '-ss', f'{max(0, n - 0.3) / cfg()["fps"]:.5f}',
                        '-i', source(), '-frames:v', '1', path], check=True)
    return path


def project_fps():
    """The film's own frame rate ("launch.fps" in its package.json), for labelling frames of a render."""
    try:
        with open(os.path.join(project_dir(), 'package.json')) as fh:
            return float(json.load(fh).get('launch', {}).get('fps') or 30)
    except (OSError, ValueError):
        return 30.0


def out_frames_dir():
    """Where tools/render.sh puts the project's half-scale frames."""
    return os.path.join(project_dir(), 'out', 'frames')
