#!/usr/bin/env bash
# Menyiapkan dependensi render di container cloud (idempoten).
set -e
PWV=$(node -e "console.log(require('playwright/package.json').version)" 2>/dev/null || echo "")
if [ -n "$PWV" ]; then pip install -q "playwright==$PWV"; else pip install -q playwright; fi
pip install -q faster-whisper librosa jiwer 2>/dev/null || true
echo "setup OK (playwright python ${PWV:-latest})"
