import { createBrowserRouter } from "react-router";
import Layout from "@/components/layout/Layout/Layout";
import Home from "@/pages/Home/Home";
import About from "@/pages/About/About";
import Services from "@/pages/Services/Services";
import Portfolio from "@/pages/Portfolio/Portfolio";
import Blog from "@/pages/Blog/Blog";
import BlogPost from "@/pages/BlogPost/BlogPost";
import Contact from "@/pages/Contact/Contact";
import NotFound from "@/pages/NotFound/NotFound";


const page = (loader) => async () => ({ Component: (await loader()).default });

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      { index: true, lazy: page(() => import("@/pages/Home/Home")) },
      { path: "about", lazy: page(() => import("@/pages/About/About")) },
      {
        path: "services",
        lazy: page(() => import("@/pages/Services/Services")),
      },
      {
        path: "portfolio",
        lazy: page(() => import("@/pages/Portfolio/Portfolio")),
      },
      { path: "blog", lazy: page(() => import("@/pages/Blog/Blog")) },
      {
        path: "blog/:slug",
        lazy: page(() => import("@/pages/BlogPost/BlogPost")),
      },
      { path: "contact", lazy: page(() => import("@/pages/Contact/Contact")) },
      { path: "*", lazy: page(() => import("@/pages/NotFound/NotFound")) },
    ],
  },
]);
