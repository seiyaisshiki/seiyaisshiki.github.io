export const profile: {
  name: string;
  position: string;
  affiliation: string;
  fields: string[];
  email?: string;
  cv?: string;
  hero: {
    path: string;
    alt: string;
    label: string;
    scientificName?: string;
    credit?: { author: string; source: string; license: string; licenseUrl: string };
  };
} = {
  name: 'Seiya Isshiki',
  position: 'Master’s student',
  affiliation: 'Chiba University, Japan',
  hero: {
    path: 'media/japanese-tit.jpg',
    alt: 'A Japanese tit perched on a branch',
    label: 'Japanese tit',
    scientificName: 'Parus minor',
    credit: {
      author: 'Alpsdake',
      source: 'https://commons.wikimedia.org/wiki/File:Parus_minor_(male).JPG',
      license: 'CC BY-SA 3.0',
      licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
    },
  },
  fields: [
    'Behavioral Ecology',
    'Bioacoustics',
    'Animal Communication',
    'Evolutionary Ecology',
    'Comparative Biology',
  ],
};
