import { Routes, Route } from "react-router-dom";

import Dashboard from "../pages/Dashboard";
import TaskListPage from "../pages/TaskListPage";
import AddTaskPage from "../pages/AddTaskPage";
import LandingPage from "../pages/LandingPage";
import AuthPage from "../pages/AuthPage";

import PrivateLayout from "../layouts/PrivateLayout";
import PublicLayout from "../layouts/PublicLayout";

function AppRoutes() {
  return (
    <Routes>

      {/* Public */}
      <Route element={<PublicLayout />}>
        <Route path="/" element={<LandingPage />} />
        <Route path="/auth" element={<AuthPage />} />
      </Route>

      {/* Private */}
      <Route element={<PrivateLayout />}>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/tasks" element={<TaskListPage />} />
        <Route path="/add-task" element={<AddTaskPage />} />
      </Route>

    </Routes>
  );
}

export default AppRoutes;
