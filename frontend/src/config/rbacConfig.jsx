import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Loading from "../components/loading/Loading";
import { toast } from "react-toastify";
import { authSvc } from "../pages/auth/auth.service";

const AllowedBy = ({ component, role }) => {
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    const checkLoginUser = async () => {
        try {
            const loggedInUserDetail = await authSvc.getLoggedInUserDetails();
            if (role.includes(loggedInUserDetail.data.role)) {
                setLoading(false);
            } else {
                setLoading(false);
                toast.warning("You do not have access to this page.");
                navigate("/" + loggedInUserDetail.data.role);
            }
        } catch (exception) {
            localStorage.clear();
            setLoading(false);
            toast.error("Error while accessing. Please login first.");
            navigate("/login");
        }
    };

    useEffect(() => {
        let token = localStorage.getItem("token") || null;
        if (token) {
            checkLoginUser();
        } else {
            toast.error("Please login first");
            navigate("/login");
        }
    }, []);

    return <>{loading ? <Loading /> : <>{component}</>}</>;
};

export default AllowedBy;
