/* ============================================================
   כל מה שמשתנה באתר נמצא בקובץ הזה. אחרי שינוי: לשמור ולרענן את הדף.
   כל טקסט נכתב פעמיים: he = עברית, en = אנגלית.
   הסבר מלא עם דוגמאות: "איך מעדכנים את האתר.md"
   ============================================================ */
window.SITE = {

  /* ---------- הקליקר: מכאן ועד "שאלות נפוצות" הכול שייך לדף clicker ----------

     ---------- הורדה ----------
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

  contactText: { he: 'לשאלות, לרעיונות ולדיווח על באגים, אני בדיסקורד.', en: 'Questions, ideas or bug reports? Reach me on Discord.' },

  /* ---------- קצת עליי (בדף הבית) ----------
     aboutTitle = הכותרת. ב-about כל שורה היא פסקה. למחוק את הרשימה = האזור לא מוצג. */
  aboutTitle: { he: 'עיצוב. דיוק. יצירה.', en: 'Design. Precision. Creation.' },
  about: [
    { he: 'אני עוסק בעיצוב, שינוי והתאמה אישית של מודלים לרכבים בתלת־ממד באמצעות Blender, מתוך תשוקה לעולם הרכב ולעיצוב הדיגיטלי.', en: 'I design, modify and customize 3D car models in Blender, driven by a passion for cars and digital design.' },
    { he: 'כל פרויקט הוא שילוב של יצירתיות, חשיבה עיצובית והקפדה על הפרטים הקטנים ביותר, במטרה להפוך כל רעיון לתוצאה ייחודית.', en: 'Every project combines creativity, design thinking and attention to the smallest details, with the goal of turning each idea into something unique.' },
    { he: 'מוזמנים להתרשם ממגוון העבודות והפרויקטים שלי.', en: 'Feel free to explore my work and projects.' }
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
      text:  { he: 'קצב קבוע, קצב אקראי בין שני ערכים, מקבצים עם הפסקות, או רצף צעדים בנקודות שונות על המסך. כל שילוב נשמר בפרופיל.', en: 'Click at a fixed rate, at a random rate between two values, in bursts with pauses, or in a sequence of steps at different points on the screen. Every setup is saved in a profile.' } },
    { img: 'img/clicker/stats.webp', wall: 'dunes', size: 'half',
      title: { he: 'כל לחיצה נספרת', en: 'Every click is counted' },
      text:  { he: 'סיכום לכל הרצה, גרפים לפי יום, שבוע וחודש, ו-97 הישגים שנפתחים בדרך. אפשר לייצא ל-CSV או JSON.', en: 'Get a summary of every run, charts by day, week and month, and 97 achievements to unlock along the way. You can export the data as CSV or JSON.' } },
    { img: 'img/clicker/overlay.webp', wall: 'city', size: 'half end',
      title: { he: 'מונה שצף מעל הכול', en: 'A counter that stays on top' },
      text:  { he: 'חלונית קטנה עם הקצב, הלחיצות והזמן. בזמן הקלקה העכבר עובר דרכה, אז היא לא חוסמת כלום.', en: 'A small panel shows the rate, the number of clicks and the time. While the clicker is running, the mouse passes straight through the panel, so it never gets in the way.' } }
  ],

  /* ---------- שאלות נפוצות ---------- */
  faq: [
    { q: { he: 'כמה מהר הוא לוחץ?', en: 'How fast can it click?' },
      a: { he: 'קובעים מרווח מאלפית שנייה אחת ומעלה. מתחת לשתי אלפיות הקצב בפועל תלוי במחשב, ולכן הוא לא מובטח.', en: 'You can set the interval to one millisecond or more. Below two milliseconds, the actual rate depends on your computer, so it isn’t guaranteed.' } },
    { q: { he: 'הוא עובד בכל משחק?', en: 'Does it work in every game?' },
      a: { he: 'לא בהכרח. יש משחקים שאוסרים על אוטוקליקר ועלולים לחסום אתכם. בדקו את הכללים לפני שמשתמשים.', en: 'Not necessarily. Some games don’t allow auto clickers and may ban you for using one. Check the rules first.' } },
    { q: { he: 'הוא ממשיך כשהחלון ממוזער?', en: 'Does it keep clicking when the window is minimized?' },
      a: { he: 'כן, באותו קצב. מתחילים ועוצרים עם מקש קיצור מכל מקום.', en: 'Yes, at the same rate. You can start and stop it from anywhere with a hotkey.' } },
    { q: { he: 'השקיפות עובדת בכל מחשב?', en: 'Does the transparency work on every computer?' },
      a: { he: 'כדי לראות את שולחן העבודה דרך החלון צריך Windows 11 בגרסה 22H2 ומעלה. ב-Windows 10 התוכנה עובדת, בלי השקיפות.', en: 'To see your desktop through the window, you need Windows 11, version 22H2 or later. On Windows 10, the app works without the transparency.' } },
    { q: { he: 'מה נשמר, ואיפה?', en: 'What does it save, and where?' },
      a: { he: 'ההגדרות והסטטיסטיקות נשמרות רק אצלכם במחשב, בתיקיית המסמכים. התוכנה מתחברת לאינטרנט רק כדי לבדוק ב-GitHub אם יש גרסה חדשה ולהוריד אותה כשאתם מאשרים. את הבדיקה אפשר לכבות בהגדרות.', en: 'Your settings and statistics stay on your computer, in the Documents folder. The app only goes online to check GitHub for a new version and to download it if you agree. You can turn this check off in the settings.' } },
    { q: { he: 'התוכנה בעברית?', en: 'What language is the app in?' },
      a: { he: 'כרגע הממשק באנגלית.', en: 'For now, the interface is only in English.' } }
  ],

  /* ---------- הקטגוריות והעבודות ----------
     כל קטגוריה היא דלת בדף הבית, שורה בתפריט ותת-אתר משלה (התיקייה page).
     הסדר כאן הוא הסדר באתר. הסבר ודוגמאות: "איך מעדכנים את האתר.md"

     עבודה:
       title, text   שם ותיאור
       facts         שורות קצרות של פרטים (לא חובה)
       images        תמונות. הראשונה גדולה, השאר מתחתיה. לחיצה מגדילה.
       wall          רק לצילומי מסך: הרקע שמאחורי החלון (שם מתוך walls למעלה)
       links         כפתורים (לא חובה)
       page          דף משלה, אם יש. אחרת הרשימה בדף הבית מובילה לדף הקטגוריה
       spin, hero, wire, changes   לדף של רכב: תיקיית הסיבוב (36 תמונות), התמונה הראשית, אותה תמונה כרשת קווים, ורשימת השינויים
       film          true = הטריילר של הקליקר במקום תמונה
       התמונות יכולות להיות שונות לכל שפה: { he: '...', en: '...' } */
  works: [
    { id: 'models', page: 'models/', name: { he: 'תלת־ממד', en: '3D design' }, title: { he: 'עיצוב תלת־ממד', en: '3D design' }, open: true,
      door: { he: 'רכבים שהתאמתי לעולם של GTA, ב-Blender.', en: 'Cars I redesigned in Blender to fit the world of GTA.' },
      items: [
        { title: 'Weeny Issi RS', page: 'models/weeny-issi-rs/', spin: 'img/models/mini-spin', hero: 'img/models/mini-turn.webp', wire: 'img/models/mini-wire.webp',
          changes: [
            { he: 'סמלים וכיתובים של Weeny, היצרן מהעולם של GTA', en: 'Badges and lettering from Weeny, a car brand in the world of GTA' },
            { he: 'גריל עם פסים עומדים', en: 'A grille with vertical slats' },
            { he: 'חישוקים חדשים עם עשרה חישורים', en: 'New ten-spoke wheels' },
            { he: 'טבעת אור חדשה בפנסים הקדמיים', en: 'A new light ring in the headlights' },
            { he: 'פנסים אחוריים חדשים', en: 'New taillights' },
            { he: 'פס צד חדש', en: 'A new side stripe' },
            { he: 'גרסאות קלות יותר למרחק, כדי שהמשחק ירוץ חלק', en: 'Simpler versions for viewing from a distance, so the game runs smoothly' }
          ],
          text: { he: 'רכב קומפקטי שעוצב ושודרג בהתאמה אישית עבור GTA, כולל שינויים בעיצוב החיצוני, צבעים, כיתובים וחלקים ייחודיים. המודל קל יותר ורץ חלק במשחק.', en: 'A compact car, redesigned and custom-upgraded for GTA, with a new exterior design, colors, lettering and unique parts. The model is lighter and runs smoothly in the game.' },
          images: ['img/models/mini-hero.webp', 'img/models/mini-side.webp', 'img/models/mini-rear.webp', 'img/models/mini-open-front.webp', 'img/models/mini-nose.webp', 'img/models/mini-wheel.webp', 'img/models/mini-open-rear.webp'] },
        { title: 'Karin Landstalker XL', page: 'models/karin-landstalker-xl/', spin: 'img/models/karin-spin', hero: 'img/models/karin-turn.webp', wire: 'img/models/karin-wire.webp',
          changes: [
            { he: 'סמלים וכיתובים של Karin, היצרן מהעולם של GTA', en: 'Badges and lettering from Karin, a car brand in the world of GTA' },
            { he: 'גריל חדש עם פסים דקים', en: 'A new grille with slim bars' },
            { he: 'פתחי אוויר ושפה חדשים בפגוש הקדמי', en: 'New air intakes and a new lip on the front bumper' },
            { he: 'פנסים אחוריים חדשים', en: 'New taillights' },
            { he: 'קשתות גלגלים שמתחברות חלק לגוף הרכב', en: 'Wheel arches that blend smoothly into the body' },
            { he: 'גרסאות קלות יותר למרחק, כדי שהמשחק ירוץ חלק', en: 'Simpler versions for viewing from a distance, so the game runs smoothly' }
          ],
          text: { he: 'רכב שטח גדול ומרשים שעבר התאמה אישית, עם עיצוב חיצוני משודרג, פרטים ייחודיים ותוספות לפי בקשת הלקוח.', en: 'A large, impressive off-roader that has been customized, with an upgraded exterior, unique details and additions made at the client’s request.' },
          images: ['img/models/karin-front.webp', 'img/models/karin-side.webp', 'img/models/karin-rear.webp', 'img/models/karin-open-front.webp', 'img/models/karin-arch.webp', 'img/models/karin-open-rear.webp'] }
      ] },

    { id: 'software', page: 'software/', name: { he: 'תוכנות', en: 'Software' },
      door: { he: 'Almog’s Clicker, אוטוקליקר ל-Windows שעשוי מזכוכית.', en: 'Almog’s Clicker, an auto clicker for Windows with a glass look.' },
      items: [
        { title: 'Almog’s Clicker', wide: true, film: true, page: 'clicker/',
          text: { he: 'אוטוקליקר ל-Windows. קובעים קצב, לוחצים על מקש אחד, והוא לוחץ במקומכם.', en: 'An auto clicker for Windows. Set the rate, press one key, and it does the clicking for you.' },
          facts: [
            { he: '54 ערכות צבע ועורך ערכות', en: '54 themes and a theme editor' },
            { he: 'פרופילים, סטטיסטיקות ו-97 הישגים', en: 'Profiles, statistics and 97 achievements' },
            { he: 'Windows 10 ו-11, חינם', en: 'Free, for Windows 10 and 11' }
          ],
          images: ['img/clicker/t-liquid-glass.webp'], wall: 'dunes',
          links: [{ label: { he: 'לדף של הקליקר', en: 'Go to the clicker page' }, url: 'clicker/' }, { label: { he: 'הורדה', en: 'Download' }, url: 'clicker/#download' }] }
      ] }
  ]
};
