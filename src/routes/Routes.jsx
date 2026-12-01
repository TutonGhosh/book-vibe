import { createBrowserRouter } from "react-router";
import MainLayout from "../layout/mainlayout/MainLayout";
import Homepage from "../pages/homepage/Homepage";
import ListedBooks from "../pages/books/ListedBooks";
import ErrorPage from "../pages/errorpage/ErrorPage";
import BookDetails from "../pages/bookdetails/BookDetails";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: MainLayout,
    children: [
      {
        index: true,
        Component: Homepage
      },
      {
        path: "/books",
        Component: ListedBooks
      },
      {
        path: "/bookdetails/:bookId",
        Component: BookDetails,
        loader: () => fetch('/booksData.json')
      }
    ],
    errorElement: <ErrorPage></ErrorPage>

  },
]);