// filter.ts
export type Filter = {
  id: string;
  name: string;
  query: string;
  color: string;
  isFavorite: boolean;
  createdAt: string;
};
export type FilterInput = {
  name: string;
  query: string;
  color?: string;
  isFavorite?: boolean;
};
