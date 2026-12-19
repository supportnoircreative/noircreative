/* Design portfolio shown on /work. Images live in public/portfolio/<category>/
   as <slug>.webp (full size, for the viewer) and <slug>-sm.webp (720px wide,
   for the grid). `w`/`h` are the full image's pixel size, so the grid can
   reserve the right space before each image loads. `url` (websites only)
   links to the live site. */

export const portfolioCategories = [
  { id: "websites", label: "Websites" },
  { id: "logos", label: "Logos" },
  { id: "book-covers", label: "Book covers" },
  { id: "character-art", label: "Character art" },
  { id: "music-covers", label: "Music covers" },
];

const item = (category, slug, title, w, h, url) => ({
  id: `${category}/${slug}`,
  category,
  title,
  w,
  h,
  src: `/portfolio/${category}/${slug}.webp`,
  thumb: `/portfolio/${category}/${slug}-sm.webp`,
  url,
});

export const portfolio = [
  item("websites", "juan-and-only-detailing", "Juan and Only Detailing website", 1440, 900, "https://www.juanandonlydetailing.com/"),
  item("websites", "bacotes-mobile-detailing", "Bacote's Mobile Detailing website", 1440, 900, "https://www.bacotesmobiledetailing.com/"),
  item("websites", "avnub", "Avnu B website", 1440, 900, "https://avnub.com/"),
  item("websites", "d-shine-details", "DShine Details website", 1440, 900, "https://www.dshinedetails.com/"),
  item("websites", "terralogistical", "Terra Logistical website", 1440, 900, "https://www.terralogisticalcompany.com/"),
  item("websites", "elite-tax-pros", "Elite Tax Solutions website", 1440, 900, "https://www.elitetaxprosllc.com/"),

  item("logos", "tori-coffee", "Tori Coffee logo", 1080, 1080),
  item("logos", "doomed-angels", "Doomed Angels badge logo", 640, 640),
  item("logos", "selva-pato", "Selva & Pato logo", 1280, 1600),
  item("logos", "korey-rose", "Korey Rose lettering logo", 500, 500),
  item("logos", "sneaker-beast", "Sneaker Beast graffiti logo", 736, 736),
  item("logos", "midnight-special", "Midnight Special lettering logo", 736, 396),

  item("book-covers", "the-faking-game", "The Faking Game book cover", 736, 507),
  item("book-covers", "wicked-thieves", "Wicked Thieves book cover", 735, 528),
  item("book-covers", "dreaming-of-you", "Dreaming of You book cover", 736, 483),
  item("book-covers", "mile-high", "Mile High book cover", 736, 520),
  item("book-covers", "this-day-changes-everything", "This Day Changes Everything book cover", 736, 525),
  item("book-covers", "icebreaker", "Icebreaker book cover", 736, 521),
  item("book-covers", "lost", "Lost book cover", 1600, 1152),

  item("character-art", "masked-agent", "Masked agent character illustration", 1142, 1600),
  item("character-art", "guitar-duo", "Guitar duo character illustration", 1080, 1398),
  item("character-art", "horror-portrait", "Horror character portrait", 1400, 1400),
  item("character-art", "silver-haired-rogue", "Silver-haired rogue character illustration", 1258, 1600),
  item("character-art", "neon-duo", "Neon duo character illustration", 1163, 1600),
  item("character-art", "rockville-01", "Rockville children's book illustration", 1465, 1600),
  item("character-art", "rockville-02", "Rockville children's book illustration", 1432, 1599),
  item("character-art", "rockville-03", "Rockville children's book illustration", 1488, 1600),
  item("character-art", "rockville-04", "Rockville children's book illustration", 768, 815),

  item("music-covers", "lil-baby", "Lil Baby cover art", 736, 920),
  item("music-covers", "tyga", "Tyga cover art", 736, 736),
  item("music-covers", "this-year", "This Year single cover", 736, 736),
  item("music-covers", "joey-badass", "Joey Badass cover art", 474, 592),
];
