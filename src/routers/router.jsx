import { createBrowserRouter, Navigate } from "react-router-dom";
import RootLayout from "../components/layout/RootLayout.jsx";
import HomePage from "../components/Home/HomePage.jsx";
import ProfilePage from "../components/Profile/ProfilePage.jsx";
import NewsListPage from "../components/News/NewsListPage.jsx";
import NewsDetailPage from "../components/News/NewsDetailPage.jsx";
import ContactPage from "../components/Contact/ContactPage.jsx";

import LoginPage from "../components/admin/LoginPage.jsx";
import AdminLayout from "../components/admin/AdminLayout.jsx";
import ProtectedRoute from "../components/admin/ProtectedRoute.jsx";
import DashboardPage from "../components/admin/DashboardPage.jsx";
import NewsManagePage from "../components/admin/NewsManagePage.jsx";
import NewsFormPage from "../components/admin/NewsFormPage.jsx";

const router = createBrowserRouter([
  // Public Routes (Web Profil)
  {
    path: "/",
    element: <RootLayout />,
    children: [
      {
        index: true,
        element: <HomePage />
      },
      {
        path: "profil",
        element: <ProfilePage />
      },
      {
        path: "berita",
        element: <NewsListPage />
      },
      {
        path: "berita/:id",
        element: <NewsDetailPage />
      },
      {
        path: "kontak",
        element: <ContactPage />
      }
    ]
  },
  
  // Admin Login Route
  {
    path: "/admin/login",
    element: <LoginPage />
  },

  // Protected Admin Routes
  {
    path: "/admin",
    element: (
      <ProtectedRoute>
        <AdminLayout />
      </ProtectedRoute>
    ),
    children: [
      {
        index: true,
        element: <Navigate to="/admin/dashboard" replace />
      },
      {
        path: "dashboard",
        element: <DashboardPage />
      },
      {
        path: "news",
        element: <NewsManagePage />
      },
      {
        path: "news/create",
        element: <NewsFormPage />
      },
      {
        path: "news/:id",
        element: <NewsFormPage />
      }
    ]
  },
  
  // Wildcard fallback redirecting to Home
  {
    path: "*",
    element: <Navigate to="/" replace />
  }
]);

export default router;