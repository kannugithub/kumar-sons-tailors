import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  appointments: [],
  formData: {
    name: '',
    email: '',
    phone: '',
    service: '',
    date: '',
    time: '',
    location: '',
    notes: '',
  },
  status: 'idle', // idle | loading | success | error
};

const bookingSlice = createSlice({
  name: 'booking',
  initialState,
  reducers: {
    updateFormField: (state, action) => {
      const { field, value } = action.payload;
      state.formData[field] = value;
    },
    resetForm: (state) => {
      state.formData = initialState.formData;
      state.status = 'idle';
    },
    submitBookingStart: (state) => {
      state.status = 'loading';
    },
    submitBookingSuccess: (state, action) => {
      state.status = 'success';
      state.appointments.push({
        ...state.formData,
        id: Date.now(),
        createdAt: new Date().toISOString(),
      });
      state.formData = initialState.formData;
    },
    submitBookingError: (state) => {
      state.status = 'error';
    },
  },
});

export const {
  updateFormField,
  resetForm,
  submitBookingStart,
  submitBookingSuccess,
  submitBookingError,
} = bookingSlice.actions;

export const selectFormData = (state) => state.booking.formData;
export const selectBookingStatus = (state) => state.booking.status;
export const selectAppointments = (state) => state.booking.appointments;

export default bookingSlice.reducer;
