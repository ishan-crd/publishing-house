/* eslint-disable */
// Goodwill Publishing House — fictional book catalog data

const CATEGORIES = [
  { id: "picture",   name: "Picture Books",    color: "var(--coral)",     count: 86 },
  { id: "early",     name: "Early Readers",    color: "var(--sun)",       count: 64 },
  { id: "chapter",   name: "Chapter Books",    color: "var(--sky)",       count: 112 },
  { id: "comics",    name: "Comics & Graphic", color: "var(--grape)",     count: 48 },
  { id: "activity",  name: "Activity & Craft", color: "var(--leaf)",      count: 72 },
  { id: "stem",      name: "STEM & Discovery", color: "var(--coral-deep)",count: 54 },
  { id: "fairy",     name: "Fairy Tales",      color: "var(--grape-deep)",count: 39 },
  { id: "board",     name: "Board Books",      color: "var(--sun-deep)",  count: 28 },
];

const AGES = [
  { id: "all",  label: "All ages" },
  { id: "0-3",  label: "0–3 yrs" },
  { id: "4-6",  label: "4–6 yrs" },
  { id: "7-9",  label: "7–9 yrs" },
  { id: "10-12",label: "10–12 yrs" },
];

// helper to make a cover style
const cover = (bg, accent) => ({ bg, accent });

const BOOKS = [
  { id: 1, title: "The Curious Case of the Pickle Thief", author: "Mira Banerjee",
    cat: "chapter", age: "7-9", pages: 142, lang: "English",
    ribbon: "New",
    cover: cover("var(--coral)", "var(--sun)"),
    blurb: "When a jar of mango pickle vanishes from Granny's pantry, eight-year-old Tara turns detective — armed with a magnifying glass, a notebook, and a very nosy parrot named Mr. Pip. A laugh-out-loud whodunit packed with twists.",
    isbn: "978-93-87421-04-1", series: "Tara Investigates · Book 1" },

  { id: 2, title: "Moon, May I?", author: "Arvind Kapoor",
    cat: "picture", age: "4-6", pages: 32, lang: "English / Hindi",
    cover: cover("var(--sky)", "var(--paper)"),
    blurb: "A bedtime conversation between a sleepy boy and the patient moon, who answers all his big questions about stars, dreams, and tomorrow.",
    isbn: "978-93-87421-09-6", series: "Standalone" },

  { id: 3, title: "Robo & the Recycle Robots", author: "Jamie Otieno",
    cat: "stem", age: "7-9", pages: 96, lang: "English",
    ribbon: "Bestseller",
    cover: cover("var(--leaf)", "var(--sun)"),
    blurb: "Robo lives in Junkyard Town where every gear has a story. Join him on a hands-on adventure that turns trash into treasure — with real DIY pages tucked inside!",
    isbn: "978-93-87421-12-6", series: "Robo Engineers · Book 2" },

  { id: 4, title: "Princess Pip and the Polka-Dot Dragon", author: "Lila Anand",
    cat: "fairy", age: "4-6", pages: 36, lang: "English",
    cover: cover("var(--grape)", "var(--sun)"),
    blurb: "A brave (and a little bit silly) princess befriends the loneliest dragon in the kingdom — who happens to be covered in polka dots.",
    isbn: "978-93-87421-21-8", series: "Pip's Tales · Book 3" },

  { id: 5, title: "Wiggle Worms!", author: "Tim O'Reilly",
    cat: "board", age: "0-3", pages: 18, lang: "English",
    cover: cover("var(--sun)", "var(--coral)"),
    blurb: "Touch, wiggle, and giggle through ten chunky pages full of squishy worms, fluttering bees, and big-foot frogs. Thick board pages, perfect for tiny hands.",
    isbn: "978-93-87421-31-7", series: "Tiny Tots" },

  { id: 6, title: "Captain Cumin: Spice Squad Assemble!", author: "Ravi Iyer",
    cat: "comics", age: "7-9", pages: 64, lang: "English",
    ribbon: "Hot",
    cover: cover("var(--coral-deep)", "var(--sun)"),
    blurb: "Tumeric the Time-Tiger. Garam the Grumpy. Cumin the Captain. India's spiciest superhero squad takes on the dreaded Bland Brigade.",
    isbn: "978-93-87421-42-3", series: "Spice Squad · Book 1" },

  { id: 7, title: "How Big is the Sky?", author: "Nora Jensen",
    cat: "picture", age: "4-6", pages: 32, lang: "English",
    cover: cover("var(--sky-deep)", "var(--sun)"),
    blurb: "A gentle, awe-filled picture book about wonder, scale, and looking up. Pairs beautifully with starry nights.",
    isbn: "978-93-87421-55-3", series: "Standalone" },

  { id: 8, title: "Snip, Stick, Sparkle!", author: "Goodwill Studios",
    cat: "activity", age: "4-6", pages: 80, lang: "English",
    cover: cover("var(--leaf)", "var(--coral)"),
    blurb: "80 pages of cut-outs, stickers, and step-by-step crafts you can finish on a rainy afternoon. Includes 4 pages of free stickers.",
    isbn: "978-93-87421-60-7", series: "Maker's Club" },

  { id: 9, title: "Letters from Lighthouse Lane", author: "Sam Brody",
    cat: "chapter", age: "10-12", pages: 224, lang: "English",
    cover: cover("var(--grape-deep)", "var(--sun)"),
    blurb: "Twelve letters. Two cousins. One mysterious lighthouse that shouldn't exist. A moody, beautiful mystery for older readers.",
    isbn: "978-93-87421-71-3", series: "Standalone" },

  { id: 10, title: "Phonics Friends: A is for Avocado", author: "Goodwill Edu",
    cat: "early", age: "4-6", pages: 48, lang: "English",
    cover: cover("var(--sun-deep)", "var(--paper)"),
    blurb: "An A-to-Z romp through silly fruits, giggling animals, and easy three-letter words. Built for first-time readers.",
    isbn: "978-93-87421-77-5", series: "Phonics Friends · Vol 1" },

  { id: 11, title: "Ocean of One Hundred Whys", author: "Priya Desai",
    cat: "stem", age: "10-12", pages: 168, lang: "English",
    cover: cover("var(--sky)", "var(--leaf)"),
    blurb: "Why do whales sing? Why is the sea salty? 100 ocean questions, 100 illustrated answers, and a fold-out map of the deep.",
    isbn: "978-93-87421-83-6", series: "Hundred Whys · Book 4" },

  { id: 12, title: "The Goblin Who Lost His Grumble", author: "Ananya Rao",
    cat: "fairy", age: "4-6", pages: 36, lang: "English",
    cover: cover("var(--leaf)", "var(--coral)"),
    blurb: "Gulliver Goblin can't seem to grumble anymore — and the Goblin Council is NOT happy. A heartwarming tale about feelings.",
    isbn: "978-93-87421-91-1", series: "Goblin Town · Book 2" },

  { id: 13, title: "Detective Doodle and the Case of the Missing Crayon", author: "Kabir Mehra",
    cat: "comics", age: "4-6", pages: 40, lang: "English",
    cover: cover("var(--coral)", "var(--sky)"),
    blurb: "Drawn ENTIRELY in crayon — except for the one crayon that went missing! Kids can fill in the missing colours as they read.",
    isbn: "978-93-87421-95-9", series: "Detective Doodle · Book 1" },

  { id: 14, title: "First Words: Around My House", author: "Goodwill Edu",
    cat: "board", age: "0-3", pages: 16, lang: "English / Hindi",
    cover: cover("var(--coral)", "var(--paper)"),
    blurb: "Bilingual first-words book with 80 photographs of everyday objects. Wipe-clean board cover.",
    isbn: "978-93-87421-99-7", series: "First Words" },

  { id: 15, title: "Granny's Magical Tiffin Box", author: "Reema Shah",
    cat: "picture", age: "4-6", pages: 32, lang: "English",
    ribbon: "New",
    cover: cover("var(--sun)", "var(--coral)"),
    blurb: "Every morning Granny packs Diya's tiffin — and every afternoon, something magical falls out of it. A delicious story about home.",
    isbn: "978-93-87422-04-7", series: "Standalone" },

  { id: 16, title: "Math is Magic: Addition Adventures", author: "Goodwill Edu",
    cat: "activity", age: "7-9", pages: 96, lang: "English",
    cover: cover("var(--grape)", "var(--sun)"),
    blurb: "Wizards, riddles and number-puzzles that make adding feel like casting spells. With a pull-out times-table poster.",
    isbn: "978-93-87422-11-5", series: "Math is Magic · Book 1" },
];

const FEATURED = [
  {
    id: 1,
    label: "★ This month's hero ★",
    title: "The Curious Case of the Pickle Thief",
    author: "by Mira Banerjee",
    desc: "When a jar of mango pickle vanishes from Granny's pantry, eight-year-old Tara turns detective — armed with a magnifying glass and a very nosy parrot. The funniest middle-grade whodunit of the year.",
    age: "7–9 yrs", pages: 142, format: "Paperback",
    cover: cover("var(--coral)", "var(--sun)"),
    bookId: 1,
  },
  {
    id: 2,
    label: "★ New release ★",
    title: "Captain Cumin: Spice Squad Assemble!",
    author: "by Ravi Iyer",
    desc: "India's spiciest superhero squad takes on the dreaded Bland Brigade. A full-colour graphic novel bursting with flavour, friendship, and food fights.",
    age: "7–9 yrs", pages: 64, format: "Graphic Novel",
    cover: cover("var(--coral-deep)", "var(--sun)"),
    bookId: 6,
  },
  {
    id: 3,
    label: "★ Award winner ★",
    title: "Letters from Lighthouse Lane",
    author: "by Sam Brody",
    desc: "Twelve letters. Two cousins. One mysterious lighthouse that shouldn't exist. Winner of the 2025 Sunshine Story Prize.",
    age: "10–12 yrs", pages: 224, format: "Hardcover",
    cover: cover("var(--grape-deep)", "var(--sun)"),
    bookId: 9,
  },
];

const VALUES = [
  { mark: "✏︎", color: "var(--coral)",  title: "Made by storytellers", desc: "Every book is hand-crafted by authors and illustrators who actually read to kids." },
  { mark: "✿",  color: "var(--leaf)",   title: "Eco-friendly paper",   desc: "Printed on FSC-certified paper with soy-based, kid-safe inks. Better for forests, better for fingers." },
  { mark: "♥",  color: "var(--sun)",    title: "Picked by parents",    desc: "Curated for ages 0–12 across 8 cosy categories. Tested in real story-time chaos." },
  { mark: "★",  color: "var(--sky)",    title: "Loved by 1M+ kids",    desc: "From Mumbai to Manchester, our books have travelled to over 4,200 classrooms worldwide." },
];

window.GW_DATA = { CATEGORIES, AGES, BOOKS, FEATURED, VALUES };
