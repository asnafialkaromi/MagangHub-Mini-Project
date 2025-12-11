import { Outlet } from "react-router";

export default function MainLayout() {
  return (
    <div className="w-screen min-h-screen bg-gray-100 flex flex-col items-center">
      <div className="w-full max-w-7xl">
        <Outlet />
      </div>
    </div>
  );
}
