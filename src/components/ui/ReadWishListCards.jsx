import { BsCalendar2Check } from 'react-icons/bs';
import { IoBookOutline } from 'react-icons/io5';
import { LuUsers } from 'react-icons/lu';
import { Link } from 'react-router';

const ReadWishListCards = ({book}) => {
    return (
      <div className="m-5">
        <div className="card lg:card-side bg-base-100 border-2 border-gray-200">
          <figure className="bg-[#f3f3f3] p-5 m-5 rounded-xl">
            <img
              className="w-auto h-41 rounded-lg"
              src={book.image}
              alt={book.bookName}
            />
          </figure>
          <div className="card-body flex-wrap">
            <h2 className="card-title text-2xl font-bold">{book.bookName}</h2>
            <h2 className='text-base font-semibold text-gray-600'>By : {book.author}</h2>
            <div className="flex flex-wrap gap-3 m-2">
              <div className="badge font-semibold badge-soft badge-success">
                #{book.tags[0]}
              </div>
              <div className="badge font-semibold badge-soft badge-success">
                #{book.tags[1]}
              </div>
            </div>
            <div className='flex flex-wrap gap-5'>
                <h2 className='text-md font-semibold text-gray-500 flex gap-1'><BsCalendar2Check></BsCalendar2Check> Year of publishing: {book.yearOfPublishing}</h2>
                <h2 className='text-md font-semibold text-gray-500 flex gap-1'><LuUsers></LuUsers> Publisher: {book.publisher}</h2>
                <h2 className='text-md font-semibold text-gray-500 flex gap-1'><IoBookOutline></IoBookOutline> Pages: {book.totalPages}</h2>
            </div>
            <div className="divider"></div>
            <div className="flex flex-wrap justify-start items-center gap-5">
              <div className="badge badge-soft badge-info font-bold p-3">Category: {book.category}</div>
              <div className="badge badge-soft badge-warning font-bold p-3">Rating: {book.rating}</div>
              <Link to={`/bookdetails/${book.bookId}`} className="btn btn-soft btn-success h-6.5 p-3">View Details</Link>
            </div>
          </div>
        </div>
      </div>
    );
};

export default ReadWishListCards;