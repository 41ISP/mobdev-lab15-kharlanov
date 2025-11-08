import SignIn from "../pages/SignIn/SignIn";
import { createBrowserRouter } from "react-router-dom"
import SignUp from "../pages/SingUp/SignUp";
import Layout from "../pages/Layout/layout";

export const router = createBrowserRouter([ 
    {
        path: "/signin",
        element: <SignIn />,
    },
    {
        path: "/signup",
        element: <SignUp />
    },
    {
        path: "/layout",
        element: <Layout />,
        children: [
            
        ]
    }
])