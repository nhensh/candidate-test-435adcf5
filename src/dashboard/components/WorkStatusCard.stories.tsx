import type { Meta, StoryObj } from "@storybook/react-vite";
import { Provider } from "react-redux";
import { configureStore, createSlice } from "@reduxjs/toolkit";
import { WorkStatusCard } from "./WorkStatusCard";
import { mockUser } from "../../shared/models/mockData";

const createMockStore = (
  workStatus: "looking" | "passive" | "not_looking" = "passive",
) => {
  const userSlice = createSlice({
    name: "user",
    initialState: {
      profile: { ...mockUser, workStatus },
    },
    reducers: {
      updateWorkStatus: (state, action) => {
        state.profile.workStatus = action.payload;
      },
    },
  });

  return configureStore({
    reducer: {
      user: userSlice.reducer,
    },
  });
};

const meta = {
  title: "Dashboard/WorkStatusCard",
  component: WorkStatusCard,
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component:
          "Allows freelancers to update their work availability status. Features accessible radio buttons with keyboard navigation support.",
      },
    },
  },
  tags: ["autodocs"],
  decorators: [
    (Story) => (
      <Provider store={createMockStore()}>
        <Story />
      </Provider>
    ),
  ],
} satisfies Meta<typeof WorkStatusCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const ActivelyLooking: Story = {
  decorators: [
    (Story) => (
      <Provider store={createMockStore("looking")}>
        <Story />
      </Provider>
    ),
  ],
};

export const PassivelyOpen: Story = {
  decorators: [
    (Story) => (
      <Provider store={createMockStore("passive")}>
        <Story />
      </Provider>
    ),
  ],
};

export const NotAvailable: Story = {
  decorators: [
    (Story) => (
      <Provider store={createMockStore("not_looking")}>
        <Story />
      </Provider>
    ),
  ],
};

export const FullWidth: Story = {
  decorators: [
    (Story) => (
      <Provider store={createMockStore()}>
        <div style={{ maxWidth: "100%", width: "100%" }}>
          <Story />
        </div>
      </Provider>
    ),
  ],
};
