import { Outlet } from "react-router";
import Navbar from "../../components/shared/navbar/Navbar";

const MainLayout = () => {
    return (
        <div className="max-w-6xl mx-auto p-2 libre-baskerville-font">
            <Navbar></Navbar>
            <Outlet></Outlet>
        </div>
    );
};

export default MainLayout;