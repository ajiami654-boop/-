
import { Plugin, Category } from './types';

export const CATEGORIES: Category[] = [
  'All',
  'Productivity',
  'Developer Tools',
  'Design',
  'AI & Machine Learning',
  'Utilities',
  'Communication'
];

export const PLUGINS: Plugin[] = [
  // Featured
  {
    id: 'f1',
    name: 'CodeMaster AI',
    description: 'The ultimate AI pair programmer that helps you write cleaner code faster. Supports 20+ languages.',
    category: 'Developer Tools',
    rating: 4.9,
    reviews: '12k',
    downloads: '1.2M',
    icon: 'code_blocks',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBWLNpRoqrecZDbebc_7jAWDcnrqAEsby3VNtTaoD3wQiwb2U32tYayrxL_hslDTCr01wmsFXOfRYtdovx8jw3mKw-yIPGC5nLZAnI_gQfdsIgvviEqzXnEo-WxKSY3itvcL-0LiPUMhPJmCdtPDKOi_vB4i4vp-lbW97C4ACJYA6ozWdt_blR82Cfo5Ot2Cn-c1TcwL_Tv5dEXXlI3QYsSTUqaQdlgNkYP7MVQOi8mShZary93VhxYruYuYlEDAS8FCg6VPDZm3bg',
    isFeatured: true
  },
  {
    id: 'f2',
    name: 'PixelPerfect',
    description: 'Design system management made easy. Sync tokens between code and design tools instantly.',
    category: 'Design',
    rating: 4.8,
    reviews: '8.5k',
    downloads: '850k',
    icon: 'palette',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCYVGxxVUdmq7LeTqgNs34qOuV4yBEk14WUC2IMy_-OOqeXoVQhfosL_weV3aewsX0x8QbeXLdFLP92sIWSt8js2IbEVw2twQJv9zft0PkFzHidvTyh2KeluZi2uq1nNJ2rFqVAkRbr6ZCNX4izlbMJtO7QIYWXr8nU8BcflvsI3aaokhYJtvicxA5RfYMAf-ZNxAElkDq8AfsdqEdVd-sGGmiqo4eHpWlixwf7PlpTXlsNB-aNko0A7xCZqLaB1ikkGa7jtgY9U7E',
    isFeatured: true
  },
  {
    id: 'f3',
    name: 'DataFlow Pro',
    description: 'Visualize your application data in real-time with customizable widgets and dashboards.',
    category: 'Developer Tools',
    rating: 4.7,
    reviews: '5k',
    downloads: '450k',
    icon: 'monitoring',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDdmkusTi3Eqpnk567ME5ZOniwgAUqpV4zFu1JuQotbTCz5RUKm6Vj4AO4z1bEo094J3JDIoIBu54TOl3MYkGdySgQs1eVdM099NUdmuiKK-BAtMc_tcV4tw7CvkrYX5jQJCjX19vn0DrDWtC5rCi5AdXThjw6tncNKUpBXZbBamci14ec65QuT3gZO623Cq4VX--N-atk-sInPubJA03KFTa74xQ0oJQyCfvUoTIIEuPNZIripkAHT1Qmqtv4Z41MsUVUq3u1hqLc',
    isFeatured: true
  },
  // Trending
  {
    id: 't1',
    name: 'Magic Retouch',
    description: 'AI-powered photo retouching tool for designers. Remove backgrounds in one click.',
    category: 'Design',
    rating: 4.8,
    reviews: '4k',
    downloads: '23k',
    icon: 'auto_fix_high',
    iconBgColor: 'bg-purple-500/10 text-purple-400 border-purple-500/20'
  },
  {
    id: 't2',
    name: 'Turbo Term',
    description: 'Enhanced terminal integration for your IDE with autocomplete and tabs.',
    category: 'Developer Tools',
    rating: 4.9,
    reviews: '25k',
    downloads: '150k',
    icon: 'terminal',
    iconBgColor: 'bg-green-500/10 text-green-400 border-green-500/20'
  },
  {
    id: 't3',
    name: 'Cloud Sync+',
    description: 'Seamlessly sync your project settings across all your devices.',
    category: 'Utilities',
    rating: 4.5,
    reviews: '9k',
    downloads: '45k',
    icon: 'cloud_sync',
    iconBgColor: 'bg-blue-500/10 text-blue-400 border-blue-500/20'
  },
  {
    id: 't4',
    name: 'Bug Hunter',
    description: 'Automated bug detection and reporting tool for Javascript projects.',
    category: 'Developer Tools',
    rating: 4.2,
    reviews: '1.2k',
    downloads: '8.2k',
    icon: 'bug_report',
    iconBgColor: 'bg-orange-500/10 text-orange-400 border-orange-500/20'
  },
  {
    id: 't5',
    name: 'API Tester',
    description: 'Test REST and GraphQL endpoints directly from your browser sidebar.',
    category: 'Developer Tools',
    rating: 4.6,
    reviews: '3k',
    downloads: '12k',
    icon: 'api',
    iconBgColor: 'bg-teal-500/10 text-teal-400 border-teal-500/20'
  },
  {
    id: 't6',
    name: 'Dark Mode Everywhere',
    description: 'Force dark mode on every website you visit. Customizable themes.',
    category: 'Utilities',
    rating: 4.9,
    reviews: '18k',
    downloads: '95k',
    icon: 'contrast',
    iconBgColor: 'bg-pink-500/10 text-pink-400 border-pink-500/20'
  },
  {
    id: 't7',
    name: 'InstaTranslate',
    description: 'Hover over any text to get instant translations in your preferred language.',
    category: 'Communication',
    rating: 4.3,
    reviews: '5k',
    downloads: '33k',
    icon: 'translate',
    iconBgColor: 'bg-cyan-500/10 text-cyan-400 border-cyan-500/20'
  },
  {
    id: 't8',
    name: 'Focus Timer',
    description: 'Pomodoro timer integrated into your status bar to keep you productive.',
    category: 'Productivity',
    rating: 4.7,
    reviews: '4k',
    downloads: '19k',
    icon: 'schedule',
    iconBgColor: 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20'
  }
];
