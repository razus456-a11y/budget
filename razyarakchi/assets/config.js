/* Site configuration.
   formEndpoint: URL that receives a JSON POST for every form submission
   (e.g. a Formspree / Google Apps Script / Make.com webhook URL).
   Until it is set, submissions are NOT delivered anywhere. */
window.CLONE_CONFIG = {
  formEndpoint: 'https://script.google.com/macros/s/AKfycbwSk8jrpwGlVbjgfgW7dIvL8uPgG4z_ylSzuiXhWzkxHrI0jefsir5W7uQCTNn1EYRPfw/exec',
  /* Analytics and ad pixels. Leave empty to keep them off. They only load after the visitor accepts cookies.
     ga4: 'G-XXXXXXXXXX'   metaPixel: '1234567890'   googleAds: 'AW-123456789'   adsLeadLabel: 'abcDEF' (conversion label) */
  tracking: { ga4: 'G-X1FX0RNPFH', metaPixel: '7378418902184808', googleAds: '', adsLeadLabel: '' },
  /* Accessibility widget (vee). Loads on every page. Colours kept to the brand palette. */
  a11y: {
    sitekey: '3c4c0a39103d3356d72df1849d8764e1', position: 'Right', language: 'HE', container: '', icon: '',
    access: 'https://vee-crm.com',
    styles: {
      primary_color: '#DEF243', secondary_color: '#FD73EA', background_color: '#DEF243',
      primary_text_color: '#262626', headers_text_color: '#262626', primary_font_size: 14,
      slider_left_color: '#FD73EA', slider_right_color: '#262626',
      icon_vertical_position: 'top', icon_offset_top: 100, icon_offset_bottom: 0,
      highlight_focus_color: '#262626', toggler_icon_color: '#262626'
    },
    links: { acc_policy: 'https://www.razyarakchi.co.il/accessibility/', additional_link: '' },
    options: {
      open: false, aaa: false, hide_tablet: false, hide_mobile: false,
      button_size_tablet: 34, button_size_mobile: 34, position_tablet: 'Right', position_mobile: 'Right',
      icon_vertical_position_tablet: 'top', icon_vertical_position_mobile: 'top',
      icon_offset_top_tablet: 100, icon_offset_bottom_tablet: 0, icon_offset_top_mobile: 100, icon_offset_bottom_mobile: 0,
      keyboard_shortcut: true
    },
    exclude: []
  },
  thankYou: {
    'Homepage contact form': 'תודה רבה! מבטיחה לחזור בקרוב (:',
    'פנייה חדשה מדף ליווי עיצוב גרפי חודשי': 'הפרטים הגיעו אליי. אעבור עליהם ואחזור אליך בוואטסאפ בהקדם עם תשובה לגבי התאמה.'
  }
};
