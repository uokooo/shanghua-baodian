#!/bin/bash
set -euo pipefail

PROJECT_DIR="/Users/uoko/.gemini/antigravity/scratch/baodian-github"
SDK_DIR="$HOME/Library/Android/sdk"
BUILD_TOOLS="$SDK_DIR/build-tools/34.0.0"
PLATFORM_JAR="$SDK_DIR/platforms/android-34/android.jar"

AAPT2="$BUILD_TOOLS/aapt2"
D8="$BUILD_TOOLS/d8"
ZIPALIGN="$BUILD_TOOLS/zipalign"
APKSIGNER="$BUILD_TOOLS/apksigner"

JAVA_BIN="/Users/uoko/.rea/jdk-21.0.13+9/Contents/Home/bin"
JAVAC="$JAVA_BIN/javac"
KEYTOOL="$JAVA_BIN/keytool"

BUILD_DIR="$PROJECT_DIR/build"
DIST_DIR="$PROJECT_DIR/dist"
rm -rf "$BUILD_DIR"
mkdir -p "$BUILD_DIR/compiled_res" "$BUILD_DIR/gen" "$BUILD_DIR/classes" "$BUILD_DIR/dex" "$DIST_DIR"

echo "[1/6] Compiling resources..."
"$AAPT2" compile --dir "$PROJECT_DIR/res" -o "$BUILD_DIR/res.zip"

echo "[2/6] Linking resources and assets..."
"$AAPT2" link \
  -I "$PLATFORM_JAR" \
  --manifest "$PROJECT_DIR/AndroidManifest.xml" \
  -A "$PROJECT_DIR/assets" \
  --java "$BUILD_DIR/gen" \
  --min-sdk-version 24 \
  --target-sdk-version 34 \
  -o "$BUILD_DIR/unaligned.apk" \
  "$BUILD_DIR/res.zip"

echo "[3/6] Compiling Java sources..."
find "$PROJECT_DIR/src" "$BUILD_DIR/gen" -name "*.java" > "$BUILD_DIR/sources.txt"
"$JAVAC" \
  --release 11 \
  -g:none \
  -encoding UTF-8 \
  -classpath "$PLATFORM_JAR" \
  -d "$BUILD_DIR/classes" \
  @"$BUILD_DIR/sources.txt"

echo "[4/6] Converting classes to DEX..."
CLASS_FILES=$(find "$BUILD_DIR/classes" -name "*.class")
"$D8" --min-api 24 --lib "$PLATFORM_JAR" --output "$BUILD_DIR/dex" $CLASS_FILES

echo "[5/6] Packaging and aligning APK..."
cd "$BUILD_DIR/dex"
zip -q -u "$BUILD_DIR/unaligned.apk" classes.dex
cd "$PROJECT_DIR"
"$ZIPALIGN" -f -p 4 "$BUILD_DIR/unaligned.apk" "$BUILD_DIR/aligned.apk"

echo "[6/6] Signing APK..."
KEYSTORE="$PROJECT_DIR/baodian-gh.keystore"
if [ ! -f "$KEYSTORE" ]; then
  "$KEYTOOL" -genkeypair -v \
    -keystore "$KEYSTORE" \
    -alias baodian \
    -keyalg RSA -keysize 2048 -validity 10000 \
    -storepass baodian123 -keypass baodian123 \
    -dname "CN=Baodian, OU=App, O=Baodian, L=CN, ST=CN, C=CN"
fi

OUT_APK="$DIST_DIR/shanghua-baodian-v1.0.apk"
"$APKSIGNER" sign \
  --ks "$KEYSTORE" \
  --ks-key-alias baodian \
  --ks-pass pass:baodian123 \
  --key-pass pass:baodian123 \
  --out "$OUT_APK" \
  "$BUILD_DIR/aligned.apk"

"$APKSIGNER" verify --verbose "$OUT_APK"
ls -lh "$OUT_APK"
