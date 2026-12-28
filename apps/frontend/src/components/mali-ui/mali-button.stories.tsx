import type { Meta, StoryObj } from "@storybook/nextjs";
import { MaliButton } from "./mali-button";

const meta = {
  title: "Mali/System/Przycisk",
  component: MaliButton,
  args: {
    children: "Rozpocznij",
  },
} satisfies Meta<typeof MaliButton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {};

export const Secondary: Story = {
  args: {
    children: "Zobacz lekcję",
    variant: "secondary",
  },
};
