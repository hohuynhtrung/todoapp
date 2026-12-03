// label.ts
export type Label = {
  id: string;
  name: string;
  color: string;
  isFavorite: boolean;
  createdAt: string;
};
export type LabelInput = { name: string; color?: string; isFavorite?: boolean };
