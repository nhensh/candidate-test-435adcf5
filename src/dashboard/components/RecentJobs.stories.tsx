import type { Meta, StoryObj } from "@storybook/react-vite";
import { RecentJobs } from "./RecentJobs";

const meta = {
  title: "Dashboard/RecentJobs",
  component: RecentJobs,
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component:
          "Displays a list of recent job matches with match percentages, rates, and company information.",
      },
    },
  },
  tags: ["autodocs"],
  decorators: [(Story) => <Story />],
} satisfies Meta<typeof RecentJobs>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const FullWidth: Story = {
  decorators: [
    (Story) => (
      <div style={{ maxWidth: "100%", width: "100%" }}>
        <Story />
      </div>
    ),
  ],
};

export const Compact: Story = {
  decorators: [
    (Story) => (
      <div style={{ maxWidth: "400px" }}>
        <Story />
      </div>
    ),
  ],
};
