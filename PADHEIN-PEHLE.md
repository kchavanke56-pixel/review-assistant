# Review Assistant — Deploy करने के Steps

कोई coding नहीं करनी है, बस नीचे दिए steps follow करें।

---

## Step 1 — GitHub पर account बनाएं
1. github.com पर जाएं → Sign Up → email से free account बनाएं

## Step 2 — नया repository बनाएं और files upload करें
1. GitHub में ऊपर right corner पर **"+"** → **"New repository"**
2. नाम दें: `review-assistant` → Public चुनें → **Create repository**
3. जो page खुलेगा वहां लिखा मिलेगा **"uploading an existing file"** — उस पर click करें
4. इस folder की सारी files (`index.html`, `package.json`, और `api` folder पूरा) drag करके वहां डाल दें
5. नीचे **"Commit changes"** पर click करें

## Step 3 — Anthropic से API key लें
1. **console.anthropic.com** पर जाएं → account बनाएं
2. Billing में जाकर card लगाएं और $5-10 load करें (यह credit धीरे-धीरे use होगा, per-review cost बहुत कम है)
3. **"API Keys"** section में **"Create Key"** पर click करें
4. जो लंबा code जैसा text मिले, उसे कहीं safe जगह copy करके रख लें (यह किसी को share नहीं करना)

## Step 4 — Vercel पर deploy करें
1. **vercel.com** पर जाएं → **"Continue with GitHub"** से sign up करें
2. Dashboard में **"Add New"** → **"Project"**
3. अपनी `review-assistant` repository ढूंढकर **"Import"** करें
4. Deploy करने से पहले, **"Environment Variables"** नाम का section दिखेगा — वहां:
   - **Name:** `ANTHROPIC_API_KEY`
   - **Value:** (वो key paste करें जो Step 3 में मिली थी)
   - **"Add"** पर click करें
5. अब **"Deploy"** button दबाएं
6. 1-2 मिनट में एक live link मिल जाएगा, जैसे: `review-assistant-xyz.vercel.app`

**बस, आपका tool अब live है।**

---

## हर client के लिए अलग link कैसे बनाएं

एक ही live link में आगे यह details जोड़ें:

```
https://review-assistant-xyz.vercel.app/?biz=CLIENT_NAME&link=GOOGLE_REVIEW_LINK&agency=Radhavi Digital&lang=hinglish
```

- `biz` → client के business का नाम
- `link` → उनका Google review link (Google Business Profile → "Get more reviews" से मिलता है)
- `lang` → hindi / english / hinglish

**Example:**
```
https://review-assistant-xyz.vercel.app/?biz=Sharma Restaurant&link=https://g.page/r/xxxx/review&lang=hinglish
```

## QR code बनाना
किसी भी free QR generator पर जाएं (जैसे qrcode.io) → ऊपर वाला पूरा link paste करें → QR image download करें → print करके counter/table पर रख दें।

---

## खर्चा (महीने का)
- Vercel hosting: **₹0** (free tier काफी है)
- GitHub: **₹0**
- Anthropic API: लगभग **₹0.10-0.20 per review draft** — यानी 500 reviews/month पर भी करीब ₹100 से कम

## अटक जाएं तो
अगर किसी step पर confusion हो, वही सवाल यहीं पूछ सकते हैं — मैं specific step पर detail में मदद करूंगा।
