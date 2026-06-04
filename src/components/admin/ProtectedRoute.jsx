import { Navigate } from "react-router-dom";
import { useAuth } from "../../contexts/AuthContext";

export default function ProtectedRoute({ children }) {
  const { currentUser, loading } = useAuth();
  
  // Also check if demo bypass token exists
  const isDemoActive = localStorage.getItem("mtsn_admin_demo") === "true";

  if (loading && !isDemoActive) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-slate-950 text-white">
        <div className="animate-spin rounded-full h-12 w-12 border-t-4 border-emerald-500 border-opacity-70 mb-4"></div>
        <p className="text-slate-400 animate-pulse text-sm">Memuat data...</p>
      </div>
    );
  }

  // Authorize if logged in with Firebase OR if demo bypass is enabled
  if (!currentUser && !isDemoActive) {
    return <Navigate to="/admin/login" replace />;
  }

  return children;
}
