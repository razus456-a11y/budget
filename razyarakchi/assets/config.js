/* Site configuration.
   formEndpoint: URL that receives a JSON POST for every form submission
   (e.g. a Formspree / Google Apps Script / Make.com webhook URL).
   Until it is set, submissions are NOT delivered anywhere. */
window.CLONE_CONFIG = {
  formEndpoint: 'https://script.google.com/macros/s/AKfycbwSk8jrpwGlVbjgfgW7dIvL8uPgG4z_ylSzuiXhWzkxHrI0jefsir5W7uQCTNn1EYRPfw/exec',
  /* Analytics and ad pixels. Leave empty to keep them off. They only load after the visitor accepts cookies.
     ga4: 'G-XXXXXXXXXX'   metaPixel: '1234567890'   googleAds: 'AW-123456789'   adsLeadLabel: 'abcDEF' (conversion label) */
  tracking: { ga4: 'G-X1FX0RNPFH', metaPixel: '7378418902184808', googleAds: '', adsLeadLabel: '' },
  thankYou: {
    'Homepage contact form': 'תודה רבה! מבטיחה לחזור בקרוב (:',
    'פנייה חדשה מדף ליווי עיצוב גרפי חודשי': 'הפרטים הגיעו אליי. אעבור עליהם ואחזור אליך בוואטסאפ בהקדם עם תשובה לגבי התאמה.'
  }
};
