/**
 * The creator network (migrated from the old creators-urls.ts).
 * Live names, avatars and subscriber counts are fetched on the server from the
 * YouTube Data API (src/lib/youtube.ts). Without an API key the site shows these
 * names and niches only — never invented numbers.
 *
 * To add a creator: append an entry. `handle` must be the YouTube @handle.
 */
export type CreatorTier = 'partner' | 'network';
export type Niche = 'Gaming' | 'Vlogs' | 'Food' | 'Comedy' | 'Entertainment' | 'Education' | 'Lifestyle';

export interface Creator {
  handle: string;
  name: string;
  niche: Niche;
  tier: CreatorTier;
}

export const creators: Creator[] = [
  // Partners — long-term business partnerships
  { handle: '@DHindustani', name: 'Dante Hindustani', niche: 'Gaming', tier: 'partner' },
  { handle: '@tsg_daksh', name: 'TSG Daksh', niche: 'Gaming', tier: 'partner' },
  { handle: '@TSGRONISH', name: 'TSG Ronish', niche: 'Gaming', tier: 'partner' },
  { handle: '@Melo_Bhai_', name: 'Melo Bhai', niche: 'Gaming', tier: 'partner' },
  { handle: '@AusanGaming', name: 'Ausan Gaming', niche: 'Gaming', tier: 'partner' },
  { handle: '@itshoxon', name: 'Hoxon', niche: 'Gaming', tier: 'partner' },
  { handle: '@BYTES1', name: 'Bytes', niche: 'Gaming', tier: 'partner' },
  { handle: '@ItzVengerr', name: 'Vengerr', niche: 'Gaming', tier: 'partner' },
  { handle: '@MR.MEMER10', name: 'Mr. Memer', niche: 'Entertainment', tier: 'partner' },
  { handle: '@TSGMANNVlogs', name: 'TSG Mann Vlogs', niche: 'Vlogs', tier: 'partner' },

  // Network — community creators
  { handle: '@Blaze-MG-', name: 'BlazeMG', niche: 'Gaming', tier: 'network' },
  { handle: '@jashdhoka03', name: 'Jash Dhoka', niche: 'Gaming', tier: 'network' },
  { handle: '@gameswithshubh', name: 'Games with Shubh', niche: 'Gaming', tier: 'network' },
  { handle: '@Sumitop', name: 'Sumit OP', niche: 'Gaming', tier: 'network' },
  { handle: '@TejIndiaGaming', name: 'Tej India Gaming', niche: 'Gaming', tier: 'network' },
  { handle: '@spotrungaming', name: 'Spotrun Gaming', niche: 'Gaming', tier: 'network' },
  { handle: '@KAIzER574', name: 'KAIzER', niche: 'Gaming', tier: 'network' },
  { handle: '@FunnzeeGamers', name: 'Funnzee Gamers', niche: 'Gaming', tier: 'network' },
  { handle: '@EngineerReveals', name: 'Engineer Reveals', niche: 'Education', tier: 'network' },
  { handle: '@itsmecrazysana', name: 'Crazy Sana', niche: 'Comedy', tier: 'network' },
  { handle: '@ComicBagh', name: 'Comic Bagh', niche: 'Comedy', tier: 'network' },
  { handle: '@omegleme7', name: 'Omegle Me', niche: 'Comedy', tier: 'network' },
  { handle: '@thethakursisters', name: 'The Thakur Sisters', niche: 'Entertainment', tier: 'network' },
  { handle: '@s3kvlog56', name: 'S3K Vlog', niche: 'Vlogs', tier: 'network' },
  { handle: '@divyanshpandeyvlogs6292', name: 'Divyansh Pandey Vlogs', niche: 'Vlogs', tier: 'network' },
  { handle: '@JyotiJoshiVlogs', name: 'Jyoti Joshi Vlogs', niche: 'Vlogs', tier: 'network' },
  { handle: '@conscious011', name: 'Conscious', niche: 'Lifestyle', tier: 'network' },
  { handle: '@theindianmukbanger1596', name: 'The Indian Mukbanger', niche: 'Food', tier: 'network' },
  { handle: '@ViwaFoodWorld', name: 'Viwa Food World', niche: 'Food', tier: 'network' },
  { handle: '@areyouhungry3512', name: 'Are You Hungry', niche: 'Food', tier: 'network' },
  { handle: '@AayushSapra', name: 'Aayush Sapra', niche: 'Food', tier: 'network' },
  { handle: '@VeggiePaaji', name: 'Veggie Paaji', niche: 'Food', tier: 'network' },
  { handle: '@FOODIETINA', name: 'Foodie Tina', niche: 'Food', tier: 'network' },
  { handle: '@SinfulFoodie', name: 'Sinful Foodie', niche: 'Food', tier: 'network' },
];

export const creatorCount = creators.length;

export const niches: Niche[] = Array.from(new Set(creators.map((c) => c.niche)));

export function channelUrl(handle: string): string {
  return `https://www.youtube.com/${handle}`;
}
