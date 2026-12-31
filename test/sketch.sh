#!/bin/bash
# The newest Sketch, the plugin in it, and what the commands did. Needs a Mac.
set -e
mkdir -p out
[ -d Sketch.app ] || { curl -sL -o s.zip https://download.sketch.com/sketch.zip; unzip -q s.zip; rm s.zip; }
APP="$PWD/Sketch.app"; T="$APP/Contents/MacOS/sketchtool"; PLUG="$PWD/Launch Sizes.sketchplugin"
"$T" --version
curl -sL -o doc.sketch https://raw.githubusercontent.com/sketch-hq/sketch-document/main/packages/file/src/__tests__/with-color-variables.sketch
js() { "$T" run-script "$(sed "s#PATH#'$PWD/doc.sketch'#" "test/$1.js")" --application="$APP" --without-activating; }
cmd() { echo "== $1"; "$T" run "$PLUG" "$1" --application="$APP" --without-activating; sleep 1; }
js open; sleep 8; js page
screencapture -x out/0.png || true
cmd add-all
cmd add-logo
js read | tee out/read.txt
screencapture -x out/1.png || true
grep -q 'RESULT ok' out/read.txt
"$T" run "$PLUG" check --application="$APP" --without-waiting > out/check.txt 2>&1 || true
sleep 6
screencapture -x out/2.png || true
cat out/check.txt