import { ogContentType, ogSize, renderOg } from '@/lib/og';

export const alt = 'Arcade Alliance Network — web, app & AI development and creator marketing';
export const size = ogSize;
export const contentType = ogContentType;

export default async function Image() {
  return renderOg({
    eyebrow: 'Web · App · AI · Creators',
    title: 'Development company in India, amplified by creators.',
    footer: 'Build. Grow. Amplify.',
  });
}
