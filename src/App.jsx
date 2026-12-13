import { lazy } from "react";
import {
  createBrowserRouter,
  createRoutesFromElements,
  Route,
  RouterProvider,
} from "react-router-dom";
import "./App.css";
import Layout from "./components/Layout";
import Home from "./pages/home/Index";
import NotFound from "./pages/NotFound";

const Contact = lazy(() => import("./pages/contact/Index"));
const Experience = lazy(() => import("./pages/experience/Index"));
const Projects = lazy(() => import("./pages/skillsProjects/Index"));
const ProjectDetail = lazy(
  () => import("./pages/skillsProjects/ProjectDetail"),
);

const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path="/" element={<Layout />}>
      <Route index element={<Home />} />
      <Route path="projects" element={<Projects />} />
      <Route path="project/:id" element={<ProjectDetail />} />
      <Route path="experience" element={<Experience />} />
      <Route path="contact" element={<Contact />} />
      <Route path="*" element={<NotFound />} />
    </Route>,
  ),
);

export default function App() {
  return <RouterProvider router={router} />;
}
