import { useContext } from "react";
import { BookContext } from "../../context/BookContext";

const Books = () => {
    const {readList, wishList} = useContext(BookContext);
    console.log("Readlist: ", readList)
    console.log("Wishlist: ", wishList)
    return (
        <div>
            <h1>Listed Books</h1>
            <ul>
                <li>Read List: {readList.length}</li>
                <li>Wish List: {wishList.length}</li>
            </ul>
        </div>
    );
};

export default Books;