import { Link, useLocation } from "react-router-dom";

function Navbar() {
  const location = useLocation();

  const navItem = (path, label) => {
    const isActive = location.pathname === path;

    return (
      <Link
        to={path}
        className={`px-4 py-2 rounded-lg text-sm font-medium transition ${
          isActive
            ? "bg-blue-600 text-white"
            : "text-gray-600 hover:bg-gray-100"
        }`}
      >
        {label}
      </Link>
    );
  };

  return (
    <nav className="sticky top-0 z-50 bg-white shadow-md px-6 py-3 flex justify-between items-center">
      <Link to="/dashboard" className="text-xl font-bold text-blue-600">
        Deadline Guardian
      </Link>

      <div className="flex gap-3">
        {navItem("/dashboard", "Dashboard")}
        {navItem("/tasks", "Tasks")}
        {navItem("/add-task", "Add Task")}
      </div>
    </nav>
  );
}

export default Navbar;
