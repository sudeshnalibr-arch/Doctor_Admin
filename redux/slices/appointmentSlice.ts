import { AxiosInstance } from '@/api/axios/axios';
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import toast from 'react-hot-toast';

interface Appointment {
  _id: string;
  doctorId: string;
  userId: string;
  name: string; // Patient Name
  date: string;
  time: string;
  status: 'Pending' | 'Confirmed' | 'Cancelled';
}

interface AppointmentState {
  appointments: Appointment[];      // Pending list
  acceptedAppointments: Appointment[]; // Confirmed list (Valid for 7 days)
  loading: boolean;
  error: string | null;
}

const initialState: AppointmentState = {
  appointments: [],
  acceptedAppointments: [],
  loading: false,
  error: null,
};

// Fetch Pending Appointments
export const fetchAppointments = createAsyncThunk(
  'appointments/fetchAll',
  async (params: { doctor?: string; patientEmail?: string }) => {
    const response = await AxiosInstance.get("/admin/doctor/appointment/list", { params });
    return response.data; 
  }
);

// Fetch Accepted Appointments
export const fetchAcceptedAppointments = createAsyncThunk(
  'appointments/fetchAccepted',
  async () => {
    const response = await AxiosInstance.get("/admin/appointment/acceptedlist");
    return response.data;
  }
);

// Confirm Appointment
export const confirmAppointment = createAsyncThunk(
  'appointments/confirm',
  async (id: string) => {
    const response=await AxiosInstance.put(`/admin/doctor/appointment/${id}`);
   
    return response.data;
  }
);

// Cancel Appointment
export const cancelAppointment = createAsyncThunk(
  'appointments/cancel',
  async (id: string) => {
    await AxiosInstance.put(`/admin/doctor/appointment/cancelld/${id}`);
    return id;
  }
);

const appointmentSlice = createSlice({
  name: 'appointments',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchAppointments.pending, (state) => { state.loading = true; })
      .addCase(fetchAppointments.fulfilled, (state, action) => {
        state.loading = false;
          // Extract the 'data' array from the response object
          state.appointments = action.payload.data || [];
          console.log("fetched appointments", action.payload) 
      })
      .addCase(fetchAcceptedAppointments.fulfilled, (state, action) => {
        state.loading = false;
        // Extract the 'data' array from the response object
        state.acceptedAppointments = action.payload.data || [];
      })
      
      .addCase(confirmAppointment.fulfilled, (state, action) => {
        const confirmedId = action.meta.arg; // The ID sent to the API
  
        // 1. Finding appointment in the pending list
        const appointmentIndex = state.appointments.findIndex(a => a._id === confirmedId);
  
        if (appointmentIndex !== -1) {
       const confirmedAppt = state.appointments[appointmentIndex];
    
        // Remove from pending
        state.appointments.splice(appointmentIndex, 1);
    
        // Add to accepted
        state.acceptedAppointments.push({...confirmedAppt, status: 'Confirmed'});
        toast.success("Appointment confirmed!");
      }
    })

      //cancel Appointment
      .addCase(cancelAppointment.fulfilled, (state, action) => {
        
        const id = action.meta.arg; // The ID passed to the thunk
        state.appointments = state.appointments.filter(apt => apt._id !== id);
        state.acceptedAppointments = state.acceptedAppointments.filter(apt => apt._id !== id);

        toast.error("Appointment cancelled");
      })
      // .addCase(cancelAppointment.fulfilled, (state, action) => {
      //   state.appointments = state.appointments.filter(a => a._id !== action.payload);
      // });
  },
});

export default appointmentSlice.reducer;