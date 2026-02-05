import { configureStore } from "@reduxjs/toolkit";
import userReducer, {
  createStoreSyncMiddleware,
  setupStoreSync,
} from "./userSlice";

export const dashboardStore = configureStore({
  reducer: {
    user: userReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(createStoreSyncMiddleware()),
});

export type DashboardRootState = ReturnType<typeof dashboardStore.getState>;
export type DashboardDispatch = typeof dashboardStore.dispatch;

setupStoreSync(dashboardStore);
