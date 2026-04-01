
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { AxiosInstance } from "@/api/axios/axios";
import { Cookies } from "react-cookie";
import { toast } from "react-hot-toast"; 

import { PURGE } from "redux-persist"; 
import { endPoints } from "@/api/endpoints/endPoint";


/* =========================
   Interfaces
========================= */
interface AuthState {
  user: any;
  loading: boolean;
  error: string | null;
  token: string | null;
  isAuthenticated: boolean;
}

/* =========================
   Initial State
========================= */
const initialState: AuthState = {
  user: null,
  loading: false,
  error: null,
  token: null,
  isAuthenticated: false,
};

//adminlogin
export const loginUser = createAsyncThunk(
  "auth/loginUser",
  async (data: { email: string; password: string }, thunkAPI) => {
    try {
      const response = await AxiosInstance.post(endPoints.auth.signin, data);
      return response.data; 
    } catch (error: any) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || "Admin Login failed"
      );
    }
  }
);

//adminlogout

export const logoutAdmin = createAsyncThunk(
  "auth/logoutAdmin",
  async (_, thunkAPI) => {
    const cookie = new Cookies();
    try {
      // 1. Call API to invalidate the session
      await AxiosInstance.post(
        endPoints.auth.logout,
        // {},
        // { withCredentials: true }
      );
      // 3. Clear LocalStorage Persist Data
      localStorage.removeItem('persist:root'); 

      return true;
    } catch (error: any) {
      
      return thunkAPI.rejectWithValue("Logout cleaned locally despite server error");
    }finally{
      // 2. Remove cookies
      cookie.remove("token", { path: "/" });
      cookie.remove("refreshToken", { path: "/" });
      localStorage.removeItem('persist:root');

      return true;
    }
  }
);


//refreshToken
export const refreshAdminToken = createAsyncThunk(
  "auth/refreshAdminToken",
  async (_, thunkAPI) => {
    try {
      // automatically sends the HttpOnly 'refreshToken' cookie
      const response = await AxiosInstance.post("/auth/refresh-token", {}, {
        withCredentials: true
      });
      
      return response.data; // { token: "new_access_token" }
    } catch (error) {
      // If the refresh token is also expired, logout
      thunkAPI.dispatch(logoutAdmin());
      return thunkAPI.rejectWithValue(error.response.data);
    }
  }
);

/* =========================
   Slice
========================= */

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    // Standard reset 
    resetAuth: (state) => {
      return initialState;
    },
    
    // manual set token 
    setToken: (state, action) => {
      state.token = action.payload;
    },
 
  },
  extraReducers: (builder) => {
    builder
      /* Login Cases */
      .addCase(loginUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload.data;
        
        const cookies = new Cookies();
        cookies.set("token", action.payload.token, { path: "/" });
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })

      //refreshToken
      .addCase(refreshAdminToken.pending, (state) => {
        state.loading = true;
      })
      .addCase(refreshAdminToken.fulfilled, (state, action) => {
        state.loading = false;
        // Your backend returns the new token in action.payload.token
        state.token = action.payload.token; 
        state.isAuthenticated = true;
        state.error = null;
      })
      .addCase(refreshAdminToken.rejected, (state, action) => {
        state.loading = false;
        // If refresh fails, the session is officially over
        state.user = null;
        state.token = null;
        state.isAuthenticated = false;
        state.error = action.payload;
      })

      /* Logout Cases */
      .addCase(logoutAdmin.pending, (state) => {
        state.loading = true;
      })
      .addCase(logoutAdmin.fulfilled, (state) => {
        return initialState; // Resetting state to initial
        
      })
      .addCase(logoutAdmin.rejected, (state) => {
        return initialState; // Force reset even on failure
      })

      /* Persist Purge Case */
      // This listens for the redux-persist "PURGE" action
      .addCase(PURGE, () => {
        return initialState;
      });
  },
});

export const { resetAuth, setToken } = authSlice.actions;
export default authSlice.reducer;