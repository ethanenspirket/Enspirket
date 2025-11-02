export default function AdminLayout({ children }: { children: React.ReactNode }) {
  // Base admin layout without auth guard; protected routes use (protected)/layout
  return children;
}


