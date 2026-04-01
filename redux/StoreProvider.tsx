"use client";

import React from "react";
import { Provider } from "react-redux";
import { PersistGate } from "redux-persist/integration/react";
import { AuthInitializer } from "./AuthInitializer";
import { store, persistor } from "./store";

export const StoreProvider = ({ children }: { children: React.ReactNode }) => {
  return (
    <Provider store={store}>
      {/* Loading={null} means show nothing until state is ready. 
          */}
      <PersistGate loading={null} persistor={persistor}>
        <AuthInitializer>
           {children}
        </AuthInitializer>
      </PersistGate>
    </Provider>
  );
};