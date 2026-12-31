export const categoryMeta = {
  attractions: { label: '景点', path: '/attractions' },
  food: { label: '美食', path: '/food' },
  culture: { label: '文化', path: '/culture' },
  news: { label: '资讯', path: '/news' },
} as const;

export type Category = keyof typeof categoryMeta;
