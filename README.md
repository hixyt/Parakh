# Parakh

**Because "urgent" is never urgent.**

Parakh is a UPI scam checker built by Team Pixel Trio for SnowCode Hackathon 2026.

Paste a message, or let Parakh listen to a call, and it tells you if it looks like a UPI scam. It also highlights the exact words that gave it away and tells you what to do next, in English or Hindi.

## Features
- **Check a message:** paste an SMS, WhatsApp or email message. You get a verdict (Scam, Suspicious, or No known red flag), the risky words highlighted, the reason for each red flag, and next steps. Parakh never says "100% safe".
- **Check a screenshot:** tap "Check a screenshot" or drop a PNG or JPG (up to 5 MB) of the message. Parakh reads the text in English or Hindi, puts it in the message box so you can fix any mistakes, and checks it with the same rules.
- **Live Call Guard:** play a demo scam call, or put a real call on speaker and use the microphone. The screen turns red the moment the caller sounds like a scammer.
- **I've been scammed:** call 1930, report on cybercrime.gov.in, and copy a ready message asking your bank to block the transaction and raise a dispute.
- **English / Hindi** toggle.

## Privacy
- Message checks run fully in your browser. The text is not sent anywhere.
- Screenshots are read on your device with Tesseract.js and are never uploaded or stored. The first time, the browser downloads the reader and its English and Hindi language files from the jsDelivr CDN, so this needs internet once.
- The microphone option uses the browser's speech recognition. **Chrome sends this audio to Google for speech recognition.** Parakh does not save any audio.
- The demo call uses a written script, so it works without a microphone.

## Run it
- Open `index.html` in Chrome, or
- Deploy the GitHub repo on Netlify, or drag a folder with `index.html`, `style.css`, `app.js` and `src/` onto Netlify Drop (app.netlify.com/drop).

No build step and no API keys.

## Project files
| File | What it does |
|---|---|
| `index.html` | The page and its three tabs |
| `style.css` | The purple pixel look |
| `app.js` | Tabs, message check, screenshot check, Live Call Guard, help panel, language toggle |
| `src/rules.js` | The red-flag rule engine: `Parakh.analyze(text)` |
| `src/data.js` | Sample messages and demo calls, generated from `data/` |
| `data/samples.json` | 40 test messages (30 scam, 10 safe) |
| `data/call_scripts.json` | Two demo scam calls |
| `test.js` | Checks the rule engine against all 40 samples |
| `tools/make-data.js` | Rebuilds `src/data.js` after you change `data/` |

## Test
```
node test.js
```
This prints how many of the 40 sample messages Parakh labels correctly. These samples were written by our team, so this score is not a measure of real-world accuracy.

## Limits
- Parakh uses fixed rules, so a new kind of scam can slip past it. "No known red flag" is not a guarantee.
- Reading a screenshot can miss or change words, especially in blurry or small images. Check the text in the box before you trust the result.
- Speech recognition accuracy depends on the browser, the microphone and background noise.

## Help numbers (India)
- Cyber fraud helpline: **1930**
- Report online: https://cybercrime.gov.in
- Report suspected fraud messages: Sanchar Saathi (Chakshu)
