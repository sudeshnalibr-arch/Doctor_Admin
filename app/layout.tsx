// src/app/layout.tsx
import { StoreProvider } from "@/redux/StoreProvider";
import { Toaster } from "react-hot-toast";
import GlobalLoading from "@/components/globalloading/GlobalLoading";
import "./globals.css";
import 'leaflet/dist/leaflet.css';

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased">
        <StoreProvider>
          <GlobalLoading/>
          {/* This is the global container for all toast messages */}
          <Toaster 
            position="top-right"
            reverseOrder={false}
            toastOptions={{
              // Global styles for all toasts
              duration: 4000,
              style: {
                background: '#c1c3c7', // Match your Dark Theme
                color: '#06139e',
                border: '1px solid rgba(44, 26, 210, 0.1)',
                padding: '16px',
                borderRadius: '12px',
                fontSize: '14px',
                fontWeight: 'bold',
              },
              success: {
                iconTheme: {
                  primary: '#3B82F6', // Blue-500
                  secondary: '#fff',
                },
              },
              error: {
                iconTheme: {
                  primary: '#EF4444', // Red-500
                  secondary: '#fff',
                },
              },
            }}
          />
          {children}
        </StoreProvider>
      </body>
    </html>
  );
}