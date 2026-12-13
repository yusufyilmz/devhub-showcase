import type { Meta, StoryObj } from "@storybook/react-vite";

import { DishRow } from "./DishRow";

const meta = {
  args: { note: "V · GF", price: "€11.00", title: "Burnt leek and hazelnut" },
  component: DishRow,
  id: "ui-old-sections-commerce-catalogs-dish-row",
  title: "UI Old/Sections/Commerce And Catalogs/Menu/Dish Row",
} satisfies Meta<typeof DishRow>;
export default meta;
type Story = StoryObj<typeof meta>;
export const WithDietaryNote: Story = {};
export const WithoutDietaryNote: Story = { args: { note: undefined } };
