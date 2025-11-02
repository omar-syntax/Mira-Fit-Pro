import { Colors } from '../theme/colors';
import { ImageSourcePropType } from 'react-native';

type Slide = {
  key: string;
  title: string;
  subtitle: string;
  // Local bundled image
  image?: ImageSourcePropType;
};

export const ONBOARDING_SLIDES: Slide[] = [
  {
    key: 'welcome',
    title: 'Welcome to MIRA FIT PRO',
    subtitle:
      'Track your fitness, recovery, and health — all in one smart app designed to help you become your best self.',
    image: require('../../assets/images/onboarding-1.jpeg'),
  },
  {
    key: 'insights',
    title: 'Understand Your Body',
    subtitle:
      'Get real-time insights on your heart rate, sleep, stress, and recovery — powered by advanced sensors and AI.',
    image: require('../../assets/images/onboarding-2.jpeg'),
  },
  {
    key: 'training',
    title: 'Train Smarter, Not Harder',
    subtitle:
      'Follow adaptive workout guidance based on your body’s daily readiness and recovery level.',
    image: require('../../assets/images/onboarding-3.jpeg'),
  },
  {
    key: 'sleep',
    title: 'Optimize Your Rest',
    subtitle:
      'Discover your sleep quality and get recommendations to recover faster and feel more energized.',
    image: require('../../assets/images/onboarding-4.jpeg'),
  },
  {
    key: 'get-started',
    title: "You're Ready!",
    subtitle:
      'Sign in and take control of your health journey with MIRA FIT PRO.',
    image: require('../../assets/images/onboarding-5.jpeg'),
  },
];

export const THEME = {
  background: Colors.background,
  surface: Colors.backgroundAlt,
  primary: Colors.brandPrimary,
  dark: Colors.brandDark,
  muted: Colors.brandMuted,
  onPrimary: Colors.textOnImage,
  onSurface: Colors.textPrimary,
};


