# Parakh

**Because 'urgent' is never urgent.**

Parakh checks a UPI or online scam message (typed, pasted or as a screenshot) and a live scam call, in Hindi and English, and explains the red flags in plain words. Everything runs in the browser and nothing you check is uploaded. The one exception is the optional microphone mode, explained under Privacy.

- **Live demo:** https://parakh-pixeltrio.netlify.app
- **Demo video:** https://drive.google.com/file/d/1FDFITTwJ35Aci1RIhYFSh3uJItuy3BLo/view?usp=drivesdk

## Features
- **Check a message:** paste or type an SMS, WhatsApp or email message. You get a verdict, the risky words highlighted, the reason for each red flag, and what to do next.
- **Check a screenshot:** pick or drop a PNG or JPG (up to 5 MB). Parakh reads the text, puts it in the message box so you can fix mistakes, and checks it the same way.
- **Live Call Guard:** play a demo scam call, or put a real call on speaker and use the microphone. The screen turns red when the caller sounds like a scammer.
- **I've been scammed:** call 1930, report on cybercrime.gov.in, and copy a ready message asking your bank to block the transaction.
- **Hindi and English** toggle for the whole app.

## How it works
Parakh uses 15 fixed red-flag rules. Each rule has a reason written in both Hindi and English.

1. Asks for PIN or OTP
2. Collect request or QR to receive money
3. Asks you to install a screen-share app
4. Asks you to move money to a "safe account"
5. Tells you to keep it secret
6. Fake urgency
7. Pretends to be an officer or authority
8. KYC, Aadhaar or account block threat
9. Free money, prize or refund offer
10. Asks you to pay first to get something
11. Fake-looking link
12. Tells you to call an unofficial number
13. "Sent by mistake, please return" trick
14. Easy money, crypto or work-from-home offer
15. Threatens you or your contacts

The verdict is **Scam**, **Suspicious** or **No known red flag**. The first four rules always give Scam. Parakh never says a message is 100% safe.

## How we tested
- **Set 1** (`data/samples.json`): 40 messages, 40/40 correct. The rules were written while looking at these, so this is not an independent accuracy number.
- **Set 2** (`data/samples_set2.json`): 60 new synthetic messages written by someone else (26 scam, 34 safe). On the first run 51/60 were correct. We then fixed a few rule patterns. Now all 26 scams are caught and 30 of 34 safe messages are correct. The 4 wrong ones are marked Suspicious, never Scam.
- **Set 3** (`data/samples_uci.json`): 20 messages from the public SMS Spam Collection (Almeida and Hidalgo, 2011, UCI). English general spam, not UPI scams. 6 of 10 spam messages were flagged, none as Scam. 8 of 10 normal chats were correct. We did not change the rules for this set.
- **Real messages** (`data/samples_real.json`): 2 real promotional messages from verified senders. Both correctly show No known red flag.
- Sets 1 and 2 are synthetic messages, not real ones. Real-message testing is next.

## Limits
- Fixed rules can miss new kinds of scams. "No known red flag" is not a guarantee.
- Screenshot reading can make mistakes, especially with blurry or small text. Check the text in the box.
- Speech recognition in Chrome sends the audio to Google.
- The first screenshot read needs internet to load the text reader.

## Privacy
- Message checks run fully in your browser. The text is not sent anywhere.
- Screenshots are read on your device with Tesseract.js and are never uploaded or stored. The first time, the browser downloads the reader and its English and Hindi language files from the jsDelivr CDN.
- The microphone option uses the browser's speech recognition. **Chrome sends this audio to Google for speech recognition.** Parakh does not save any audio.
- The demo call uses a written script, so it works without a microphone.

## Run it
- Open `index.html` in Chrome. No build step and no API keys.
- Run the tests: `node test.js`

## Help numbers (India)
- Cyber fraud helpline: **1930**
- Report online: https://cybercrime.gov.in
- Report suspected fraud messages: Sanchar Saathi (Chakshu)

## Team Pixel Trio
Himani Dalvi (team leader), Sayali Gundawar , Tanuja Deshmukh. Event: SnowCode 2026.
