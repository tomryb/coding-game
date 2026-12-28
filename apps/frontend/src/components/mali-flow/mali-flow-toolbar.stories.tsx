import type { Meta, StoryObj } from "@storybook/nextjs";
import { MaliFlowToolbar } from "./mali-flow-toolbar";

const meta = {
  title: "Mali/Edytor/Paleta bloków",
  component: MaliFlowToolbar,
  args: {
    onAddBlock: () => undefined,
  },
} satisfies Meta<typeof MaliFlowToolbar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Domyslna: Story = {};
