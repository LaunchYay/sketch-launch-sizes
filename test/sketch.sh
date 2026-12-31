#!/bin/bash
# The newest Sketch, the plugin in it, and what the commands did. Needs a Mac.
set -e
mkdir -p out
[ -d Sketch.app ] || { curl -sL -o s.zip https://download.sketch.com/sketch.zip; unzip -q s.zip; rm s.zip; }
APP="$PWD/Sketch.app"; T="$APP/Contents/MacOS/sketchtool"; PLUG="$PWD/Launch Sizes.sketchplugin"
"$T" --version
js() { "$T" run-script "$(cat "test/$1.js")" --application="$APP" --without-activating; }
cmd() { echo "== $1"; "$T" run "$PLUG" "$1" --application="$APP" --without-activating; sleep 1; }
js open
cmd add-all
cmd add-logo
js read | tee out/read.txt
grep -q 'RESULT ok' out/read.txt
screencapture -x out/1.png || true
"$T" run "$PLUG" check --application="$APP" --without-waiting > out/check.txt 2>&1 || true
sleep 6
screencapture -x out/2.png || true
cat out/check.txt
