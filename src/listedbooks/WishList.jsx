import { useContext } from 'react';
import ReadWishListCards from '../components/ui/ReadWishListCards';
import { BookContext } from '../context/BookContext';

const WishList = () => {
    const {wishList} = useContext(BookContext);

    if(wishList.length == 0)
    {
        return(
             <div className="bg-[#f3f3f3] p-10 rounded-2xl mt-10">
                <h1 className="text-2xl font-black text-center">No Data Found in Wish List.</h1>
            </div>
        )
    }

    return (
        <div className='mt-5'>
            <h1 className='text-xl md:text-2xl font-bold'>WishList</h1>
            <div>
                {
                    wishList.map((book, index) => <ReadWishListCards key={index} book={book}></ReadWishListCards>)
                }
            </div>
        </div>
    );
};

export default WishList;