// Весь текст і дані сторінки. Перевір і заміни на тексти з макета в Figma.

export const site = {
  title: 'Bose | Headphones, speakers and soundbars',
  description: 'Bose headphones, earbuds, speakers and soundbars. Buy direct from Bose.',
};

export const contacts = {
  phone: '+1 800 000 0000',
  phoneHref: 'tel:+18000000000',
  email: 'hello@bose.example',
  address: '100 The Mountain Road, Framingham, MA',
};

export const nav = [
  { title: 'Recommended', href: '#recommended' },
  { title: 'Categories', href: '#categories' },
  { title: 'Why buy direct', href: '#why' },
  { title: 'Contacts', href: '#contacts' },
];

export const recommended = [
  {
    name: 'QuietComfort Headphones',
    text: 'World-class noise cancellation and all-day comfort.',
    price: '$349',
    image: { name: 'product-1', alt: 'QuietComfort Headphones in black' },
  },
  {
    name: 'QuietComfort Earbuds',
    text: 'Small size, big sound and quiet that adapts to you.',
    price: '$299',
    image: { name: 'product-2', alt: 'QuietComfort Earbuds in a charging case' },
  },
  {
    name: 'SoundLink Flex',
    text: 'Portable speaker that goes where you go.',
    price: '$149',
    image: { name: 'product-3', alt: 'SoundLink Flex portable speaker' },
  },
];

// size: wide / narrow, на десктопі ширини чергуються 8+4 / 4+8
export const categories = [
  { title: 'Headphones', size: 'wide', image: { name: 'category-1', alt: 'Headphones' } },
  { title: 'Earbuds', size: 'narrow', image: { name: 'category-2', alt: 'Earbuds' } },
  { title: 'Speakers', size: 'narrow', image: { name: 'category-3', alt: 'Speakers' } },
  { title: 'Soundbars', size: 'wide', image: { name: 'category-4', alt: 'Soundbars' } },
];

export const benefits = [
  { title: 'Free shipping', text: 'On every order, delivered to your door.' },
  { title: '30-day returns', text: 'Try it at home and send it back if it is not for you.' },
  { title: 'Full warranty', text: 'Official Bose warranty on all products.' },
  { title: 'Expert support', text: 'Talk to the people who build the products.' },
];

export const footerLinks = [
  { title: 'Privacy', href: '#' },
  { title: 'Terms', href: '#' },
];
