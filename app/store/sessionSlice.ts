// store/sessionSlice.ts
import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface SessionState {
  user: any | null;
}

const initialState: SessionState = {
  user: null,
};

const sessionSlice = createSlice({
  name: "session",
  initialState,
  reducers: {
    setUser(state, action: PayloadAction<any | null>) {
      state.user = action.payload;
    },
  },
});

export const { setUser } = sessionSlice.actions;
export default sessionSlice.reducer;
