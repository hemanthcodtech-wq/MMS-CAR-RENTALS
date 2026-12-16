const g1Modules = import.meta.glob('../g1/*.{jpeg,jpg,png,webp}', {
  eager: true,
  import: 'default',
});
const g2Modules = import.meta.glob('../g2/*.{jpeg,jpg,png,webp}', {
  eager: true,
  import: 'default',
});

export const galleryCategories = [
  'All',
  'Vehicles',
  'Travel Destinations',
  'Family Trips',
  'Pilgrimage Tours',
  'Corporate Travel',
];

const g1Items = Object.entries(g1Modules).map(([, url], idx) => ({
  id: `g1-${idx + 1}`,
  category: 'Vehicles',
  title: `AM CAR TRAVELS — Fleet & Service ${idx + 1}`,
  caption: 'AM CAR TRAVELS Gallery',
  image: url,
}));

const g2Items = Object.entries(g2Modules).map(([, url], idx) => ({
  id: `g2-${idx + 1}`,
  category: 'Travel Destinations',
  title: `AM CAR TRAVELS — Journey ${idx + 1}`,
  caption: 'AM CAR TRAVELS Gallery',
  image: url,
}));

export const galleryItems = [...g1Items, ...g2Items];
