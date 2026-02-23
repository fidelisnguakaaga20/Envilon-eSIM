import {
  createBrowserRouter,
  RouterProvider,
  Outlet,
  ScrollRestoration,
  Navigate,
} from "react-router-dom";
import BackgroundLayout from "./layouts/BackgroundLayout";
import Home from "./pages/home";
import SignUp from "./pages/signup";
import Login from "./pages/login";
import ForgotPassword from "./pages/forgot-password";
import CreatePassword from "./pages/create-password";
import VerifyOTP from "./pages/verify-otp";
import Success from "./pages/success";
import OverviewPage from "./pages/profile/[userId]/overview";
import OrdersPage from "./pages/profile/[userId]/order-history";
import DevicesPage from "./pages/profile/[userId]/devices";
import SettingsPage from "./pages/profile/[userId]/settings";
import SecurityPage from "./pages/profile/[userId]/security";
import ProfileLayout from "./layouts/ProfileLayout";
import Notification from "./pages/profile/[userId]/notification";
import About from "./pages/about";
import Contact from "./pages/contact";
import Partnership from "./pages/partnership";
import PrivacyPolicy from "./pages/privacy-policy";
import TermsOfService from "./pages/terms-of-service";
import CookiePolicy from "./pages/cookie-policy";
import DeviceCompatibility from "./pages/device-compatibility";
import HelpCenter from "./pages/help-center";
import ArticlePage from "./pages/help-center/ArticlePage";
import Destination from "./pages/destination";
import Destinations from "./pages/destination/Destinations";
import ScrollToTop from "./components/ScrollToTop";
import Business from "./pages/business";
import { Toaster } from "react-hot-toast";
import Checkout from "./pages/destination/Checkout";

import { useEffect } from "react";
import { useDispatch } from "react-redux";
import type { AppDispatch } from "./store";
import { setUser } from "./redux/userSlice";

const AppLayout = () => (
  <BackgroundLayout>
    <ScrollToTop />
    <ScrollRestoration />
    <Outlet />
    <Toaster
      position="top-right"
      toastOptions={{
        style: {
          background: "#000000",
          color: "#ffffff",
        },
      }}
    />
  </BackgroundLayout>
);

const PlainLayout = () => (
  <>
    <ScrollToTop />
    <ScrollRestoration />
    <Outlet />
    <Toaster
      position="bottom-right"
      toastOptions={{
        style: {
          background: "#000000",
          color: "#ffffff",
        },
      }}
    />
  </>
);

/* ---------------------------------------------
   Auth helpers (logic-only)
---------------------------------------------- */
function parseJwt(token: string): any | null {
  try {
    const base64Url = token.split(".")[1];
    if (!base64Url) return null;
    const base64 = base64Url.replace(/-/g, "+").replace(/_/g, "/");
    const jsonPayload = decodeURIComponent(
      atob(base64)
        .split("")
        .map((c) => `%${("00" + c.charCodeAt(0).toString(16)).slice(-2)}`)
        .join("")
    );
    return JSON.parse(jsonPayload);
  } catch {
    return null;
  }
}

const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const token = localStorage.getItem("token");
  if (!token) return <Navigate to="/login" replace />;
  return <>{children}</>;
};

const router = createBrowserRouter([
  {
    path: "/",
    element: <AppLayout />,
    children: [
      { index: true, element: <Home /> },
      { path: "destination", element: <Destination /> },
      { path: "/destination/:slug", element: <Destinations /> },
      { path: "about", element: <About /> },
      { path: "partnership", element: <Partnership /> },
      { path: "contact", element: <Contact /> },
      { path: "privacy-policy", element: <PrivacyPolicy /> },
      { path: "terms-of-service", element: <TermsOfService /> },
      { path: "cookie-policy", element: <CookiePolicy /> },
      { path: "device-compatibility", element: <DeviceCompatibility /> },
      { path: "business", element: <Business /> },
      { path: "help-center", element: <HelpCenter /> },
      { path: "help-center/articles/:id", element: <ArticlePage /> },
      { path: "help-center/category/:categoryId", element: <ArticlePage /> },
    ],
  },
  {
    path: "/",
    element: <PlainLayout />,
    children: [
      { path: "signup", element: <SignUp /> },
      { path: "login", element: <Login /> },
      { path: "forgot-password", element: <ForgotPassword /> },
      { path: "verify-otp", element: <VerifyOTP /> },
      { path: "create-password", element: <CreatePassword /> },
      { path: "success", element: <Success /> },
      { path: "/checkout/:slug", element: <Checkout /> },

      {
        path: "profile/:userId",
        element: (
          <ProtectedRoute>
            <ProfileLayout />
          </ProtectedRoute>
        ),
        children: [
          { index: true, element: <OverviewPage /> },
          { path: "overview", element: <OverviewPage /> },
          { path: "order-history", element: <OrdersPage /> },
          { path: "devices", element: <DevicesPage /> },
          { path: "setting", element: <SettingsPage /> },
          { path: "security", element: <SecurityPage /> },
          { path: "notification", element: <Notification /> },
        ],
      },
    ],
  },
]);

function App() {
  const dispatch = useDispatch<AppDispatch>();

  // Bootstrap user from JWT on refresh (no backend endpoint needed)
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) return;

    const payload = parseJwt(token);
    if (!payload) return;

    dispatch(
      setUser({
        id: payload.userId || null,
        firstName: payload.first_name || "",
        lastName: payload.last_name || "",
        email: payload.email || "",
        phoneNumber: "",
        gender: "Male",
        timezone: "",
        language: "",
        currency: "",
        avatar: "",
      })
    );
  }, [dispatch]);

  return <RouterProvider router={router} />;
}

export default App;