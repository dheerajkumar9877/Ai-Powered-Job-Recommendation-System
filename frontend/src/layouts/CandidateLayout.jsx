import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import Footer from "../components/Footer";

export default function CandidateLayout({ children }) {
  return (
    <div>
      <Navbar />
      <div>
        <Sidebar />
        <main>{children || <Outlet />}</main>
      </div>
      <Footer />
    </div>
  );
}
