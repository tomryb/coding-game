import { configureStore } from "@reduxjs/toolkit";
import { api } from "./api";
import { editorReducer } from "./editor-slice";

export const store = configureStore({
  reducer: {
    editor: editorReducer,
    [api.reducerPath]: api.reducer,
  },
  middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(api.middleware),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
