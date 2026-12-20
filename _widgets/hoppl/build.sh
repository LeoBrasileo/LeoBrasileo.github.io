#!/usr/bin/env bash
# Compile the HOPPL interpreter to JavaScript for the blog post.
#   ./build.sh <HOPPL-Interpreter checkout> <unzipped kotlinc 2.0.21 dir> <kotlin-stdlib-js-2.0.21.klib>
# Your sources are copied, not changed. The copy gets three edits:
#   - a hook in resume() so the page can show the stacks
#   - the frame descriptions in Frames.kt.part, appended to Interpreter.kt
#   - literal()'s unused Int case removed: in JavaScript 2.0 also counts as an Int
set -euo pipefail
here="$(cd "$(dirname "$0")" && pwd)"
src="$1/src/main/kotlin/hoppl"; kotlinc="$2"; stdlib="$3"
tmp="$(mktemp -d)"; trap 'rm -rf "$tmp"' EXIT

mkdir "$tmp/out"
cp -r "$src" "$tmp/src"
rm "$tmp/src/Main.kt"
cp "$here"/*.kt "$tmp/src/"
interp="$tmp/src/interpreter/Interpreter.kt"
sed -i -e 's/^    while (m\.C\.isNotEmpty()) {$/&\n        onStep?.invoke(m)/' \
       -e '/^    is Int -> hInt(e)$/d' "$interp"
grep -q 'onStep?.invoke' "$interp" || { echo "resume() changed, update build.sh" >&2; exit 1; }
! grep -q 'is Int -> hInt(e)' "$interp" || { echo "literal() changed, update build.sh" >&2; exit 1; }
cat "$here/Frames.kt.part" >> "$interp"

common=(-libraries "$stdlib" -ir-output-dir "$tmp/out" -ir-output-name hoppl -nowarn)
"$kotlinc/bin/kotlinc-js" "${common[@]}" -Xir-produce-klib-dir "$tmp/src"
"$kotlinc/bin/kotlinc-js" "${common[@]}" -Xir-produce-js -Xir-dce -Xir-minimized-member-names \
    -module-kind umd -Xinclude="$tmp/out"
cp "$tmp/out/hoppl.js" "$here/../../blog/hoppl-interpreter/hoppl.js"
