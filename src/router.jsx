import App from "./App";
import { createBrowserRouter } from "react-router-dom";
import HomePage from "../src/components/pages/Home/HomePage";
import AboutPage from "../src/components/pages/AboutPage";
import ProjectsPage from "../src/components/pages/Projects/ProjectsPage";
import AccountPage from "../src/components/pages/Account/AccountPage";
import ServicesPage from "../src/components/pages/ServicesPage";
import ContactPage from "../src/components/pages/ContactPage";
import ErrorPage from "../src/components/pages/ErrorPage";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    errorElement: <ErrorPage />,
    children: [
      {
        index: true,
        element: <HomePage />,
      },
      { path: "about", element: <AboutPage /> },
      { path: "projects", element: <ProjectsPage /> },
      { path: "account", element: <AccountPage /> },
      { path: "services", element: <ServicesPage /> },
      { path: "contact", element: <ContactPage /> },
    ],
  },
]);

console.log("Router Config loaded", router);

export default router;
