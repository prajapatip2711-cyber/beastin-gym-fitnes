export const site = {
  name: 'BeastIn Gym & Fitness', phone: '074330 00674', whatsapp: '917433000674',
  instagram: 'https://instagram.com/beastin_gym_fitness', facebook: 'https://facebook.com',
  maps: 'https://maps.google.com/?q=BeastIn+Gym+Fitness+Surat',
  address: ['4th Floor, Raj Victoria, 407', 'Near Samarth Circle, Pal, Adajan', 'Surat, Gujarat 394510'],
  hours: 'Open from 4 PM onwards',
  programs: ['Strength Training', 'Body Building', 'Weight Loss', 'CrossFit', 'HIIT', 'Functional Training'],
  reviews: [
    { quote: 'Very welcoming atmosphere. Harshal Sir guides everyone properly and keeps members motivated.', name: 'Divya Shah' },
    { quote: 'State-of-the-art equipment and a fantastic atmosphere. Best place to cru Top-notch trainers.', name: 'Rajesh Devre' },
    { quote: 'Clean gym, friendly environment and perfect for beginners.', name: 'Bhumi Patel' }
  ]
};
export const wa = (message: string) => `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(`Hello BeastIn Gym & Fitness,\n${message}`)}`;
