import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Homepage from "./page/Homepage.jsx";
import SinglePostpage from "./page/SinglePostPage.jsx";
import Registerpage from "./page/Registerpage.jsx";
import PostListpage from "./page/PostlistPage.js";
import Write from "./page/Write.jsx";
import Loginpage from "./page/LoginPage.jsx";
import MainLayout from "./components/layout/MainLayout.jsx";
import { ClerkProvider } from "@clerk/clerk-react";

const router = createBrowserRouter([
  {
    element: <MainLayout />,
    children: [
      {
        path: "/",
        element: <Homepage />,
      },
      {
        path: "/login",
        element: <Loginpage />,
      },
      {
        path: "/register",
        element: <Registerpage />,
      },
      {
        path: "/postlist",
        element: <PostListpage />,
      },
      {
        path: "/:slug",
        element: <SinglePostpage />,
      },
      {
        path: "/write",
        element: <Write />,
      },
    ],
  },
]);

const PUBLISHABLE_KEY = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY;

if (!PUBLISHABLE_KEY) {
  throw new Error("Missing Publishable Key");
}

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <ClerkProvider publishableKey={PUBLISHABLE_KEY}>
      <RouterProvider router={router} />
    </ClerkProvider>
  </StrictMode>,
);
