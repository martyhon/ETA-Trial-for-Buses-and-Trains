# Turning HK ETA into an Android APK

The app is a **self-contained static web app** (single `index.html` + assets). This makes it very easy to turn into a native-feeling Android app.

## Recommended: Easiest Method (PWABuilder - No Coding)

1. **Make the folder "installable" as PWA** (already done in this repo):
   - `manifest.json` added
   - Service worker (`sw.js`) added
   - Proper meta tags in `index.html`

2. **Host it online** (required for full PWA features):
   - Easiest: Drag the folder to https://app.netlify.com/drop or use GitHub Pages / Vercel.
   - Or run `python3 -m http.server 8080` locally and use a tunneling tool like `ngrok` (`ngrok http 8080`).

3. Go to **https://pwabuilder.com**
4. Paste your hosted URL (or upload a ZIP of the folder).
5. Click **"Build"** → choose **Android**.
6. Download the ready **.apk** (or .aab for Play Store).

PWABuilder will generate a proper Android app using Trusted Web Activity (TWA) or WebView. It looks and feels native.

## Alternative: Capacitor (Recommended for more native feel)

Requires Node.js + Android Studio.

```bash
# In the project folder
npm init -y
npm install @capacitor/core @capacitor/cli
mkdir -p www
cp index.html manifest.json sw.js icon-192.png icon-512.png www/
npx cap init "HK ETA" "hk.eta.app" --web-dir www

# Add Android platform
npm install @capacitor/android
npx cap add android

# Copy your web assets
npx cap copy

# Open in Android Studio
npx cap open android
```

Then in Android Studio:
- Build → Generate Signed Bundle / APK

You can add native plugins later (notifications, etc.) if wanted.

## Simple Android Studio WebView (Pure Static, No Node)

If you want zero extra tools:

1. Install **Android Studio**.
2. Create a new **Empty Activity** project (Kotlin or Java).
3. Replace `MainActivity.kt` (or .java) with a WebView:

```kotlin
// MainActivity.kt
package your.package.name

import android.os.Bundle
import android.webkit.WebView
import androidx.appcompat.app.AppCompatActivity

class MainActivity : AppCompatActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        val webView = WebView(this)
        setContentView(webView)

        webView.settings.javaScriptEnabled = true
        webView.settings.domStorageEnabled = true
        webView.settings.allowFileAccess = true
        webView.settings.allowContentAccess = true

        // Load the local index.html
        webView.loadUrl("file:///android_asset/index.html")
    }
}
```

4. Copy your `index.html`, `manifest.json`, `sw.js` into `app/src/main/assets/`
5. Add internet permission in `AndroidManifest.xml`:
   ```xml
   <uses-permission android:name="android.permission.INTERNET" />
   ```
6. Build APK.

This is the simplest "wrapper".

## Icons

The `manifest.json` references the included `icon-192.png` and `icon-512.png` (converted from the uploaded WebP artwork).

## Offline Behavior

- UI (tabs, favorites, search) works offline thanks to the service worker.
- Live ETA data requires internet (as expected).

## Tips for Play Store

- Use PWABuilder output + sign it properly.
- Update `manifest.json` with good description, screenshots.
- Consider adding a simple splash screen later.

## Files Added for PWA

- `manifest.json`
- `sw.js`
- PWA meta tags + service worker registration in `index.html`

The original single-file nature is preserved.

Enjoy your native HK ETA app!
