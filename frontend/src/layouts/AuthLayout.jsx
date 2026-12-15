import { Outlet } from "react-router-dom";

export default function AuthLayout({ children }) {
  return (
    <div>
      <main>{children || <Outlet />}</main>
    </div>
  );
}
