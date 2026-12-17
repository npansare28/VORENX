import penIcon from '../assets/pen-icon.svg';
import monitorIcon from '../assets/monitor-icon.svg';
import chartIcon from '../assets/chart-icon.svg';
import bulbIcon from '../assets/bulb-icon.svg';
import penProcessIcon from '../assets/pen-process-icon.svg';
import rocketIcon from '../assets/rocket-icon.svg';

export const NAV_ITEMS = [
  { id: 'home', label: 'Home', to: '/' },
  { id: 'work', label: 'Work', to: '/work' },
  { id: 'services', label: 'Services', to: '/#services', sectionId: 'services' },
  { id: 'about', label: 'About', to: '/#about', sectionId: 'about' },
  { id: 'contact', label: 'Contact', to: '/contact' },
];

export const SERVICES = [
  {
    id: 'branding',
    title: 'Branding',
    lines: ['Make a lasting', 'first impression.'],
    icon: penIcon,
    iconAlt: 'Branding pen icon',
    serviceChoice: 'Branding',
  },
  {
    id: 'web-design',
    title: 'Web Design',
    lines: ['Modern websites,', 'meaningful experiences.'],
    icon: monitorIcon,
    iconAlt: 'Web Design monitor icon',
    serviceChoice: 'Web Design',
  },
  {
    id: 'graphic-design',
    title: 'Graphic Design',
    lines: ['Ideas turned', 'into visuals.'],
    icon: chartIcon,
    iconAlt: 'Graphic Design chart icon',
    serviceChoice: 'Graphic Design',
  },
];

export const PROCESS_STEPS = [
  {
    id: 'discover',
    title: 'Discover',
    description: 'Understand your vision',
    icon: bulbIcon,
    iconAlt: 'Discover lightbulb icon',
  },
  {
    id: 'design',
    title: 'Design',
    description: 'Bring ideas to life',
    icon: penProcessIcon,
    iconAlt: 'Design pen icon',
  },
  {
    id: 'deliver',
    title: 'Deliver',
    description: 'On time, with impact',
    icon: rocketIcon,
    iconAlt: 'Deliver rocket icon',
  },
];

export const PRICING_PACKAGES = [
  {
    id: 'starter-new',
    name: 'Starter New Pack',
    price: '₹8,000',
    period: '/month',
    popular: false,
    benefits: [
      ['2 Post per Week'],
      ['+ 1 Reel per Week'],
      ['+ Other Design Perks'],
    ],
  },
  {
    id: 'starter-new-plus',
    name: 'Starter New Plus Pack',
    price: '₹15,000',
    period: '/month',
    popular: false,
    benefits: [
      ['2 Post per Week'],
      ['+ 2 Reel per Week'],
      ['+ Logo Design + Website'],
    ],
  },
  {
    id: 'intermediate',
    name: 'Intermediate Pack',
    price: '₹28,000',
    period: '/month',
    popular: false,
    benefits: [
      ['2+1 Post per Week', '(1 as Required)'],
      ['+ 2 Reels per Week'],
      ['+ Logo + Website'],
    ],
  },
  {
    id: 'pro',
    name: 'Pro Pack',
    price: '₹43,000',
    period: '/month',
    popular: true,
    benefits: [
      ['3+ Posts per Week'],
      ['+ 3+ Reels per Week'],
      ['+ Logo + Website'],
      ['+ Other Perks'],
    ],
  },
];

export const PORTFOLIO_PROJECTS = [
  {
    id: 'naoki-japan',
    title: 'Naoki Japan',
    cropClass: 'artwork-crop--naoki',
    alt: 'Naoki Japan packaging design showcase',
  },
  {
    id: 'breakfast-galaxy',
    title: 'Breakfast Galaxy',
    cropClass: 'artwork-crop--breakfast',
    alt: 'Breakfast Galaxy muesli packaging design showcase',
  },
  {
    id: 'crunchy-morning',
    title: 'Crunchy Morning',
    cropClass: 'artwork-crop--crunchy',
    alt: 'Crunchy Morning muesli packaging design showcase',
  },
];

export const SERVICE_CHOICES = ['Branding', 'Web Design', 'Graphic Design'];
