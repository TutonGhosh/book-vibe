import { FaRegStar } from 'react-icons/fa';
import { useLoaderData, useParams } from 'react-router';

const BookDetails = () => {
    const {bookId} = useParams();
    console.log(bookId)

    const books = useLoaderData();
    const expectedBook = books.find((book) => book.bookId == bookId)
    console.log(expectedBook)
    return (
      <div className='mt-33 lg:mt-15 w-[90%] mx-auto'>
        <div className="card lg:card-side border-0 w-full">
          <figure className='bg-[#f3f3f3] p-5 md:p-15 rounded-xl w-full'>
            <img className='h-50 md:h-100 lg:w-full lg:h-auto rounded-xl' src={expectedBook.image} alt="Album"/>
          </figure>
          <div className="card-body lg:pt-0 lg:pl-10 w-full">
            <h2 className="card-title text-3xl font-bold">{expectedBook.bookName}</h2>
            <h1 className='text-gray-500 text-lg font-black'>By : {expectedBook.author}</h1>
            <div className="divider m-0"></div>
            <h1 className='text-lg font-black'>{expectedBook.category}</h1>
            <div className="divider m-0"></div>
            <h1 className='text-gray-500 h-auto'><b className='text-black text-[18px] font-black'>Review : </b> {expectedBook.review}</h1>
            <h1 className='mt-5 mb-3 flex flex-wrap gap-2'>
                <span className='md:text-[15px] font-black'>Tag</span>
                <span className='ml-2 md:ml-5 md:p-3 badge font-bold badge-soft badge-success'>#{expectedBook.tags[0]}</span>
                <span className='ml-0.5 md:ml-2 md:p-3 badge font-bold badge-soft badge-success'>#{expectedBook.tags[1]}</span>
            </h1>
            <div className="divider m-0"></div>
            <div className='text-gray-600 md:text-[18px] space-y-3'>
                <h1>Number of pages : <span className='text-black'>{expectedBook.totalPages}</span></h1>
                <h1>Publisher : <span className='text-black'>{expectedBook.publisher}</span></h1>
                <h1>Year of publishing : <span className='text-black'>{expectedBook.yearOfPublishing}</span></h1>
                <h1>Rating : <span className='text-black'>{expectedBook.rating}</span></h1>
            </div>
            <div className="card-actions justify-start mt-5">
              <button className="btn btn-outline border-2 border-gray-400 text-gray-700">Read</button>
              <button className="btn btn-info shadow-none border-0 text-white">Wishlist</button>
            </div>
          </div>
        </div>
      </div>
    );
};

export default BookDetails;