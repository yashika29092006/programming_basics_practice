import React from 'react';
import { Navigate } from 'react-router-dom';//instead of usenavigate
function ProtectedRoute({children}) {
    const token = window.localStorage.getItem("token");
    if (token) return <div>{children}</div>
    if (token === undefined) return <Navigate replace="/" />;

}
export default ProtectedRoute;