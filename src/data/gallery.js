const modules = import.meta.glob('../../PIÑATAS/**/*.{jpg,jpeg,png,webp}', {
  eager: true,
  query: '?url',
  import: 'default',
});

const featuredOrder = [
  'DISNEY',
  'NUMEROS',
  'PAQUETES',
  'KPOP',
  'SUPER HEROES',
  'VIDEOJUEGOS',
  'ANIMALES',
  'PAW PATROL',
];

const categoryLabels = {
  DISNEY: 'Disney',
  NUMEROS: 'Numeros',
  PAQUETES: 'Paquetes',
  KPOP: 'K-Pop',
  'SUPER HEROES': 'Super heroes',
  VIDEOJUEGOS: 'Videojuegos',
  ANIMALES: 'Animales',
  BOTELLAS: 'Botellas',
  'CAZA FANTASMAS': 'Caza fantasmas',
  LABUBU: 'Labubu',
  LISTON: 'Liston',
  'PAW PATROL': 'Paw Patrol',
  'PLIM PLIM': 'Plim Plim',
  SNOPPY: 'Snoopy',
  VARIOS: 'Varios',
  "90'S": "90's",
  GENERAL: 'Piñatas destacadas',
};

function normalizePath(path) {
  return path.replaceAll('\\', '/');
}

function getCategory(path) {
  const parts = normalizePath(path).split('/');
  const index = parts.findIndex((part) => part.toUpperCase() === 'PIÑATAS');
  const maybeCategory = parts[index + 1];
  const fileName = parts.at(-1);

  if (!maybeCategory || maybeCategory === fileName) {
    return 'GENERAL';
  }

  return maybeCategory.toUpperCase();
}

function getFileName(path) {
  return normalizePath(path).split('/').at(-1) ?? 'piñata';
}

function makeTitle(category, fileName, index) {
  const cleanCategory = categoryLabels[category] ?? category.toLowerCase();
  const number = String(index + 1).padStart(2, '0');
  return `${cleanCategory} ${number}`;
}

const items = Object.entries(modules).map(([path, src]) => {
  const category = getCategory(path);
  const fileName = getFileName(path);
  return {
    id: `${category}-${fileName}`,
    src,
    category,
    categoryLabel: categoryLabels[category] ?? category,
    fileName,
    type: 'image',
  };
});

export const categories = Object.values(
  items.reduce((acc, item) => {
    if (!acc[item.category]) {
      acc[item.category] = {
        id: item.category,
        label: item.categoryLabel,
        count: 0,
        imageCount: 0,
        videoCount: 0,
        cover: null,
        items: [],
      };
    }

    const category = acc[item.category];
    category.count += 1;
    category.imageCount += item.type === 'image' ? 1 : 0;
    category.videoCount += item.type === 'video' ? 1 : 0;
    category.items.push(item);

    if (!category.cover && item.type === 'image') {
      category.cover = item.src;
    }

    return acc;
  }, {}),
).sort((a, b) => {
  const aIndex = featuredOrder.indexOf(a.id);
  const bIndex = featuredOrder.indexOf(b.id);

  if (aIndex !== -1 || bIndex !== -1) {
    return (aIndex === -1 ? 999 : aIndex) - (bIndex === -1 ? 999 : bIndex);
  }

  return a.label.localeCompare(b.label);
});

export const galleryItems = categories.flatMap((category) =>
  category.items.map((item, index) => ({
    ...item,
    title: makeTitle(item.category, item.fileName, index),
  })),
);

export const heroImages = galleryItems
  .filter((item) => item.type === 'image')
  .slice(0, 8);
