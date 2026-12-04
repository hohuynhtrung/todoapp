import {
  verticalListSortingStrategy,
  type SortingStrategy,
} from "@dnd-kit/sortable";

export const ownItemsOnlyStrategy: SortingStrategy = (args) =>
  args.activeIndex === -1 || args.overIndex === -1
    ? null
    : verticalListSortingStrategy(args);
