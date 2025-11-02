export default function AdminLoginLayout({ children }: { children: React.ReactNode }) {
  // Override parent admin layout for the login route to avoid session guard
  return children;
}


