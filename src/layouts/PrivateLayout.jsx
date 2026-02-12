import Navbar from "../components/layout/Navbar";
import { Outlet } from "react-router-dom";

function PrivateLayout() {
  return (
    <>
      <Navbar />
      <div className="p-6">
        <Outlet />
      </div>
    </>
  );
}

export default PrivateLayout;
