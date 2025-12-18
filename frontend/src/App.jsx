import React from "react";
import { Routes, Route } from "react-router-dom";

// Context
import { AuthProvider } from "./context/AuthContext";
import { ProgressProvider } from "./context/ProgressContext";

// Route helpers
import ProtectedRoute from "./components/ProtectedRoute";
import RoleBasedRoute from "./components/RoleBasedRoute";

// Pages (public & umum)
import LandingPage from "./pages/LandingPage";
import MaterialsPage from "./pages/MaterialsPage";
import ArticlesPage from "./pages/ArticlesPage";
import ForgotPasswordPage from "./pages/ForgotPasswordPage";
import ResetPasswordPage from "./pages/ResetPasswordPage";
import LoginPage from "./pages/LoginPage";
import SignUpPage from "./pages/SignUpPage";
import QuizPage from "./pages/QuizPage";
import QuizResultPage from "./pages/QuizResultPage";
import MaterialDetailPage from "./pages/MaterialDetailPage";
import ArticleDetailPage from "./pages/ArticleDetailPage";
import LeaderboardPage from "./pages/LeaderboardPage";
import ProfilePage from "./pages/ProfilePage";
import SettingsPage from "./pages/SettingsPage";
import UploadTugasPage from "./pages/UploadTugasPage";
import TestAnimationsPage from "./pages/TestAnimationsPage";
import QuizListPage from "./pages/QuizListPage";
import ForumPage from "./pages/ForumPage";

// Dashboards
import DashboardSiswa from "./pages/DashboardSiswa";
import DashboardGuru from "./pages/DashboardGuru";
import DashboardAdmin from "./pages/DashboardAdmin";

// Error components
import { Error404, Error403, Error500 } from "./components/ErrorStates";
import ErrorBoundary from "./components/ErrorBoundary";

function App() {
  return (
    <AuthProvider>
      <ProgressProvider>
        <ErrorBoundary>
          <Routes>
            {/* PUBLIC ROUTES */}
            <Route path="/" element={<LandingPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/signup" element={<SignUpPage />} />
            <Route path="/forgot-password" element={<ForgotPasswordPage />} />
            <Route path="/reset-password" element={<ResetPasswordPage />} />

            <Route path="/materi" element={<MaterialsPage />} />
            <Route path="/materi/:lessonId" element={<MaterialDetailPage />} />

            <Route path="/artikel" element={<ArticlesPage />} />
            <Route path="/artikel/:articleId" element={<ArticleDetailPage />} />

            {/* Quiz (bisa diakses dari daftar kuis) */}
            <Route path="/quiz-list" element={<QuizListPage />} />
            <Route path="/quiz/:quizId" element={<QuizPage />} />
            <Route
              path="/quiz/:quizId/result"
              element={<QuizResultPage />}
            />

            {/* Halaman testing animasi (dev only, tetap public) */}
            <Route
              path="/test-animations"
              element={<TestAnimationsPage />}
            />

            {/* PROTECTED ROUTES (butuh login) */}
            <Route
              path="/profile"
              element={
                <ProtectedRoute>
                  <ProfilePage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/settings"
              element={
                <ProtectedRoute>
                  <SettingsPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/upload-tugas"
              element={
                <ProtectedRoute>
                  <UploadTugasPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/leaderboard"
              element={
                <ProtectedRoute>
                  <LeaderboardPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/forum"
              element={
                <ProtectedRoute>
                  <ForumPage />
                </ProtectedRoute>
              }
            />

            {/* ROLE-BASED DASHBOARDS */}
            <Route
              path="/dashboard-siswa"
              element={
                <ProtectedRoute>
                  <RoleBasedRoute allowedRoles={["siswa"]}>
                    <DashboardSiswa />
                  </RoleBasedRoute>
                </ProtectedRoute>
              }
            />
            <Route
              path="/dashboard-guru"
              element={
                <ProtectedRoute>
                  <RoleBasedRoute allowedRoles={["guru"]}>
                    <DashboardGuru />
                  </RoleBasedRoute>
                </ProtectedRoute>
              }
            />
            <Route
              path="/dashboard-admin"
              element={
                <ProtectedRoute>
                  <RoleBasedRoute allowedRoles={["admin"]}>
                    <DashboardAdmin />
                  </RoleBasedRoute>
                </ProtectedRoute>
              }
            />

            {/* ERROR ROUTES */}
            <Route path="/403" element={<Error403 />} />
            <Route path="/500" element={<Error500 />} />
            <Route path="*" element={<Error404 />} />
          </Routes>
        </ErrorBoundary>
      </ProgressProvider>
    </AuthProvider>
  );
}

export default App;
