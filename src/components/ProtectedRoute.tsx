import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useUserProfile } from "../hooks/useUserProfile";

interface Props {
  requireAvatar?: boolean;
}

export default function ProtectedRoute({ requireAvatar = true }: Props) {
  const { currentUserId } = useAuth();
  const { profile, loading } = useUserProfile(currentUserId);

  if (!currentUserId) return <Navigate to="/login" replace />;
  if (loading) return null;
  if (requireAvatar && profile && !profile.avatarSetupComplete) {
    return <Navigate to="/avatar" replace />;
  }

  return <Outlet />;
}
