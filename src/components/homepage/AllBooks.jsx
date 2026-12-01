import { use } from "react";
import BookCards from "../ui/BookCards";

const booksPromise = fetch('/booksData.json').then((res) => res.json());
const AllBooks = () => {
    const books = use(booksPromise);
    return (
        <div className="my-15 space-y-10">
            <div>
                <h1 className="text-4xl font-bold text-center">BOOKS</h1>
            </div>
            <div className="grid grid-cols-1 justify-items-center md:grid-cols-2 lg:grid-cols-3 gap-10 lg:max-w-[90%] mx-auto">
                {
                    books.map((book) => {
                        return (<BookCards key={book.bookId} book={book}></BookCards>);
                    })
                }
            </div>
        </div>
    );
};

export default AllBooks;