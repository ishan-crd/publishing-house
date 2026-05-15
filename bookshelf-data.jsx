/* eslint-disable */
/* ============ Bookshelf data — many categories, more books ============ */

const SHELF_CATS = [
  { id: "new",        name: "New Releases",         color: "var(--coral)",      icon: "★", count: 24 },
  { id: "early",      name: "Early Learning",       color: "var(--sun)",        icon: "✏︎", count: 92,
    sub: ["Pre-Nursery", "Nursery", "Phonics", "ABC & Numbers", "Pattern Writing", "Flash Cards"] },
  { id: "activity",   name: "Interactive & Activity",color: "var(--leaf)",      icon: "✿", count: 76,
    sub: ["Sticker Books", "Cut & Paste", "Mazes", "Dot-to-Dot", "Wipe-Clean", "Drawing Books"] },
  { id: "colouring",  name: "Colouring Books",      color: "var(--coral-deep)", icon: "🎨", count: 58,
    sub: ["First Colouring", "Mandalas for Kids", "Adventure Colouring", "Vehicles", "Animals"] },
  { id: "colouring-adult", name: "Colouring (Adults)", color: "var(--grape)",   icon: "✦", count: 18 },
  { id: "story",      name: "Story Books",          color: "var(--sky)",        icon: "♥", count: 144,
    sub: ["Bedtime Stories", "Adventure", "Mystery", "Funny", "Folktales", "Fables"] },
  { id: "board",      name: "Board Books",          color: "var(--sun-deep)",   icon: "▢", count: 36,
    sub: ["First Words", "Animals", "Touch & Feel", "Bath Books"] },
  { id: "licensed",   name: "Licensed Books",       color: "var(--grape-deep)", icon: "✪", count: 42,
    sub: ["Movie Adaptations", "TV Tie-ins", "Comic Heroes"] },
  { id: "picture",    name: "Picture Books",        color: "var(--coral)",      icon: "▦", count: 88 },
  { id: "encyclopedia",name:"Encyclopedias & Reference", color: "var(--sky-deep)", icon: "?", count: 34,
    sub: ["Animals", "Space", "Body", "World Atlas", "How Things Work"] },
  { id: "combo",      name: "Combo Gift Packs",     color: "var(--coral-deep)", icon: "🎁", count: 22 },
  { id: "jigsaw",     name: "Jigsaw Puzzles",       color: "var(--leaf)",       icon: "▭", count: 16 },
  { id: "school",     name: "School Textbooks",     color: "var(--sky)",        icon: "✎", count: 64 },
  { id: "religious",  name: "Religious Books",      color: "var(--sun-deep)",   icon: "✶", count: 28,
    sub: ["Hindu Mythology", "Bible Tales", "Ramayana", "Mahabharata", "Buddha Stories"] },
  { id: "hindi",      name: "Hindi Books",          color: "var(--coral)",      icon: "ह", count: 52 },
  { id: "stem",       name: "STEM & Discovery",     color: "var(--leaf)",       icon: "⚙",  count: 46 },
  { id: "comics",     name: "Comics & Graphic",     color: "var(--grape)",      icon: "✦", count: 38 },
  { id: "fairy",      name: "Fairy Tales",          color: "var(--coral-deep)", icon: "♔",  count: 44 },
  { id: "biography",  name: "Biographies for Kids", color: "var(--sky-deep)",   icon: "ⓘ", count: 26 },
  { id: "puzzles",    name: "Brain Teasers",        color: "var(--sun)",        icon: "?", count: 32 },
  { id: "ebook",      name: "E-Books",              color: "var(--ink)",        icon: "▭", count: 80 },
];

// Top mega bar (selection, like Dreamland)
const TOP_BAR = [
  { id: "all",        label: "All Categories" },
  { id: "early",      label: "Early Learning" },
  { id: "activity",   label: "Interactive & Activity" },
  { id: "colouring",  label: "Colouring Books" },
  { id: "story",      label: "Story Books" },
  { id: "board",      label: "Board Books" },
  { id: "licensed",   label: "Licensed Books" },
  { id: "bestseller", label: "Best Sellers" },
  { id: "combo",      label: "Combo Gift Packs" },
  { id: "ebook",      label: "E-Books" },
];

const SHELF_AGES = [
  { id: "0-3",  label: "0–3 yrs" },
  { id: "4-6",  label: "4–6 yrs" },
  { id: "7-9",  label: "7–9 yrs" },
  { id: "10-12",label: "10–12 yrs" },
  { id: "13+",  label: "13 yrs +" },
];

const SHELF_FORMATS = [
  { id: "paperback", label: "Paperback" },
  { id: "hardcover", label: "Hardcover" },
  { id: "board",     label: "Board Book" },
  { id: "ebook",     label: "E-Book" },
  { id: "boxset",    label: "Box Set" },
  { id: "puzzle",    label: "Jigsaw" },
];

const SHELF_SERIES = [
  "Tara Investigates", "Robo Engineers", "Pip's Tales", "Tiny Tots",
  "Spice Squad", "Phonics Friends", "Hundred Whys", "Goblin Town",
  "Detective Doodle", "First Words", "Maker's Club", "Math is Magic",
  "Sleepy Stories", "Pre-Nursery Stars", "Goodwill Classics",
];

const SHELF_LANGS = [
  "English", "Hindi", "Bilingual (English/Hindi)", "Marathi", "Tamil", "Bengali",
];

const cv = (bg, accent) => ({ bg, accent });

const palettes = [
  cv("var(--coral)", "var(--sun)"),
  cv("var(--sky)", "var(--paper)"),
  cv("var(--leaf)", "var(--sun)"),
  cv("var(--grape)", "var(--sun)"),
  cv("var(--sun)", "var(--coral)"),
  cv("var(--coral-deep)", "var(--sun)"),
  cv("var(--sky-deep)", "var(--sun)"),
  cv("var(--sun-deep)", "var(--paper)"),
  cv("var(--grape-deep)", "var(--sun)"),
  cv("var(--leaf)", "var(--coral)"),
];

// Generate a richer book set (60+) by combining seeds
const SEEDS = [
  { t: "The Curious Case of the Pickle Thief", a: "Mira Banerjee",        c: "story",     g: "7-9", f: "paperback", s: "Tara Investigates",    ribbon: "New" },
  { t: "Moon, May I?",                          a: "Arvind Kapoor",       c: "picture",   g: "4-6", f: "hardcover", s: "Goodwill Classics" },
  { t: "Robo & the Recycle Robots",             a: "Jamie Otieno",        c: "stem",      g: "7-9", f: "paperback", s: "Robo Engineers",       ribbon: "Bestseller" },
  { t: "Princess Pip and the Polka-Dot Dragon", a: "Lila Anand",          c: "fairy",     g: "4-6", f: "hardcover", s: "Pip's Tales" },
  { t: "Wiggle Worms!",                         a: "Tim O'Reilly",        c: "board",     g: "0-3", f: "board",     s: "Tiny Tots",            ribbon: "New" },
  { t: "Captain Cumin: Spice Squad Assemble!",  a: "Ravi Iyer",           c: "comics",    g: "7-9", f: "paperback", s: "Spice Squad",          ribbon: "Hot" },
  { t: "How Big is the Sky?",                   a: "Nora Jensen",         c: "picture",   g: "4-6", f: "hardcover", s: "Goodwill Classics" },
  { t: "Snip, Stick, Sparkle!",                 a: "Goodwill Studios",    c: "activity",  g: "4-6", f: "paperback", s: "Maker's Club" },
  { t: "Letters from Lighthouse Lane",          a: "Sam Brody",           c: "story",     g: "10-12",f: "hardcover", s: "Goodwill Classics" },
  { t: "Phonics Friends: A is for Avocado",     a: "Goodwill Edu",        c: "early",     g: "4-6", f: "paperback", s: "Phonics Friends" },
  { t: "Ocean of One Hundred Whys",             a: "Priya Desai",         c: "encyclopedia",g:"10-12",f: "hardcover", s: "Hundred Whys" },
  { t: "The Goblin Who Lost His Grumble",       a: "Ananya Rao",          c: "fairy",     g: "4-6", f: "hardcover", s: "Goblin Town" },
  { t: "Detective Doodle and the Missing Crayon", a: "Kabir Mehra",       c: "comics",    g: "4-6", f: "paperback", s: "Detective Doodle" },
  { t: "First Words: Around My House",          a: "Goodwill Edu",        c: "board",     g: "0-3", f: "board",     s: "First Words" },
  { t: "Granny's Magical Tiffin Box",           a: "Reema Shah",          c: "picture",   g: "4-6", f: "hardcover", s: "Goodwill Classics",    ribbon: "New" },
  { t: "Math is Magic: Addition Adventures",    a: "Goodwill Edu",        c: "activity",  g: "7-9", f: "paperback", s: "Math is Magic" },
  { t: "ABC Capital Letters Writing",           a: "Goodwill Edu",        c: "early",     g: "4-6", f: "paperback", s: "Pre-Nursery Stars" },
  { t: "My Jumbo Book of Nursery Rhymes",       a: "Goodwill Studios",    c: "early",     g: "0-3", f: "hardcover", s: "Pre-Nursery Stars",    ribbon: "Bestseller" },
  { t: "Cursive Writing: Small Letters",        a: "Goodwill Edu",        c: "early",     g: "4-6", f: "paperback", s: "Pre-Nursery Stars" },
  { t: "Pattern Writing Book — Squiggles",      a: "Goodwill Edu",        c: "early",     g: "4-6", f: "paperback", s: "Pre-Nursery Stars" },
  { t: "My Big Book of Animals",                a: "Naveen Pillai",       c: "encyclopedia",g:"7-9", f: "hardcover", s: "Hundred Whys" },
  { t: "Sleeping Beauty — Classic Tale",        a: "Goodwill Studios",    c: "fairy",     g: "4-6", f: "hardcover", s: "Goodwill Classics" },
  { t: "Cinderella — Classic Tale",             a: "Goodwill Studios",    c: "fairy",     g: "4-6", f: "hardcover", s: "Goodwill Classics" },
  { t: "Peter Pan — Classic Tale",              a: "Goodwill Studios",    c: "fairy",     g: "4-6", f: "paperback", s: "Goodwill Classics" },
  { t: "Alice in Wonderland — Classic Tale",    a: "Goodwill Studios",    c: "fairy",     g: "7-9", f: "hardcover", s: "Goodwill Classics" },
  { t: "First Colouring: Vehicles",             a: "Goodwill Studios",    c: "colouring", g: "0-3", f: "paperback", s: "Pre-Nursery Stars" },
  { t: "First Colouring: Animals",              a: "Goodwill Studios",    c: "colouring", g: "0-3", f: "paperback", s: "Pre-Nursery Stars" },
  { t: "Colouring Adventures: Outer Space",     a: "Goodwill Studios",    c: "colouring", g: "4-6", f: "paperback", s: "Maker's Club" },
  { t: "Mandala Magic for Kids",                a: "Goodwill Studios",    c: "colouring", g: "7-9", f: "paperback", s: "Maker's Club" },
  { t: "Wipe-Clean Mazes",                      a: "Goodwill Edu",        c: "activity",  g: "4-6", f: "paperback", s: "Maker's Club" },
  { t: "Sticker Fun: Farm Friends",             a: "Goodwill Studios",    c: "activity",  g: "0-3", f: "paperback", s: "Tiny Tots" },
  { t: "Touch & Feel: Baby Animals",            a: "Goodwill Edu",        c: "board",     g: "0-3", f: "board",     s: "Tiny Tots",            ribbon: "Hot" },
  { t: "Bath Time Splash Book",                 a: "Goodwill Edu",        c: "board",     g: "0-3", f: "board",     s: "Tiny Tots" },
  { t: "Excuse me, Ms. Elephant!",              a: "Lila Anand",          c: "picture",   g: "0-3", f: "board",     s: "Good Manners",         ribbon: "New" },
  { t: "Thank You Parade",                      a: "Lila Anand",          c: "picture",   g: "0-3", f: "board",     s: "Good Manners",         ribbon: "New" },
  { t: "Sorry, Mr. Fox!",                       a: "Lila Anand",          c: "picture",   g: "0-3", f: "board",     s: "Good Manners",         ribbon: "New" },
  { t: "Please, Mr. Penguin!",                  a: "Lila Anand",          c: "picture",   g: "0-3", f: "board",     s: "Good Manners",         ribbon: "New" },
  { t: "Tales from Ramayana",                   a: "Goodwill Studios",    c: "religious", g: "7-9", f: "hardcover", s: "Goodwill Classics" },
  { t: "Krishna's Mischief",                    a: "Asha Iyer",           c: "religious", g: "4-6", f: "hardcover", s: "Goodwill Classics" },
  { t: "Stories of Buddha",                     a: "Goodwill Studios",    c: "religious", g: "7-9", f: "paperback", s: "Goodwill Classics" },
  { t: "मेरी प्यारी क ख ग पुस्तक",                      a: "Goodwill Edu",        c: "hindi",     g: "0-3", f: "board",     s: "Pre-Nursery Stars" },
  { t: "हिंदी की पहली कहानियाँ",                   a: "Reema Shah",          c: "hindi",     g: "4-6", f: "paperback", s: "Goodwill Classics" },
  { t: "तेनालीराम की कहानियाँ",                    a: "Goodwill Studios",    c: "hindi",     g: "7-9", f: "paperback", s: "Goodwill Classics" },
  { t: "World Atlas for Kids",                  a: "Priya Desai",         c: "encyclopedia",g:"7-9", f: "hardcover", s: "Hundred Whys" },
  { t: "How Things Work",                       a: "Naveen Pillai",       c: "encyclopedia",g:"10-12",f: "hardcover", s: "Hundred Whys" },
  { t: "The Tiny Inventor's Notebook",          a: "Jamie Otieno",        c: "stem",      g: "10-12",f: "paperback", s: "Robo Engineers" },
  { t: "Brain Teaser Bonanza",                  a: "Goodwill Edu",        c: "puzzles",   g: "7-9", f: "paperback", s: "Maker's Club" },
  { t: "Connect-the-Dots Galaxy",               a: "Goodwill Studios",    c: "activity",  g: "4-6", f: "paperback", s: "Maker's Club" },
  { t: "Drawing Made Easy",                     a: "Goodwill Studios",    c: "activity",  g: "7-9", f: "paperback", s: "Maker's Club" },
  { t: "100 Greatest Indian Heroes",            a: "Reema Shah",          c: "biography", g: "10-12",f: "hardcover", s: "Goodwill Classics" },
  { t: "Mahatma Gandhi for Kids",               a: "Goodwill Studios",    c: "biography", g: "7-9", f: "paperback", s: "Goodwill Classics" },
  { t: "Marie Curie: Tiny Genius",              a: "Nora Jensen",         c: "biography", g: "7-9", f: "paperback", s: "Goodwill Classics" },
  { t: "Spice Squad: Curry Crisis",             a: "Ravi Iyer",           c: "comics",    g: "7-9", f: "paperback", s: "Spice Squad" },
  { t: "Spice Squad: Chutney Chaos",            a: "Ravi Iyer",           c: "comics",    g: "7-9", f: "paperback", s: "Spice Squad" },
  { t: "Detective Doodle: The Eraser Heist",    a: "Kabir Mehra",         c: "comics",    g: "4-6", f: "paperback", s: "Detective Doodle" },
  { t: "Combo: Goodnight Box",                  a: "Goodwill Studios",    c: "combo",     g: "0-3", f: "boxset",    s: "Tiny Tots",            ribbon: "Bestseller" },
  { t: "Combo: Adventure Pack",                 a: "Goodwill Studios",    c: "combo",     g: "7-9", f: "boxset",    s: "Goodwill Classics" },
  { t: "Jigsaw: Solar System (60 pcs)",         a: "Goodwill Studios",    c: "jigsaw",    g: "4-6", f: "puzzle",    s: "Maker's Club" },
  { t: "Jigsaw: Map of India (100 pcs)",        a: "Goodwill Studios",    c: "jigsaw",    g: "7-9", f: "puzzle",    s: "Maker's Club" },
  { t: "Class 2 Maths Workbook",                a: "Goodwill Edu",        c: "school",    g: "7-9", f: "paperback", s: "School Series" },
  { t: "Class 4 English Reader",                a: "Goodwill Edu",        c: "school",    g: "7-9", f: "paperback", s: "School Series" },
  { t: "E-Book: Bedtime Stories Vol. 3",        a: "Goodwill Studios",    c: "ebook",     g: "4-6", f: "ebook",     s: "Sleepy Stories" },
  { t: "E-Book: Hundred Whys – Body",           a: "Priya Desai",         c: "ebook",     g: "7-9", f: "ebook",     s: "Hundred Whys" },
  { t: "Sleepy Stories: The Tiny Tugboat",      a: "Sam Brody",           c: "story",     g: "4-6", f: "hardcover", s: "Sleepy Stories" },
  { t: "Sleepy Stories: A Bear's Big Yawn",     a: "Sam Brody",           c: "story",     g: "0-3", f: "board",     s: "Sleepy Stories" },
  { t: "Pre-Nursery Maths",                     a: "Goodwill Edu",        c: "early",     g: "0-3", f: "paperback", s: "Pre-Nursery Stars",    ribbon: "Bestseller" },
  { t: "Pre-Nursery Pattern Writing",           a: "Goodwill Edu",        c: "early",     g: "0-3", f: "paperback", s: "Pre-Nursery Stars" },
  { t: "Very First Sentences Book",             a: "Goodwill Edu",        c: "early",     g: "4-6", f: "paperback", s: "Phonics Friends" },
  { t: "ABC Small Letters Writing",             a: "Goodwill Edu",        c: "early",     g: "4-6", f: "paperback", s: "Pre-Nursery Stars" },
  { t: "Number Writing Book 1–50",              a: "Goodwill Edu",        c: "early",     g: "4-6", f: "paperback", s: "Pre-Nursery Stars" },
];

const blurbDefaults = [
  "A beautifully illustrated story for curious little readers. Perfect for cuddly bedtime sessions and giggle-loud storytime.",
  "Packed with bright illustrations, easy-to-follow lessons and gentle humour. Designed by educators, loved by kids.",
  "A treasured pick from the Goodwill bookshelf — printed on FSC-certified paper with kid-safe inks.",
  "Bursting with characters that leap off the page, this book turns reading time into the very best part of the day.",
  "From the team that brought you a hundred bedtime stories — another sure-to-be-favourite addition to any bookshelf.",
];

const SHELF_BOOKS = SEEDS.map((s, i) => ({
  id: i + 1,
  title: s.t,
  author: s.a,
  cat: s.c,
  age: s.g,
  format: s.f,
  series: s.s,
  ribbon: s.ribbon || null,
  cover: palettes[i % palettes.length],
  pages: 24 + ((i * 7) % 200),
  lang: i % 7 === 0 ? "English / Hindi" : (i % 11 === 0 ? "Hindi" : "English"),
  isbn: `978-93-87422-${String(10 + i).padStart(2,"0")}-${(i % 9) + 1}`,
  blurb: blurbDefaults[i % blurbDefaults.length],
}));

window.SHELF_DATA = {
  CATS: SHELF_CATS, TOP_BAR, AGES: SHELF_AGES, FORMATS: SHELF_FORMATS,
  SERIES: SHELF_SERIES, LANGS: SHELF_LANGS, BOOKS: SHELF_BOOKS,
};
