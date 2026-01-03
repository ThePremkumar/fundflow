import { createCampaign, dashboard, logout, payment, profile, withdraw } from '../assets';

// Navigation links
export const navlinks = [
  {
    name: 'dashboard',
    imgUrl: dashboard,
    link: '/',
  },
  {
    name: 'explore',
    imgUrl: withdraw,
    link: '/explore',
  },
  {
    name: 'campaign',
    imgUrl: createCampaign,
    link: '/create-campaign',
  },
  {
    name: 'profile',
    imgUrl: profile,
    link: '/profile',
  },
];

// Campaign categories
export const categories = [
  { id: 'technology', name: 'Technology', icon: '💻', color: 'primary' },
  { id: 'health', name: 'Health & Medical', icon: '🏥', color: 'red' },
  { id: 'education', name: 'Education', icon: '📚', color: 'blue' },
  { id: 'environment', name: 'Environment', icon: '🌱', color: 'green' },
  { id: 'art', name: 'Art & Creative', icon: '🎨', color: 'purple' },
  { id: 'community', name: 'Community', icon: '🤝', color: 'orange' },
  { id: 'business', name: 'Business', icon: '💼', color: 'slate' },
  { id: 'emergency', name: 'Emergency', icon: '🚨', color: 'red' },
  { id: 'other', name: 'Other', icon: '📦', color: 'slate' },
];

// Social share platforms
export const socialPlatforms = [
  { id: 'twitter', name: 'Twitter', icon: 'twitter', color: '#1DA1F2' },
  { id: 'facebook', name: 'Facebook', icon: 'facebook', color: '#4267B2' },
  { id: 'linkedin', name: 'LinkedIn', icon: 'linkedin', color: '#0077B5' },
  { id: 'whatsapp', name: 'WhatsApp', icon: 'whatsapp', color: '#25D366' },
  { id: 'telegram', name: 'Telegram', icon: 'telegram', color: '#0088CC' },
];

// Quick stats for the homepage
export const quickStats = [
  { label: 'Total Campaigns', icon: '📊', key: 'totalCampaigns' },
  { label: 'ETH Raised', icon: '💎', key: 'totalRaised' },
  { label: 'Active Now', icon: '🔥', key: 'activeCampaigns' },
  { label: 'Secure', icon: '🔒', value: '100%' },
];
