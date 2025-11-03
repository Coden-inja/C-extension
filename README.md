# Tab Title Picker — Chrome extension

This is a minimal Chrome extension that adds a popup with a button. When you click the button, it fetches the title of the currently active tab and displays it in the popup.

## How to load (developer mode)

1. Open Chrome and go to `chrome://extensions`.
2. Enable "Developer mode" (top-right).
3. Click "Load unpacked" and select this folder:

   `C:\Users\Yogesh Kumar\Desktop\C-extension`

4. The extension should appear in your toolbar. Click its icon to open the popup and press the button to see the current tab's title.

## Files

- `manifest.json` — Manifest v3 with `tabs` permission.
- `popup.html` — Popup UI.
- `popup.css` — Styles for the popup.
- `popup.js` — Logic that queries `chrome.tabs` for the active tab title.


