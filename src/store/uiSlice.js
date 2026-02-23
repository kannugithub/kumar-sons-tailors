import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  navOpen: false,
  activeModal: null,
  activeFilter: 'all',
  theme: 'dark',
};

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    toggleNav: (state) => {
      state.navOpen = !state.navOpen;
    },
    closeNav: (state) => {
      state.navOpen = false;
    },
    openModal: (state, action) => {
      state.activeModal = action.payload;
    },
    closeModal: (state) => {
      state.activeModal = null;
    },
    setFilter: (state, action) => {
      state.activeFilter = action.payload;
    },
  },
});

export const { toggleNav, closeNav, openModal, closeModal, setFilter } = uiSlice.actions;

export const selectNavOpen = (state) => state.ui.navOpen;
export const selectActiveModal = (state) => state.ui.activeModal;
export const selectActiveFilter = (state) => state.ui.activeFilter;

export default uiSlice.reducer;
