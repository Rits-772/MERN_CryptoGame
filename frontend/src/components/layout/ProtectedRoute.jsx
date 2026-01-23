import React, { useEffect } from 'react';
import { Navigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { loadUser } from '../store/slices/authSlice';

const ProtectedRoute = ({ children }) => {
    const { isAuthenticated, loading, token } = useSelector((state) => state.auth);
    const dispatch = useDispatch();

    useEffect(() => {
        if (!isAuthenticated && token) {
            dispatch(loadUser());
        }
    }, [dispatch, isAuthenticated, token]);

    if (loading && token) {
        return (
            <div className="min-h-screen bg-background-dark flex items-center justify-center">
                <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
            </div>
        );
    }

    if (!isAuthenticated && !token) {
        return <Navigate to="/auth" replace />;
    }

    return children;
};

export default ProtectedRoute;
