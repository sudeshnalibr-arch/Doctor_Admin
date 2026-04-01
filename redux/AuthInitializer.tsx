"use client";

import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { refreshAdminToken } from "./slices/authSlice";
import { AppDispatch } from "./store";
import GlobalLoading from "@/components/globalloading/GlobalLoading";

export const AuthInitializer = ({ children }: { children: React.ReactNode }) => {
  const dispatch = useDispatch<AppDispatch>();
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    const initAuth = async () => {
      try {
        // Silent attempt to refresh token on page load/refresh
        await dispatch(refreshAdminToken()).unwrap();
      } catch (err) {
        // If it fails, they'll just be redirected by your Middleware
        console.log("No active session to restore.");
      } finally {
        setIsReady(true);
      }
    };

    initAuth();
  }, [dispatch]);

  // Optionally show your GlobalLoading until the first refresh check finishes
  if (!isReady) return <GlobalLoading />;

  return <>{children}</>;
};