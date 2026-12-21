# Store screenshots

`raw/` holds the original phone captures (1440 x 3120) the store screenshots are made from.

`frame.js` puts each capture in a phone frame with a heading and writes the result to:

- `fastlane/metadata/android/nb-NO/images/phoneScreenshots/` for Google Play (1080 x 1920)
- `fastlane/screenshots/no/` for the App Store (1206 x 2622)

To change the frame or the headings, edit `frame.js` and run:

```bash
cd store
npm install
npm run android
npm run iphone
```

It uses the installed Chrome and needs internet access for the Google Fonts headings. Set `CHROME` to the path of `chrome.exe` if Chrome is not found.
