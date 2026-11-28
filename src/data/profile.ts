export const profile: {
  name: string;
  position: string;
  affiliation: string;
  fields: string[];
  email?: string;
  cv?: string;
  portrait: { path: string; alt: string };
  birdPhoto: { path: string; alt: string };
} = {
  name: 'Seiya Isshiki',
  position: 'Master’s student',
  affiliation: 'Chiba University, Japan',
  email: 'isshikibird@gmail.com',
  portrait: {
    path: 'media/seiya-isshiki.jpg',
    alt: 'Seiya Isshiki standing by a railing in a rocky landscape',
  },
  birdPhoto: {
    path: 'media/duck.jpg',
    alt: 'A duck standing on a wooden post beside the water',
  },
  fields: [
    'Behavioral Ecology',
    'Bioacoustics',
    'Animal Communication',
    'Evolutionary Ecology',
    'Comparative Biology',
  ],
};
