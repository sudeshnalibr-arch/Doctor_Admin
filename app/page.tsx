import { redirect } from 'next/navigation';

export default function RootPage() {
  // Directly trigger the redirect to your login route
  redirect('/login');
  
  // This return is technically never reached, but required for the component structure
  return null;
}