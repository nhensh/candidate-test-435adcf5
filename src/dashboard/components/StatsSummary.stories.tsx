import type { Meta, StoryObj } from "@storybook/react-vite";
import { StatsSummary } from "./StatsSummary";

const glassContainerStyle = {
  background: "rgba(255, 255, 255, 0.2)",
  backdropFilter: "blur(20px)",
  borderRadius: "16px",
  border: "1px solid rgba(255, 255, 255, 0.3)",
  padding: "16px",
};

const meta = {
  title: "Dashboard/StatsSummary",
  component: StatsSummary,
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component:
          "Displays key statistics for the freelancer dashboard including open contracts, pending invoices, job matches, and available balance.",
      },
    },
  },
  tags: ["autodocs"],
  decorators: [
    (Story) => (
      <div style={glassContainerStyle}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof StatsSummary>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
