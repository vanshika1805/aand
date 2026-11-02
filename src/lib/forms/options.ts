/**
 * Option lists shared by the form UI and the server-side schemas, so a value the
 * UI offers can never be rejected by validation (the old contact-form bug).
 */
export const inquiryTypes = [
  { value: 'project', label: 'A new project' },
  { value: 'support', label: 'Help with an existing project' },
  { value: 'partnership', label: 'Partnership or collaboration' },
  { value: 'general', label: 'Something else' },
] as const;

export const budgets = [
  'Under $1,000',
  '$1,000 – $2,500',
  '$2,500 – $5,000',
  '$5,000 – $10,000',
  '$10,000+',
  'Not sure yet',
] as const;

export const timelines = ['As soon as possible', 'Within a month', '1–3 months', 'Flexible'] as const;

export const platforms = [
  'YouTube',
  'Instagram',
  'TikTok',
  'X (Twitter)',
  'Twitch',
  'Facebook',
  'LinkedIn',
  'Snapchat',
  'Pinterest',
  'Discord',
] as const;

export const followerRanges = ['Under 1K', '1K – 10K', '10K – 50K', '50K – 100K', '100K – 500K', '500K – 1M', '1M+'] as const;

export const contentTypes = [
  'Gaming',
  'Tech reviews',
  'Vlogs & lifestyle',
  'Food & cooking',
  'Comedy & entertainment',
  'Education',
  'Fashion & beauty',
  'Travel',
  'Music',
  'Podcasts',
  'Other',
] as const;

export const skills = [
  'Web development',
  'Mobile app development',
  'AI / ML engineering',
  'UI/UX design',
  'Graphic design',
  'Video editing',
  'Animation & motion',
  'Content writing',
  'Copywriting',
  'Social media management',
  'Digital marketing',
  'SEO',
  'Branding',
  'Photography',
  'Project management',
] as const;

export const experienceLevels = [
  'Entry level (0–1 years)',
  'Junior (1–3 years)',
  'Mid-level (3–5 years)',
  'Senior (5–8 years)',
  'Expert (8+ years)',
] as const;

export const availabilityOptions = [
  'Full-time',
  'Part-time',
  'Contract / project-based',
  'Weekends only',
  'Flexible hours',
] as const;

export const hourlyRates = [
  '$10–20/hour',
  '$20–35/hour',
  '$35–50/hour',
  '$50–75/hour',
  '$75+/hour',
  'Prefer to discuss',
] as const;
