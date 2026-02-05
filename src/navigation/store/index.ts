import { configureStore } from "@reduxjs/toolkit";
import userReducer, {
  createStoreSyncMiddleware,
  setupStoreSync,
} from "./userSlice";

export const navStore = configureStore({
  reducer: {
    user: userReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(createStoreSyncMiddleware()),
});

export type NavRootState = ReturnType<typeof navStore.getState>;
export type NavDispatch = typeof navStore.dispatch;

setupStoreSync(navStore);
