# Hekayat Android app (Trusted Web Activity)

This folder builds the Android app for **حكايات**, the English-learning-by-stories
web app that lives in this repository under `english/`.

The app is a thin Trusted Web Activity: it opens
https://ilm-bebasata.github.io/english/ in Chrome, full screen, once Chrome has
verified `/.well-known/assetlinks.json` against the signing certificate. If no
browser is available it falls back to an in-app WebView, so the app still works
on devices without Chrome.

## What is in here

- `AndroidManifest.xml` - package `io.github.ilmbebasata.hakayat`, versionCode 2, versionName 1.0.1,
  minSdk 21, targetSdk 34, label "Hekayat".
- `src/io/github/ilmbebasata/hakayat/LauncherActivity.java` - the launcher: starts the
  Trusted Web Activity, or opens the site in a WebView as a fallback.
- `res/` - app name and theme plus five launcher icon densities.
- `build.sh` - builds and signs the APK with the Android SDK build-tools.

## Building

You need JDK 17+, Android build-tools 34 and the `android-34` platform, plus the
release keystore. Nothing else: no Gradle, no AndroidX.

```sh
BT=$HOME/android/build-tools/34.0.0 \
PLATFORM=$HOME/android/platforms/android-34/android.jar \
JAVAC=$JAVA_HOME/bin/javac \
KS=keystore.jks KSPASS=keystore-password.txt \
sh build.sh
```

The output is `Hekayat-1.0.1.apk`. It is signed with the release key, so the same
keystore must be used for every future update.

## Digital Asset Links

For the app to open without a browser address bar, the signing certificate
fingerprint must be published at
`https://ilm-bebasata.github.io/.well-known/assetlinks.json`:

```json
[{
  "relation": ["delegate_permission/common.handle_all_urls"],
  "target": {
    "namespace": "android_app",
    "package_name": "io.github.ilmbebasata.hakayat",
    "sha256_cert_fingerprints": ["30:A2:AA:63:65:6B:66:54:C2:D4:AC:93:1E:94:8F:5B:19:4D:3C:01:40:4F:F4:16:15:4D:86:1D:A0:93:32:18"]
  }
}]
```

Releases: https://github.com/ilm-bebasata/ilm-bebasata.github.io/releases

## Licence

MIT, see ../LICENSE.
