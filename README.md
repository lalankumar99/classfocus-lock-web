# ClassFocus Lock — Next.js Website

Clean, wide **White + 3D-Depth** static-first website built with **Next.js (App Router) + Tailwind CSS**, connected silently to the **ClassFocus Lock** Android app via `public/classfocus-sync.json`.

## Quick Start

```bash
npm install
npm run dev
```

## Build Static / Vercel Output

```bash
npm run build
```

Deploy directly to Vercel or any static host (the project uses `output: "export"`).

## Silent App Connection (`public/classfocus-sync.json`)

Edit `public/classfocus-sync.json` in code to update:
- `dailyTip`: Fresh daily focus quote shown inside the Android app when online.
- `latestVersion` / `latestVersionCode`: Triggers the optional update banner in the Android app when higher than the installed version.
- `apkUrl`: Direct download URL for your APK (both the website button and the Android app update banner use this link).

Then set `REMOTE_SYNC_URL` in the Android app (`DailyStudyTipClient.kt`) to:
```
https://<YOUR_WEBSITE_DOMAIN>/classfocus-sync.json
```

Place your signed APK at `public/downloads/ClassFocusLock.apk` (or update `apkUrl` to an external download URL).
