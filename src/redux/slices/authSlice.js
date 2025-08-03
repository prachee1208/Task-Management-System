import { createSlice } from '@reduxjs/toolkit';
import { supportMessages } from '../../Utils/InitialDataValues/ProjectsData';

const initialState = {
  isLoggedIn: false,
  user: null,
  supportData: supportMessages,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setIsLoggedIn: (state, action) => {
      state.isLoggedIn = action.payload;
    },
    setLogInUser: (state, action) => {
      state.user = action.payload;
    },
    setSupportData: (state, action) => {
      if (!state.supportData) {
        state.supportData = [];
      }
      state.supportData.push({ ...action.payload, id: Date.now() });
    },
    clearUser: (state) => {
      state.user = null;
    },
  },
});

export const { setIsLoggedIn, setLogInUser, clearUser, setSupportData } =
  authSlice.actions;
export default authSlice.reducer;
