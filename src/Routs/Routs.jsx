import { createBrowserRouter } from "react-router";
import Roots from "../Pages/Roots/Roots";
import Home from "../Pages/Home";
import ErrorPage from "../Pages/Errorpage/ErrorPage";
import BookDetails from "../Pages/BookDetails/BookDetails";
import ReadList from "../Pages/ReadList/ReadList";

export const router = createBrowserRouter([
    {
        path:"/",
        Component: Roots,
        errorElement: <ErrorPage></ErrorPage>,
        children:[
            {
                index: true,
                path:'/',
                loader: ()=>fetch('booksData.json'),
                Component: Home,
            },
            {
                path:'readList',
                loader: ()=>fetch('booksData.json'),
                Component: ReadList
            },
            {
                path: '/bookDetails/:id',
                loader: ()=>fetch('booksData.json'),
                Component: BookDetails
            }
        ]


    }
])