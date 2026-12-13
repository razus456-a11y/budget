# העלאת האתר לאוויר – Studio Yarakchi

האתר הוא סטטי לגמרי (HTML/CSS/JS, בלי שרת ובלי תלות בשירות חיצוני לעיצוב). אפשר להעלות אותו ל-Vercel, Netlify או Cloudflare Pages בחינם.

## מה צריך לפני
1. **כתובת סקריפט הגוגל לטופס** – ראי `docs/form-apps-script.gs` (הוראות בראש הקובץ). את הכתובת שמים ב-`assets/config.js` בשדה `formEndpoint`.
2. **קוד תוסף הנגישות** (אם משתמשים בתוסף) – מדביקים ב-`assets/clone.js` או לפני `</body>` בכל עמוד.
3. **מזהי אנליטיקס/פיקסל** אם רוצים.

## Vercel (מומלץ – כבר יש `vercel.json` עם כותרות אבטחה ומטמון)
1. vercel.com → Add New → Project → לבחור את הריפו `budget` (או ריפו נפרד לאתר).
2. **Root Directory:** `razyarakchi`  ·  Framework Preset: Other  ·  Build Command: ריק  ·  Output Directory: `.`
3. Deploy. מקבלים כתובת `*.vercel.app` לבדיקה.
4. Settings → Domains → Add: `www.razyarakchi.co.il` ו-`razyarakchi.co.il`.
5. אצל חברת הדומיין (DNS): `www` → CNAME ל-`cname.vercel-dns.com`, ו-`@` → A ל-`76.76.21.21` (Vercel מציג את הערכים המדויקים). לבחור שהדומיין הראשי הוא `www` (כך כתובות ה-canonical וה-sitemap כתובות).
6. אחרי שהדומיין עובד: Google Search Console → להוסיף את הדומיין → Sitemaps → `https://www.razyarakchi.co.il/sitemap.xml`.

## רשימת בדיקה לפני הפתיחה
- [ ] הטופס בדף הבית ובדף "עיצוב שוטף" שולח, והמייל מגיע.
- [ ] טופס ההרשמה לניוזלטר בעמוד `digitalmagazine` נטען (שירות חיצוני).
- [ ] קישור הגיליון במייל החודשי מצביע על `/magazine-33-december-2026/`.
- [ ] עמוד 404 (כתובת לא קיימת) מציג את העמוד המעוצב.
- [ ] כל הקישורים הפנימיים הישנים של Wix עובדים (הכתובות נשמרו 1:1).
- [ ] בדיקת נגישות עם קורא מסך בסיסי ובדיקת Lighthouse.

## הערות
- `m.html` בכל תיקייה היא גרסת המובייל; `index.html` מפנה אליה אוטומטית במסכים קטנים.
- `sitemap.xml` ו-`robots.txt` נוצרו אוטומטית; גיליון 33 ועמוד התודה מסומנים noindex.
- התמונות עברו אופטימיזציה (מ-600MB ל-40MB) ללא שינוי נראה לעין.
