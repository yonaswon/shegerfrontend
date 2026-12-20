/**
 * Editable landing page content. Menu names, descriptions, photos and prices
 * come from the ERP; this file holds only the restaurant story and visit details.
 * Leave a detail empty ("") and its row stays hidden instead of showing invented data.
 */
export const restaurant = {
  name: "Sheger Gebeta",
  shortName: "Sheger",
  eyebrow: "Ethiopian kitchen · Addis Ababa",
  heroLine: "Food made for sharing, rooted in Sheger.",
  heroText:
    "Slow-spiced stews, tibs from the fire and injera made for tearing together. Pull up a chair — there is always room at our table.",
  menuCta: "Explore the menu",
  storyCta: "Our story",
  storyTitle: "A table is only as good as the people around it.",
  storyIntro:
    "Gebeta means the shared table where stories slow down and second helpings happen. We cook the food of Sheger with patience, generous spice and ingredients chosen for the day.",
  values: [
    {
      number: "01",
      title: "Built to share",
      text: "Dishes arrive as a spread, not a solo performance. Reach across, tear injera and let everyone find their favourite bite.",
    },
    {
      number: "02",
      title: "Spice with patience",
      text: "Berbere, mitmita and awaze are layered slowly so warmth arrives with aroma instead of rushing past the food.",
    },
    {
      number: "03",
      title: "Of Sheger",
      text: "A kitchen shaped by the markets and seasons of the highlands — familiar flavours, cooked with care and served without ceremony.",
    },
  ],
  visitTitle: "Come hungry. Leave like family.",
  visitText:
    "Find us for lunch, a long dinner or a coffee that turns into another hour at the table.",
  // Add real details whenever they are ready. Empty values are intentionally hidden.
  address: "",
  phone: "",
  hours: [] as { days: string; time: string }[],
  instagram: "",
  mapsUrl: "",
  // Optional photographic hero (put the file in public/ and write its path here).
  heroImage: "",
  placeholderNote: "Address, opening hours and reservations will be shared here soon.",
};
