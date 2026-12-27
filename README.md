Rewrite README.md so a hackathon judge understands the project in one minute. Keep it short, simple English, no hype words. Use this structure:

1. Title "Parakh" and the line: Because 'urgent' is never urgent.
2. One short paragraph: Parakh checks a UPI or online scam message (typed, pasted or as a screenshot) and a live scam call, in Hindi and English, and explains the red flags in plain words. Everything runs in the browser, nothing is uploaded.
3. Live demo: https://parakh-pixeltrio.netlify.app
4. Demo video: (leave the text "Link will be added" for now)
5. Features: Check a message, Check a screenshot, Live Call Guard, I've been scammed help, Hindi and English toggle.
6. How it works: 15 fixed red-flag rules (list their names), each rule has a reason in both languages, verdict is Scam, Suspicious or No known red flag. Parakh never says 100% safe.
7. How we tested (be honest, use exactly these numbers):
   - Set 1: 40 messages, 40/40 correct. The rules were written while looking at these, so this is not an independent accuracy number.
   - Set 2: 60 new synthetic messages written by someone else (26 scam, 34 safe). On the first run 51/60 were correct. We then fixed three rule patterns. Now all 26 scams are caught and 30 of 34 safe messages are correct. The 4 wrong ones are marked Suspicious, never Scam.
   - These are synthetic messages, not real ones. Real-message testing is next.
8. Limits: fixed rules can miss new scams, screenshot reading can make mistakes, speech recognition in Chrome sends audio to Google, the first screenshot read needs internet to load the text reader.
9. Run it: open index.html, and node test.js for the tests.
10. Team Pixel Trio: Himani Dalvi (team leader), Tanuja Deshmukh, Sayali Gundawar. Event: SnowCode 2026.

Keep the existing privacy and help-number sections if they are accurate. Do not mention docs/PLAN.md or problems.txt. Do not add any tool or AI names. Run node test.js, commit under my name, and then run git push.
