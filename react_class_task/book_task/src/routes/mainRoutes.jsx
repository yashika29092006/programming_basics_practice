import React from "react";
import MainLayout from "../layouts/MainLayout";
import Books from "../pages/Books";
import Create from "../pages/Create";
import ViewBook from "../pages/ViewBook";
import EditBook from "../pages/EditBook"

const mainRoutes = {
    path: "/",
    element: <MainLayout />,
    children: [
        {
            path: "books",
            element: <Books />,
        },
        {
            path: "create",
            element: <Create />,
        },
        {
            path: "books/:BookId",
            element: <ViewBook />
        },
        {
            path: "edit-book/:id",
            element :<EditBook/>
        }
    ],
}

export default mainRoutes;