import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

type EditorState = {
  selectedBlockId: string | null;
};

const initialState: EditorState = {
  selectedBlockId: null,
};

const editorSlice = createSlice({
  name: "editor",
  initialState,
  reducers: {
    selectBlock(state, action: PayloadAction<string | null>) {
      state.selectedBlockId = action.payload;
    },
  },
});

export const { selectBlock } = editorSlice.actions;
export const editorReducer = editorSlice.reducer;
