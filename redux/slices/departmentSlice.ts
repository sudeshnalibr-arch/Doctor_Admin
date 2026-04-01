import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { AxiosInstance } from "@/api/axios/axios";
import { endPoints } from "@/api/endpoints/endPoint";


/* =========================
   Interfaces
========================= */

export interface Department {
  _id: string;
  name: string;
  description: string;
  totalCount?: number; // Total doctors in the department
}

interface DepartmentState {
  department: Department[];
  loading: boolean;
  createLoading: boolean;
  deleteLoading: boolean;
  error: string | null;
}

/* =========================
   Initial State
========================= */

const initialState: DepartmentState = {
  department: [],
  loading: false,
  createLoading: false,
  deleteLoading: false,
  error: null,
};

/* =========================
   Async Thunks
========================= */

// 🔹 Fetch Departments
export const fetchDepartments = createAsyncThunk(
  "department/fetchDepartments",
  async (_, thunkAPI) => {
    try {
      const response = await AxiosInstance.get(
        endPoints.doctor.departmentList, {
     headers: {
        "Cache-Control": "no-cache",
      },
     }
    );
      console.log("API Response for departments:", response.data);
      // Backend returns: { status, message, data }
      return response.data.data;
    } catch (error: any) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || "Failed to fetch departments"
      );
    }
  }
);

// Create Department
export const createDepartment = createAsyncThunk(
  "department/create",
  async (
    payload: { name: string; description: string },
    thunkAPI
  ) => {
    try {
      const response = await AxiosInstance.post(
        endPoints.doctor.department,
        payload
      );

      // Adjust based on backend response
      return response.data.department || response.data;
    } catch (error: any) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || "Failed to create department"
      );
    }
  }
);

// Delete Department

export const deleteDepartment = createAsyncThunk(
  "department/delete",
  async (id: string, thunkAPI) => {
    try {
      // Ensure the payload is exactly { id: "string" }
      const response = await AxiosInstance.post(`/admin/department/delete`, { 
        id: id 
      });

      return id; 
    } catch (error: any) {
      // If backend returns 401 for "Not Found", your interceptor might trigger.
      // We catch it here to handle it as a standard error.
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || "Delete failed"
      );
    }
  }
);


/* =========================
   Slice
========================= */

const departmentSlice = createSlice({
  name: "department",
  initialState,
  reducers: {},

  extraReducers: (builder) => {
    builder

      // Fetch
      .addCase(fetchDepartments.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchDepartments.fulfilled, (state, action) => {
        state.loading = false;
        state.department = action.payload;

        console.log("Fetched departments:", action.payload);
      })
      .addCase(fetchDepartments.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })

      // Create
      .addCase(createDepartment.pending, (state) => {
        state.createLoading = true;
        state.error = null;
      })
      .addCase(createDepartment.fulfilled, (state, action) => {
        state.createLoading = false;
         console.log("Department created:", action.payload);
        state.department.push(action.payload);
       
      })
      .addCase(createDepartment.rejected, (state, action) => {
        state.createLoading = false;
        state.error = action.payload as string;
      })

      // Delete
      .addCase(deleteDepartment.pending, (state) => {
        state.deleteLoading = true;
      })
      .addCase(deleteDepartment.fulfilled, (state, action) => {
        state.deleteLoading = false;
        state.department = state.department.filter(
          (dept) => dept._id !== action.payload
        );
      })
      .addCase(deleteDepartment.rejected, (state, action) => {
        state.deleteLoading = false;
        state.error = action.payload as string;
      });
  },
});

export default departmentSlice.reducer;