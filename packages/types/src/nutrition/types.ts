import type { z } from "zod";

import type { choiceSchema, ingredientSchema } from "./schema";

export type Ingredient = z.infer<typeof ingredientSchema>;
export type Choice = z.infer<typeof choiceSchema>;

export type MealIngredient = Ingredient;
export type MealChoice = Choice;

export interface ResolvedIngredient {
  key: string;
  max: number | null;
  min: number | null;
  name: string;
  sourceMeal: string;
  unit: string;
  warning: string | null;
}

export interface PlannedMeal {
  choices: {
    groupId: string;
    options: MealIngredient[];
    selected: string | null;
  }[];
  date: string;
  diet: string;
  ingredients: ResolvedIngredient[];
  sourceId: string;
  taskId: string;
  time: string | null;
  title: string;
}
