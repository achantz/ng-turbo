import { faker } from "@faker-js/faker";
import { CardListData } from "../types/card-list.type";
import { CardData } from "../types/card-instance.type";

export const CARD_GENERATOR = () => {
  return {
    id: faker.string.ulid(),
    title: faker.animal.dog(),
    description: faker.lorem.paragraph(),
    type: faker.helpers.arrayElement(["bug", "story", "task"]),
    points: faker.helpers.arrayElement([1, 2, 3, 5, 8, 13, 21]),
  } as CardData;
};

export const CARDS_GENERATOR = () => {
  return Array.from({ length: 4 }).map((_, i) => {
    return CARD_GENERATOR();
  });
};

export const CARD_LIST_GENERATOR = () => {
  return [
    "Backlog",
    ...Array.from({ length: 4 }).map((_, i) => `List ${i}`),
  ].map((l, i) => {
    return {
      id: faker.string.ulid(),
      heading: l,
      cards: i === 0 ? [] : CARDS_GENERATOR(),
    };
  }) as CardListData[];
};
