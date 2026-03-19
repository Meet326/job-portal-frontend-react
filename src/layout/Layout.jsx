import React from 'react'
import { useEffect } from 'react'
import { Outlet } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import Navbar from '../componets/Navbar'
import Footer from '../componets/Footer'
import { useLazyLoadUserQuery } from '../utils/authAPI'
import { LogoutUser } from '../store/authSlice'

function Layout() {

    const [loadUser, { error, isSuccess, data, isLoading }] = useLazyLoadUserQuery();
    const isAuthenticated = useSelector((state) => state.authSlice.isAuthenticated);
    const dispatch = useDispatch();
    const navigate = useNavigate();

    useEffect(() => {
        if (isAuthenticated) {
            loadUser();
        }
    }, [isAuthenticated, loadUser]);

    useEffect(() => {
        if (error?.status === 401 && isAuthenticated) {
            console.log("Unauthorized - forcing logout");
            dispatch(LogoutUser());
            navigate("/login");
        } else if (error) {
            console.error("Error loading user:", error);
        }
    }, [error, isAuthenticated, dispatch, navigate]);

    if (isLoading) {
        return <div className="flex items-center justify-center h-screen">Loading...</div>; // Loader until user fetches
    }

    return (
        <>
            <Navbar />
            <Outlet />
            <Footer />
        </>
    )
}

export default Layout