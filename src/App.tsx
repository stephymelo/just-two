import { Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider, useAuth } from "./context/AuthContext";
import ProtectedRoute from "./components/ProtectedRoute";
import LoginPage from "./pages/LoginPage";
import AvatarEditorPage from "./pages/AvatarEditorPage";
import HomePage from "./pages/HomePage";
import JournalPage from "./pages/JournalPage";
import PostcardsPage from "./pages/PostcardsPage";
import MailPage from "./pages/MailPage";

function AppRoutes() {
  const { currentUserId } = useAuth();

  return (
    <Routes>
      <Route
        path="/login"
        element={currentUserId ? <Navigate to="/" replace /> : <LoginPage />}
      />
      <Route element={<ProtectedRoute requireAvatar={false} />}>
        <Route path="/avatar" element={<AvatarEditorPage />} />
      </Route>
      <Route element={<ProtectedRoute />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/journal" element={<JournalPage />} />
        <Route path="/postcards" element={<PostcardsPage />} />
        <Route path="/mail" element={<MailPage />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppRoutes />
    </AuthProvider>
  );
}
