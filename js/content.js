/* ============================================================
   כל מה שמשתנה באתר נמצא בקובץ הזה. אחרי שינוי: לשמור ולרענן את הדף.
   כל טקסט נכתב פעמיים: he = עברית, en = אנגלית.
   הסבר מלא עם דוגמאות: "איך מעדכנים את האתר.md"
   ============================================================ */
window.SITE = {

  /* ---------- הורדה ----------
     כל עוד url ריק, הכפתור מציג "ההורדה תיפתח בקרוב".
     כשיש קובץ: לשים כאן קישור (GitHub Releases, Google Drive...).
     לא לשים את הקובץ בין קבצי האתר, אלא ב-Releases של הפרויקט ב-GitHub */
  download: { url: 'https://github.com/AlmogiXO/AlmogiXO.github.io/releases/latest/download/Almogs-Clicker-Setup.exe', version: '3.0.1', size: '102 MB' },

  /* ---------- קישור אישי בתפריט העליון ----------
     url ריק = לא מוצג. */
  profile: { label: 'guns.lol', url: 'https://guns.lol/-7' },

  /* ---------- יצירת קשר ----------
     כל שורה היא דרך אחת. url = כפתור שפותח קישור. copy = טקסט עם כפתור העתקה.
     רשימה ריקה [] = האזור לא מוצג. */
  contact: [
    { label: { he: 'פרופיל בדיסקורד', en: 'Discord profile' }, url: 'https://discord.com/users/557553920927596544' },
    { label: { he: 'שם משתמש', en: 'Username' }, copy: 'qzu.' },
    { label: { he: 'מזהה משתמש', en: 'User ID' }, copy: '557553920927596544' }
  ],

  /* ---------- תמונות הרקע ----------
     מופיעות מאחורי חלון התוכנה, בטריילר ובכל המסגרות בדף.
     להחלפה: לשים תמונה רחבה בתיקייה img/walls ולשנות כאן את השם. */
  walls: {
    silk:    'img/walls/silk.webp',
    spheres: 'img/walls/spheres.webp',
    ribbons: 'img/walls/ribbons.webp',
    city:    'img/walls/city.webp',
    dunes:   'img/walls/dunes.webp'
  },
  /* הסדר שבו הרקעים מתחלפים בטריילר (חמישה) */
  trailer: ['silk', 'spheres', 'ribbons', 'city', 'dunes'],

  /* ---------- ערכות הצבע שאפשר לנסות בדף ---------- */
  themes: [
    { name: 'Liquid Glass',    img: 'img/clicker/t-liquid-glass.webp',    wall: 'dunes' },
    { name: 'Black Pearl',     img: 'img/clicker/t-black-pearl.webp',     wall: 'silk' },
    { name: 'Almog Red',       img: 'img/clicker/t-almog-red.webp',       wall: 'spheres' },
    { name: 'ronooosh pink',   img: 'img/clicker/t-ronooosh-pink.webp',   wall: 'dunes' },
    { name: 'Cyberpunk',       img: 'img/clicker/t-cyberpunk.webp',       wall: 'city' },
    { name: 'Aurora Borealis', img: 'img/clicker/t-aurora-borealis.webp', wall: 'silk' },
    { name: 'Obsidian Gold',   img: 'img/clicker/t-obsidian-gold.webp',   wall: 'dunes' },
    { name: 'Ocean',           img: 'img/clicker/t-ocean.webp',           wall: 'ribbons' }
  ],

  /* ---------- היכולות ----------
     size: 'big' = לכל הרוחב, 'half' = חצי רוחב (כדאי לשים שתיים ברצף), 'half end' = חצי רוחב שמראה את הצד הימני של החלון. wall = הרקע מאחורי החלון */
  gallery: [
    { img: 'img/clicker/engine.webp', wall: 'ribbons', size: 'big',
      title: { he: 'ארבע דרכים ללחוץ', en: 'Four ways to click' },
      text:  { he: 'קצב קבוע, קצב אקראי בין שני ערכים, מקבצים עם הפסקות, או רצף צעדים בנקודות שונות על המסך. כל שילוב נשמר בפרופיל.', en: 'A fixed rate, a random rate between two values, bursts with pauses, or a sequence of steps at different points on screen. Every setup is saved as a profile.' } },
    { img: 'img/clicker/stats.webp', wall: 'dunes', size: 'half',
      title: { he: 'כל לחיצה נספרת', en: 'Every click is counted' },
      text:  { he: 'סיכום לכל הרצה, גרפים לפי יום, שבוע וחודש, ו-97 הישגים שנפתחים בדרך. אפשר לייצא ל-CSV או JSON.', en: 'A summary for every run, charts by day, week and month, and 97 achievements to unlock along the way. Export to CSV or JSON.' } },
    { img: 'img/clicker/overlay.webp', wall: 'city', size: 'half end',
      title: { he: 'מונה שצף מעל הכול', en: 'A counter that floats on top' },
      text:  { he: 'חלונית קטנה עם הקצב, הלחיצות והזמן. בזמן הקלקה העכבר עובר דרכה, אז היא לא חוסמת כלום.', en: 'A small panel with rate, clicks and time. While clicking, the mouse passes straight through it, so it never blocks anything.' } }
  ],

  /* ---------- שאלות נפוצות ---------- */
  faq: [
    { q: { he: 'כמה מהר הוא לוחץ?', en: 'How fast does it click?' },
      a: { he: 'קובעים מרווח מאלפית שנייה אחת ומעלה. מתחת לשתי אלפיות הקצב בפועל תלוי במחשב, ולכן הוא לא מובטח.', en: 'You set the interval, from one millisecond up. Below two milliseconds the real rate depends on your computer, so it isn’t guaranteed.' } },
    { q: { he: 'הוא עובד בכל משחק?', en: 'Does it work in every game?' },
      a: { he: 'לא בהכרח. יש משחקים שאוסרים על אוטוקליקר ועלולים לחסום אתכם. בדקו את הכללים לפני שמשתמשים.', en: 'Not necessarily. Some games don’t allow auto clickers and may ban you. Check the rules before you use it.' } },
    { q: { he: 'הוא ממשיך כשהחלון ממוזער?', en: 'Does it keep going when minimized?' },
      a: { he: 'כן, באותו קצב. מתחילים ועוצרים עם מקש קיצור מכל מקום.', en: 'Yes, at the same rate. Start and stop it from anywhere with a hotkey.' } },
    { q: { he: 'השקיפות עובדת בכל מחשב?', en: 'Does the see-through glass work on every computer?' },
      a: { he: 'כדי לראות את שולחן העבודה דרך החלון צריך Windows 11 בגרסה 22H2 ומעלה. ב-Windows 10 התוכנה עובדת, בלי השקיפות.', en: 'Seeing your desktop through the window needs Windows 11, version 22H2 or later. On Windows 10 the app works without the see-through effect.' } },
    { q: { he: 'מה נשמר, ואיפה?', en: 'What is saved, and where?' },
      a: { he: 'ההגדרות והסטטיסטיקות נשמרות רק אצלכם במחשב, בתיקיית המסמכים. התוכנה מתחברת לאינטרנט רק כדי לבדוק ב-GitHub אם יש גרסה חדשה ולהוריד אותה כשאתם מאשרים. את הבדיקה אפשר לכבות בהגדרות.', en: 'Settings and statistics stay on your computer, in the Documents folder. The app only goes online to ask GitHub whether there is a new version, and to download it when you agree. You can turn the check off in the settings.' } },
    { q: { he: 'התוכנה בעברית?', en: 'Which language is the app in?' },
      a: { he: 'כרגע הממשק באנגלית.', en: 'The interface is in English.' } }
  ],

  /* ---------- העבודות, לפי קטגוריות ----------
     קטגוריה עם items ריק מוצגת כ"בקרוב". ברגע שמוסיפים לה עבודה, היא נפתחת לבד.

     דוגמה לעבודה (להעתיק לתוך items: [ ] ):
       { title: { he: 'שם העבודה', en: 'Work name' },
         text:  { he: 'משפט או שניים.', en: 'A sentence or two.' },
         images: ['img/fivem/work-1.webp', 'img/fivem/work-2.webp'],
         link: '' },
     אפשר להוסיף wall: 'silk' כדי שהתמונה תשב בתוך מסגרת עם רקע (מתאים לצילומי מסך).
  */
  works: [
    { id: 'software', name: { he: 'תוכנות', en: 'Software' }, items: [
      { title: { he: "Almog's Clicker", en: "Almog's Clicker" },
        text: { he: 'אוטוקליקר ל-Windows עם פרופילים, סטטיסטיקות ו-54 ערכות צבע.', en: 'An auto clicker for Windows with profiles, statistics and 54 colour themes.' },
        images: ['img/clicker/t-ocean.webp', 'img/clicker/engine.webp', 'img/clicker/stats.webp', 'img/clicker/ach.webp', 'img/clicker/studio.webp', 'img/clicker/overlay.webp'], wall: 'ribbons',
        link: '#top' }
    ] },
    { id: 'fivem', name: { he: 'FiveM', en: 'FiveM' }, soon: { he: 'רכבים, סקריפטים וממשקים לשרת', en: 'Vehicles, scripts and server interfaces' }, items: [] },
    { id: 'models', name: { he: 'מודלים בתלת־ממד', en: '3D models' }, soon: { he: 'מודלים שנבנו ב-Blender', en: 'Models built in Blender' }, items: [] }
  ]
};
