import type { Meta, StoryObj } from "@storybook/react-vite";
import { Provider } from "react-redux";
import { configureStore, createSlice } from "@reduxjs/toolkit";
import { UserAvatar } from "./UserAvatar";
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

const centeredContainerStyle = {
  display: "flex",
  justifyContent: "center",
  alignItems: "flex-end",
  minHeight: "400px",
  paddingBottom: "20px",
};

const meta = {
  title: "Navigation/UserAvatar",
  component: UserAvatar,
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component:
          "User avatar component with dropdown for changing work status. Features full keyboard navigation and ARIA accessibility support.",
      },
    },
  },
  tags: ["autodocs"],
  decorators: [
    (Story) => (
      <Provider store={createMockStore()}>
        <div style={centeredContainerStyle}>
          <Story />
        </div>
      </Provider>
    ),
  ],
} satisfies Meta<typeof UserAvatar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const ActivelyLooking: Story = {
  decorators: [
    (Story) => (
      <Provider store={createMockStore("looking")}>
        <div style={centeredContainerStyle}>
          <Story />
        </div>
      </Provider>
    ),
  ],
};

export const PassivelyOpen: Story = {
  decorators: [
    (Story) => (
      <Provider store={createMockStore("passive")}>
        <div style={centeredContainerStyle}>
          <Story />
        </div>
      </Provider>
    ),
  ],
};

export const NotAvailable: Story = {
  decorators: [
    (Story) => (
      <Provider store={createMockStore("not_looking")}>
        <div style={centeredContainerStyle}>
          <Story />
        </div>
      </Provider>
    ),
  ],
};

export const InSidebar: Story = {};
