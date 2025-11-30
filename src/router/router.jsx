import { createBrowserRouter } from "react-router";
import MainLayout from "../Layout/MainLayout";
import Home from "../pages/Home";
import AddTask from "../pages/AddTask";
import AllTasks from "../pages/AllTasks";
import EditTask from "../pages/EditTask";

export const router = createBrowserRouter([
    {
        path: "/",
        Component: MainLayout,
        children: [
            {
                index: true,
                element: <Home/>
            },
            {
                path: 'add-task',
                element: <AddTask/>
            },
            {
                path: 'tasks',
                element: <AllTasks/>
            },
            {
                path: 'edit-task/:id',
                element: <EditTask/>
            },

        ]
    },
]);