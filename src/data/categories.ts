export const categories = ['leadership', 'practice', 'modding', 'wellbeing', 'notes'] as const;
export type Category = (typeof categories)[number];

interface CategoryInfo {
  /** Short description for cards and listing pages. */
  description: string;
  /** Decorative emoji shown beside the category name. */
  emoji: string;
  /** Colour token from the design reference. */
  colour: string;
  /** Whether it gets a card in the homepage `ls ./writing` grid. */
  card: boolean;
}

export const categoryInfo: Record<Category, CategoryInfo> = {
  leadership: { emoji: '🧭', description: 'Leading leaders, org design, strategy', colour: '#79C0FF', card: true },
  practice: { emoji: '🛠️', description: 'Pairing, TDD, delivery at scale', colour: '#7EE787', card: true },
  modding: { emoji: '🕹️', description: 'Roots: reverse engineering old games', colour: '#FFA657', card: true },
  wellbeing: { emoji: '🌱', description: 'Fitness and headspace', colour: '#D2A8FF', card: true },
  notes: { emoji: '📝', description: 'Everything else, short-form', colour: '#8B949E', card: false },
};
