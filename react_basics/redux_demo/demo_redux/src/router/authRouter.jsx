import AuthLayout from "../layout/authLayout";

const authRouter = {
    path: '/',
    element: <authLayout />,
    children: [
        {
            path: "/",
            element:<div>Login</div>
        },
        {
            path: '/register',
            element:<div>register</div>
        },
        {
            path: '/forgot-password',
            element:<div>forgot Password</div>
        }
    ]
}

export default authRouter;