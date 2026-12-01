import { useContext } from 'react';
import { BookContext } from '../context/BookContext';
import ReadWishListCards from '../components/ui/ReadWishListCards';

const ReadList = () => {
    const {readList} = useContext(BookContext);

    if(readList.length == 0)
    {
        return(
             <div className="bg-[#f3f3f3] p-10 rounded-2xl mt-10">
                <h1 className="text-2xl font-black text-center">No Data Found in Read List.</h1>
            </div>
        )
    }

    return (
        <div className='mt-5'>
            <h1 className='text-xl md:text-2xl font-bold'>ReadList</h1>
            <div>
                {
                    readList.map((book, index) => <ReadWishListCards key={index} book={book}></ReadWishListCards>)
                }
            </div>
        </div>
    );
};

export default ReadList;