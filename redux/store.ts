import { configureStore, combineReducers, UnknownAction } from '@reduxjs/toolkit';
import { 
  persistStore, 
  persistReducer,
  FLUSH,
  REHYDRATE,
  PAUSE,
  PERSIST,
  PURGE,
  REGISTER,
} from 'redux-persist';
import storage from 'redux-persist/lib/storage'; // defaults to localStorage for web
import authReducer from './slices/authSlice';
import doctorReducer from './slices/doctorSlice';
import departmentReducer from './slices/departmentSlice';
import appointmentReducer from './slices/appointmentSlice';

// 1. Combine all your reducers
const appReducer = combineReducers({
  auth: authReducer,
  doctor: doctorReducer,
  department: departmentReducer,
  appointments: appointmentReducer,
});

type AppState = ReturnType<typeof appReducer>;

// 2. Configuration for persistence
const persistConfig = {
  key: 'root',
  storage,
  whitelist: ['auth'], // ONLY persist the auth slice
};

const persistedReducer = persistReducer(persistConfig, appReducer);

/**
 * 4. THE GLOBAL RESET WRAPPER
 * This intercepts the logout action to clear the entire Redux state.
 */
const rootReducer = (state: AppState | undefined, action: UnknownAction) => {
  if (action.type === 'auth/logoutAdmin/fulfilled') {
    // Standard safety check for Next.js SSR
    if (typeof window !== 'undefined') {
      localStorage.removeItem('persist:root');
    }
    // Force reset of all slices
    state = undefined;
  }
  
  return persistedReducer(state as any, action);
};

// 3. Configure the store
export const store = configureStore({
  reducer: rootReducer as any,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        // Ignore redux-persist actions which use non-serializable values
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
    }),
  devTools: process.env.NODE_ENV !== 'production',
});

export const persistor = persistStore(store);

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;