import type { Region } from '../types/region'

// markerX and markerY are percentages of the map picture (0 to 100).

export const regions: Region[] = [
  {
    id: 'north-malabar',
    name: 'Kasaragod–Kannur',
    tagline: 'Land of Theyyam',
    description:
      'The far north of Kerala is home to Theyyam, a powerful ritual art with colourful costumes and fire. Hilltop forts and long beaches line the coast, and Kannur is famous for its handloom weaving.',
    districts: ['Kasaragod', 'Kannur'],
    highlights: ['Theyyam performances', 'Bekal Fort', 'Kannur handlooms'],
    markerX: 45,
    markerY: 11.25,
    colorClass: 'bg-clay-500',
    unlockHint: 'Your adventure starts here.',
  },
  {
    id: 'wayanad',
    name: 'Wayanad Hills',
    tagline: 'Mist, spice and caves',
    description:
      'Wayanad is a green plateau in the Western Ghats with misty hills, spice and coffee plantations, and ancient rock carvings at Edakkal Caves.',
    districts: ['Wayanad'],
    highlights: ['Edakkal Caves', 'Banasura Sagar Dam', 'Spice plantations'],
    markerX: 58.75,
    markerY: 25,
    colorClass: 'bg-palm-700',
    unlockHint: 'Finish the Kasaragod–Kannur missions to unlock.',
  },
  {
    id: 'malabar-coast',
    name: 'Malabar Coast',
    tagline: 'Spices, ships and stories',
    description:
      'Kozhikode was a great spice trading port, and Vasco da Gama landed near here in 1498. Beypore is known for building wooden ships, and the Malabar coast is famous for its food.',
    districts: ['Kozhikode', 'Malappuram'],
    highlights: ['Kozhikode beach', 'Beypore boat building', 'Malabar cuisine'],
    markerX: 38.75,
    markerY: 37.5,
    colorClass: 'bg-backwater-500',
    unlockHint: 'Finish the Wayanad Hills missions to unlock.',
  },
  {
    id: 'palakkad',
    name: 'Palakkad Gap',
    tagline: 'Rice fields and a mountain pass',
    description:
      'The Palakkad Gap is a wide opening in the Western Ghats. Beyond it stretch golden rice fields, and nearby lies Silent Valley, a precious rainforest.',
    districts: ['Palakkad'],
    highlights: ['Palakkad Fort', 'Silent Valley', 'Malampuzha Dam'],
    markerX: 61.25,
    markerY: 46.25,
    colorClass: 'bg-kasavu-500',
    unlockHint: 'Finish the Malabar Coast missions to unlock.',
  },
  {
    id: 'central-kerala',
    name: 'Central Kerala',
    tagline: 'Festivals, forts and fishing nets',
    description:
      'Thrissur hosts the grand Pooram festival with decorated elephants. Kochi is a busy port with Chinese fishing nets, and Athirappilly Falls thunders nearby.',
    districts: ['Thrissur', 'Ernakulam'],
    highlights: ['Thrissur Pooram', 'Fort Kochi', 'Athirappilly Falls'],
    markerX: 48.75,
    markerY: 57.5,
    colorClass: 'bg-clay-700',
    unlockHint: 'Finish the Palakkad Gap missions to unlock.',
  },
  {
    id: 'hills-backwaters',
    name: 'Hills and Backwaters',
    tagline: 'Tea hills and houseboats',
    description:
      'Idukki holds the tea gardens of Munnar high in the hills. Down by Vembanad Lake, Alappuzha has canals and houseboats, and Kottayam has bird sanctuaries.',
    districts: ['Idukki', 'Kottayam', 'Alappuzha'],
    highlights: ['Munnar tea gardens', 'Houseboat cruises', 'Nehru Trophy Boat Race'],
    markerX: 58.75,
    markerY: 70,
    colorClass: 'bg-backwater-700',
    unlockHint: 'Finish the Central Kerala missions to unlock.',
  },
  {
    id: 'south-kerala',
    name: 'Southern Kerala',
    tagline: 'Temples, cashews and the capital',
    description:
      'The south has Ashtamudi Lake and the cashew industry of Kollam, the hill shrine of Sabarimala in Pathanamthitta, and Thiruvananthapuram, the state capital, with Kovalam beach nearby.',
    districts: ['Pathanamthitta', 'Kollam', 'Thiruvananthapuram'],
    highlights: ['Ashtamudi Lake', 'Padmanabhaswamy Temple', 'Kovalam beach'],
    markerX: 71.25,
    markerY: 86.25,
    colorClass: 'bg-palm-500',
    unlockHint: 'Finish the Hills and Backwaters missions to unlock.',
  },
]
