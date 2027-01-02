// Community links, shown on the Home page in this order. `name` and `text` are { en, ar }.
// To publish a channel, replace its PLACEHOLDER with the full link copied from the app.
// A channel stays hidden while its url is empty, still says PLACEHOLDER, or is not a link to that service.
// When no channel has a link, the whole Community section stays hidden.
window.COMMUNITY = [
  {
    id: "whatsapp", url: "PLACEHOLDER", // e.g. https://whatsapp.com/channel/... or https://chat.whatsapp.com/...
    name: { en: "WhatsApp", ar: "واتساب" },
    text: { en: "Get updates on WhatsApp.", ar: "تصلك المستجدات على واتساب." }
  },
  {
    id: "telegram", url: "PLACEHOLDER", // e.g. https://t.me/...
    name: { en: "Telegram", ar: "تيليجرام" },
    text: { en: "Follow us on Telegram.", ar: "تابعنا على تيليجرام." }
  },
  {
    id: "youtube", url: "PLACEHOLDER", // e.g. https://www.youtube.com/@...
    name: { en: "YouTube", ar: "يوتيوب" },
    text: { en: "Watch our videos.", ar: "شاهد مقاطعنا المرئية." }
  },
  {
    id: "instagram", url: "PLACEHOLDER", // e.g. https://www.instagram.com/...
    name: { en: "Instagram", ar: "إنستغرام" },
    text: { en: "See our posts on Instagram.", ar: "شاهد منشوراتنا على إنستغرام." }
  }
];
