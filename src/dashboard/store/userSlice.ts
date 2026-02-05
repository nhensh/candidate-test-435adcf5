import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { UserProfile, WorkStatus } from "../../shared/types";
import { mockUser } from "../../shared/models/mockData";
import { listenForWorkStatusSync } from "../../shared/storeSync";

export interface UserState {
  profile: UserProfile;
}

const initialState: UserState = {
  profile: mockUser,
};

export const userSlice = createSlice({
  name: "dashboardUser",
  initialState,
  reducers: {
    updateWorkStatus: (state, action: PayloadAction<WorkStatus>) => {
      state.profile.workStatus = action.payload;
    },
    syncWorkStatus: (state, action: PayloadAction<WorkStatus>) => {
      state.profile.workStatus = action.payload;
    },
  },
});

export const { updateWorkStatus, syncWorkStatus } = userSlice.actions;
export default userSlice.reducer;

export const createStoreSyncMiddleware =
  () => (store: any) => (next: any) => (action: any) => {
    const result = next(action);

    if (action.type === "dashboardUser/updateWorkStatus") {
      import("../../shared/storeSync").then(({ dispatchWorkStatusSync }) => {
        dispatchWorkStatusSync(action.payload, "dashboard");
      });
    }

    return result;
  };

export const setupStoreSync = (store: any) => {
  return listenForWorkStatusSync((event) => {
    if (event.payload.source !== "dashboard") {
      store.dispatch(syncWorkStatus(event.payload.workStatus));
    }
  });
};
