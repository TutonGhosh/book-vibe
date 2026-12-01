import { createContext, useState } from "react";
import { toast } from "react-toastify";

export const BookContext = createContext();

const BookProvider = ({children}) => {

  const [readList, setReadList] = useState([]);
  const [wishList, setWishList] = useState([]);

  const handleWishList = (currentBook) => {
      const isExistInStoredBooks =  readList.find((book) => book.bookId === currentBook.bookId);
      if(isExistInStoredBooks)
      {
        toast.error("This Book Already Exist in Read List. You Can't Add to Wishlist.")
        return;
      }

      const isExistInWishList = wishList.find((book) => book.bookId === currentBook.bookId)
      if(isExistInWishList)
      {
        toast.error('This Book Already Exist in Wishlist');
      }
      else{
        setWishList([...wishList, currentBook]);
        toast.success(`${currentBook.bookName} is Added to Read List`)
      }
  }

  const handleReadList = (currentBook) => {
      const isBookExist = readList.find((book) => book.bookId === currentBook.bookId)
      if(isBookExist) {
        toast.error('This Book Already Exist in Read List.')
      }
      else {
        setReadList([...readList, currentBook]);
        toast.success(`${currentBook.bookName} is Added to Read List`)
      }
    }

    const data = {
      readList, setReadList, handleReadList,
      wishList, setWishList, handleWishList
    }
    return (
        <BookContext.Provider value={data}>
            {children}
        </BookContext.Provider>
    )
}

export default BookProvider;