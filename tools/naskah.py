#!/usr/bin/env python3
"""Ambil naskah untuk tanggal & slot tertentu dari naskah/jadwal.json.
Usage: naskah.py 2026-12-18 pagi [--out file.txt]   |   naskah.py --list
"""
import json, sys, os
J = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'naskah', 'jadwal.json')
data = json.load(open(J, encoding='utf-8'))
if '--list' in sys.argv:
    for d in data: print(d['date'], d['slot'], d['chars'], d['title'])
    sys.exit()
date, slot = sys.argv[1], sys.argv[2]
hit = [d for d in data if d['date'] == date and d['slot'] == slot]
if not hit: sys.exit(f'TIDAK ADA naskah untuk {date} {slot}')
d = hit[0]
if '--out' in sys.argv:
    open(sys.argv[sys.argv.index('--out') + 1], 'w', encoding='utf-8').write(d['text'] + '\n')
print(json.dumps(d, ensure_ascii=False))
