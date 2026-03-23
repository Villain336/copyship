export const APP_NAME = 'CopyShip';
export const APP_DESCRIPTION = 'Generate legally-informed policy pages for your SaaS in 60 seconds.';
export const APP_URL = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000';

export const PERSONAL_DATA_OPTIONS = [
  { value: 'name', label: 'Name' },
  { value: 'email', label: 'Email address' },
  { value: 'phone', label: 'Phone number' },
  { value: 'address', label: 'Physical address' },
  { value: 'payment_info', label: 'Payment information' },
  { value: 'ip_address', label: 'IP address' },
  { value: 'device_info', label: 'Device information' },
  { value: 'usage_data', label: 'Usage data' },
  { value: 'cookies', label: 'Cookies' },
  { value: 'location', label: 'Location data' },
  { value: 'biometric', label: 'Biometric data' },
  { value: 'health', label: 'Health data' },
  { value: 'other', label: 'Other' },
];

export const ANALYTICS_TOOLS_OPTIONS = [
  { value: 'google_analytics', label: 'Google Analytics' },
  { value: 'mixpanel', label: 'Mixpanel' },
  { value: 'amplitude', label: 'Amplitude' },
  { value: 'posthog', label: 'PostHog' },
  { value: 'plausible', label: 'Plausible' },
  { value: 'other', label: 'Other' },
];

export const DATA_USAGE_OPTIONS = [
  { value: 'provide_service', label: 'Provide the service' },
  { value: 'improve_product', label: 'Improve the product' },
  { value: 'marketing', label: 'Marketing' },
  { value: 'analytics', label: 'Analytics' },
  { value: 'personalization', label: 'Personalization' },
  { value: 'fraud_prevention', label: 'Fraud prevention' },
  { value: 'legal_compliance', label: 'Legal compliance' },
  { value: 'other', label: 'Other' },
];

export const THIRD_PARTY_OPTIONS = [
  { value: 'analytics_providers', label: 'Analytics providers' },
  { value: 'advertising_networks', label: 'Advertising networks' },
  { value: 'payment_processors', label: 'Payment processors' },
  { value: 'cloud_hosting', label: 'Cloud hosting' },
  { value: 'customer_support', label: 'Customer support tools' },
  { value: 'other', label: 'Other' },
];

export const USER_LOCATION_OPTIONS = [
  { value: 'us', label: 'United States' },
  { value: 'eu', label: 'EU/EEA' },
  { value: 'uk', label: 'United Kingdom' },
  { value: 'california', label: 'California' },
  { value: 'canada', label: 'Canada' },
  { value: 'australia', label: 'Australia' },
  { value: 'brazil', label: 'Brazil' },
  { value: 'other', label: 'Other' },
];

export const HOSTING_PROVIDERS = [
  { value: 'aws', label: 'AWS' },
  { value: 'gcp', label: 'Google Cloud' },
  { value: 'azure', label: 'Azure' },
  { value: 'vercel', label: 'Vercel' },
  { value: 'railway', label: 'Railway' },
  { value: 'fly', label: 'Fly.io' },
  { value: 'other', label: 'Other' },
];
