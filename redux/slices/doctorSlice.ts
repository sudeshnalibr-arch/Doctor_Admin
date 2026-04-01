import { createSlice, createAsyncThunk, PayloadAction } from "@reduxjs/toolkit";
import { AxiosInstance } from "@/api/axios/axios";
import { toast } from "react-hot-toast";

/* =========================
   Interfaces
========================= */

export interface Slot {
  _id?: string; // Backend often returns an ID for the slot object
  date: string; // "2026-03-17" or an ISO string
  time: string;
}

export interface Doctor {
  _id: string;
  name: string;
  specialization: string;
  fees: string;

  departmentId?: string; 
  department?: {
    _id: string;
    name: string;
    description?: string;
  } | string;

  experience?: number;
  status?: "Active" | "Inactive"; 
  image?: string;

  availableSlots: Slot[]; 
}


interface DoctorState {
  doctors: Doctor[];
  total: number; 
  loading: boolean;
  error: string | null;

  page: number;
  limit: number;

  selectedDoctor: Doctor | null;
  selectedDepartmentId: string | null;

  filters: {
    department: string;
    search: string;
    status: string;
  };

  departments: any[];
  departmentsLoading: boolean;
  totalPages: number; // store total pages from API

  // Add this to store counts per ID
  departmentTotals:  Record<string, number>;
}

export interface DoctorPayload {
  name: string;
  specialization: string;
  fees: string;
  departmentId: string;
  availableSlots: {
    date: string;
    time: string;
  }[];
}

/* =========================
   Initial State
========================= */

const initialState: DoctorState = {
  doctors: [],
  total: 0,
  loading: false,
  error: null,

  page: 1,
  limit: 5,

  selectedDoctor: null,
  selectedDepartmentId: null,

  filters: {
    department: "",
    search: "",
    status: "",
  },

  departments: [],
  departmentsLoading: false,
  totalPages: 0,

  // Add this to store counts per ID
  departmentTotals: {},
};

/* =========================
   Async Thunks
========================= */

// Add Doctor
export const addDoctor = createAsyncThunk(
  "doctor/add",
  async (payload: DoctorPayload, thunkAPI) => {
    try {
      const response = await AxiosInstance.post("/admin/doctor/create", payload);
      // toast.success("Doctor created successfully 🩺");
      return response.data;
    } catch (error: any) {
      toast.error("Failed to add doctor");
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || "Failed to add doctor"
      );
    }
  }
);

// Fetch Doctors
export const fetchDoctors = createAsyncThunk(
  "doctor/fetch",
  async ({ page, limit, department, search, status }: any, thunkAPI) => {
    try {
      const res = await AxiosInstance.get("/admin/doctor/list", {
        params: {
          page: Number(page),
          limit: Number(limit),
          department,
          search,
          status,
        },
      });

      console.log("Fetched doctors API response:", res.data); // Log response to see structure
      return res.data;
    } catch (error: any) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || "Failed to fetch doctors"
      );
    }
  }
);

// 🔹 Fetch Doctor By ID
export const fetchDoctorById = createAsyncThunk(
  "doctor/fetchById",
  async (id: string, thunkAPI) => {
    try {
      const res = await AxiosInstance.get(`/admin/doctor/details/${id}`);
      toast.success("Doctor details fetched successfully 🩺");
      return res.data;
    } catch (error: any) {
      toast.error("Failed to fetch doctor details");
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || "Failed to fetch doctor"
      );
    }
  }
);


// Delete Doctor 
export const deleteDoctor = createAsyncThunk(
  "doctor/delete",
  async (id: string, thunkAPI) => {
    try {
      // Changed: Send { id } in the body instead of the URL string
      const response = await AxiosInstance.post("/admin/doctor/delete", { id });
      
      if (response.data.status) {
        toast.success("Doctor data deleted successfully");
        return id; 
      } else {
        return thunkAPI.rejectWithValue(response.data.message);
      }
    } catch (error: any) {
      toast.error(error.response?.data?.message || "Failed to delete doctor");
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || "Failed to delete doctor"
      );
    }
  }
);

// update Doctor
export const updateDoctor = createAsyncThunk(
  "doctor/update",
  async (payload: DoctorPayload & { _id: string }, thunkAPI) => {
    try {
      const response = await AxiosInstance.post("/admin/doctor/update", payload);
      
      return response.data.data; // Ensure this returns the updated doctor object
    } catch (error: any) {
      toast.error("Failed to update doctor");
      console.log("SERVER ERROR DATA:", error.response?.data);
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || "Failed to update doctor"
      );
    }
  }
);

// 🔹 Fetch Departments
export const fetchDepartments = createAsyncThunk(
  "doctor/fetchDepartments",
  async (_, thunkAPI) => {
    try {
      const response = await AxiosInstance.get("/admin/departments/list");
      // toast.success("Departments fetched successfully 🩺"); 
      return response.data.data;
    } catch (error: any) {
      toast.error("Failed to fetch departments");
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || "Failed to fetch departments"
      );
    }
  }
);

// 🔹 Fetch Doctors By Department
export const fetchDoctorsByDepartment = createAsyncThunk(
  "doctor/fetchByDepartment",
  async (
    { departmentId, page, limit }: { departmentId: string; page: number; limit: number },
    thunkAPI
  ) => {
    try {
      const response = await AxiosInstance.get(
        `/admin/departments/${departmentId}/doctors`,
        { params: { page, limit } }
      );
      // toast.success("Doctors fetched successfully 🩺");
      return response.data;
    } catch (error: any) {
      toast.error("Failed to fetch doctors");
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || "Failed to fetch doctors"
      );
    }
  }
);



/* =========================
   Slice
========================= */

const doctorSlice = createSlice({
  name: "doctor",
  initialState,

  reducers: {
    setPage: (state, action: PayloadAction<number>) => {
      state.page = action.payload;
    },
    setDepartmentFilter: (state, action: PayloadAction<string>) => {
      state.filters.department = action.payload;
      state.page = 1; // Reset to first page when filter changes
    },
    setSearchFilter: (state, action: PayloadAction<string>) => {
      state.filters.search = action.payload;
      state.page = 1; // Reset to first page when filter changes
    },
    setStatusFilter: (state, action: PayloadAction<string>) => {
      state.filters.status = action.payload;
      state.page = 1; // Reset to first page when filter changes
    },
    setSelectedDepartment: (state, action: PayloadAction<string | null>) => {
      state.selectedDepartmentId = action.payload;
      state.page = 1; // Reset to first page when department selection changes
    },
    clearSelectedDoctor: (state) => {
      state.selectedDoctor = null;
    },
  },

  extraReducers: (builder) => {
    builder
      // Fetch doctors
      .addCase(fetchDoctors.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
     
      .addCase(fetchDoctors.fulfilled, (state, action) => {
            state.loading = false;
          // map the data to keep the slots array alive
          state.doctors = Array.isArray(action.payload?.data)
          ? action.payload.data.map((doc: any) => ({
          ...doc,
        // If availableSlots is missing from this specific API call, 
          availableSlots: doc.availableSlots || [] 
          }))
          : [];
          state.total = action.payload?.totalItems ?? 0;
          state.totalPages = action.payload?.totalPages ?? 0;
          console.log("fetched Doctors", action.payload)
      })
      
      .addCase(fetchDoctors.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })

      // Add doctor
      .addCase(addDoctor.pending, (state) => {
        state.loading = true;
      })
      .addCase(addDoctor.fulfilled, (state, action) => {
        state.loading = false;
        if (action.payload?.data) {
          
          state.total = state.total + 1; // Increment total as a new doctor was added
          
        }
      })
      .addCase(addDoctor.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })

      // Delete doctor
      .addCase(deleteDoctor.fulfilled, (state, action) => {
        state.doctors = state.doctors.filter((doc) => doc._id !== action.payload);
        state.total = state.total > 0 ? state.total - 1 : 0; // Decrement total
       
      })
      .addCase(deleteDoctor.rejected, (state, action) => {
        state.error = action.payload as string;
      })

      // Update
      .addCase(updateDoctor.fulfilled, (state, action) => {
        const updatedDoctor = action.payload;
        const index = state.doctors.findIndex((doc) => doc._id === updatedDoctor._id);
        if (index !== -1) {
          state.doctors[index] = updatedDoctor;
        }
        
        // If we are in .fulfilled, the server already sent a 200/201 OK.
      if (updatedDoctor && updatedDoctor._id) {
        console.log("doctor updated successfully")
        toast.success("Doctor updated successfully 🩺");
      }
        
      })
      .addCase(updateDoctor.rejected, (state, action) => {
        state.error = action.payload as string;
      })

      // Fetch by ID
      .addCase(fetchDoctorById.fulfilled, (state, action) => {
        state.selectedDoctor = action.payload?.data ?? null;
      })
      .addCase(fetchDoctorById.rejected, (state, action) => {
        state.error = action.payload as string;
      })

      // Departments
      .addCase(fetchDepartments.pending, (state) => {
        state.departmentsLoading = true;
      })
      .addCase(fetchDepartments.fulfilled, (state, action) => {
        state.departmentsLoading = false;
        state.departments = action.payload;
        console.log("Departments fetched:", action.payload);
      })
      .addCase(fetchDepartments.rejected, (state) => {
        state.departmentsLoading = false;
      })

      // Fetch by department
.addCase(fetchDoctorsByDepartment.pending, (state) => {
  state.loading = true;
  state.error = null;
})
.addCase(fetchDoctorsByDepartment.fulfilled, (state, action) => {
  state.loading = false;
  
  /**
   * IMPORTANT: 
   * If action.meta.arg.limit is 1, it means we are just fetching the 
   * count for a DeptCard. In this case, we DO NOT want to overwrite 
   * state.doctors or state.total because it will clear our main table.
   */
  if (action.meta.arg.limit > 1) {
    state.doctors = Array.isArray(action.payload?.data) ? action.payload.data : [];
    state.total = action.payload?.count ?? 0;
    
    // Calculate totalPages accurately
    if (action.payload?.totalPages) {
      state.totalPages = action.payload.totalPages;
    } else {
      state.totalPages = Math.ceil((action.payload?.count ?? 0) / (action.meta.arg.limit || state.limit));
    }
  }
  
})

// .addCase(fetchDoctorsByDepartment.fulfilled, (state, action) => {
//   state.loading = false;
  
//   // Extract the count from the payload
//   const count = action.payload?.count ?? 0;
//   const deptId = action.meta.arg.departmentId;

//   // ALWAYS update the specific department total in our lookup table
//   if (deptId) {
//     state.departmentTotals[deptId] = count;
//   }

//   // Only update the main list/table if we aren't doing a "count-only" fetch
//   if (action.meta.arg.limit > 1) {
//     state.doctors = Array.isArray(action.payload?.data) ? action.payload.data : [];
//     state.total = count;
    
//     if (action.payload?.totalPages) {
//       state.totalPages = action.payload.totalPages;
//     } else {
//       state.totalPages = Math.ceil(count / (action.meta.arg.limit || 10));
//     }
//   }
// })
.addCase(fetchDoctorsByDepartment.rejected, (state, action) => {
  state.loading = false;
  // We only set the global error if this was a primary fetch (limit > 1)
  if (action.meta.arg.limit > 1) {
    state.error = action.payload as string;
  }
});
      
  },
});

export const {
  setPage,
  setDepartmentFilter,
  setSearchFilter,
  setSelectedDepartment,
  setStatusFilter,
  clearSelectedDoctor,
} = doctorSlice.actions;

export default doctorSlice.reducer;
