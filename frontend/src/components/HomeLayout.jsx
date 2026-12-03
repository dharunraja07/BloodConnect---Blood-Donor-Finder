import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";

const HomeLayout = () => (
  <>
    <Navbar />
    <Outlet />
  </>
);

export default HomeLayout;
