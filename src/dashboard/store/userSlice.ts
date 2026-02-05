import {
  createSlice,
  PayloadAction,
  Middleware,
  UnknownAction,
} from "@reduxjs/toolkit";
import type { Dispatch } from "redux";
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

export const createStoreSyncMiddleware: Middleware =
  () => (next) => (action) => {
    const result = next(action);

    const typedAction = action as UnknownAction;
    if (typedAction.type === "dashboardUser/updateWorkStatus") {
      import("../../shared/storeSync").then(({ dispatchWorkStatusSync }) => {
        dispatchWorkStatusSync(
          (typedAction as PayloadAction<WorkStatus>).payload,
          "dashboard",
        );
      });
    }

    return result;
  };

export const setupStoreSync = (store: {
  dispatch: Dispatch<UnknownAction>;
}) => {
  return listenForWorkStatusSync((event) => {
    if (event.payload.source !== "dashboard") {
      store.dispatch(syncWorkStatus(event.payload.workStatus));
    }
  });
};
