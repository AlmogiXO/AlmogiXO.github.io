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

  contactText: { he: 'לשאלות, לרעיונות ולדיווח על באגים, אני בדיסקורד.', en: 'For questions, ideas and bug reports, I’m on Discord.' },

  /* ---------- קצת עליי (בדף הבית) ----------
     כל שורה היא פסקה. למחוק את הרשימה = האזור לא מוצג. */
  about: [
    { he: 'היי, אני אלמוג. ביום-יום אני לוקח רכבים ומעצב אותם מחדש ב-Blender עד שהם נראים כאילו יצאו ישר מ-GTA.', en: 'Hi, I’m Almog. Day to day I take cars and redesign them in Blender until they look like they came straight out of GTA.' },
    { he: 'ריכזתי כאן את הפרויקטים והמודלים שיצרתי עד עכשיו - מוזמנים להציץ.', en: 'I’ve gathered the projects and models I’ve made so far here. Come take a look.' }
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
    { id: 'software', page: 'software/', name: { he: 'תוכנות', en: 'Software' },
      door: { he: 'Almog’s Clicker, אוטוקליקר ל-Windows שעשוי מזכוכית.', en: 'Almog’s Clicker, a Windows auto clicker made of glass.' },
      items: [
        { title: 'Almog’s Clicker', wide: true, film: true, page: 'clicker/',
          text: { he: 'אוטוקליקר ל-Windows. קובעים קצב, לוחצים על מקש אחד, והוא לוחץ במקומכם.', en: 'An auto clicker for Windows. Set the rate, press one key, and it does the clicking for you.' },
          facts: [
            { he: '54 ערכות צבע ועורך ערכות', en: '54 themes and a theme editor' },
            { he: 'פרופילים, סטטיסטיקות ו-97 הישגים', en: 'Profiles, statistics and 97 achievements' },
            { he: 'Windows 10 ו-11, חינם', en: 'Windows 10 and 11, free' }
          ],
          images: ['img/clicker/t-liquid-glass.webp'], wall: 'dunes',
          links: [{ label: { he: 'לדף של הקליקר', en: 'Open the clicker page' }, url: 'clicker/' }, { label: { he: 'הורדה', en: 'Download' }, url: 'clicker/#download' }] }
      ] },

    { id: 'models', page: 'models/', name: { he: 'תלת־ממד', en: '3D design' }, title: { he: 'עיצוב תלת־ממד', en: '3D design' }, open: true,
      door: { he: 'רכבים שהתאמתי לעולם של GTA, ב-Blender.', en: 'Cars I adapted to the world of GTA, in Blender.' },
      items: [
        { title: 'Weeny Issi RS', page: 'models/weeny-issi-rs/', spin: 'img/models/mini-spin', hero: 'img/models/mini-turn.webp', wire: 'img/models/mini-wire.webp',
          changes: [
            { he: 'סמלים וכיתובים של Weeny, היצרן מהעולם של GTA', en: 'Badges and lettering of Weeny, the maker from the world of GTA' },
            { he: 'גריל עם פסים עומדים', en: 'A grille with upright fins' },
            { he: 'חישוקים חדשים עם עשר חישורים', en: 'New ten-spoke wheels' },
            { he: 'טבעת אור חדשה בפנסים הקדמיים', en: 'A new light ring in the head lamps' },
            { he: 'פנסים אחוריים חדשים', en: 'New tail lamps' },
            { he: 'פס צד חדש', en: 'A new side stripe' },
            { he: 'גרסאות קלות יותר למרחק, כדי שהמשחק ירוץ חלק', en: 'Lighter versions for a distance, so the game runs smoothly' }
          ],
          text: { he: 'רכב קטן ועצבני בגרסת GTA: סמלים, כיתובים, צמיגים וחלקי מרכב שעוצבו מחדש.', en: 'A small, angry car in a GTA version: redesigned badges, lettering, tyres and body parts.' },
          images: ['img/models/mini-hero.webp', 'img/models/mini-side.webp', 'img/models/mini-rear.webp', 'img/models/mini-open-front.webp', 'img/models/mini-nose.webp', 'img/models/mini-wheel.webp', 'img/models/mini-open-rear.webp'] },
        { title: 'Karin Landstalker XL', page: 'models/karin-landstalker-xl/', spin: 'img/models/karin-spin', hero: 'img/models/karin-turn.webp', wire: 'img/models/karin-wire.webp',
          changes: [
            { he: 'סמלים וכיתובים של Karin, היצרן מהעולם של GTA', en: 'Badges and lettering of Karin, the maker from the world of GTA' },
            { he: 'גריל חדש עם פסים דקים', en: 'A new grille with slim bars' },
            { he: 'פתחי אוויר ושפה חדשים בפגוש הקדמי', en: 'New air intakes and lip in the front bumper' },
            { he: 'פנסים אחוריים חדשים', en: 'New tail lamps' },
            { he: 'קשתות גלגלים שמתחברות חלק לגוף הרכב', en: 'Wheel arches that flow into the body' },
            { he: 'גרסאות קלות יותר למרחק, כדי שהמשחק ירוץ חלק', en: 'Lighter versions for a distance, so the game runs smoothly' }
          ],
          text: { he: 'רכב שטח גדול עם חזית, פנסים וסמלים חדשים. הדלתות, מכסה המנוע ותא המטען נפתחים.', en: 'A big off-roader with a new front, new lamps and new badges. The doors, bonnet and boot all open.' },
          images: ['img/models/karin-front.webp', 'img/models/karin-side.webp', 'img/models/karin-rear.webp', 'img/models/karin-open-front.webp', 'img/models/karin-arch.webp', 'img/models/karin-open-rear.webp'] }
      ] }
  ]
};
