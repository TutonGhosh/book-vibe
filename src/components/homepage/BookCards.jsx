import { FaRegStar } from "react-icons/fa";
import { Link } from "react-router";

const BookCards = ({ book }) => {
  return (
    <div>
      <Link to={`/bookdetails/${book.bookId}`} className="card w-72 h-112.5 shadow-sm rounded-xl border-[#f3f3f3]">
        <figure className="bg-[#f3f3f3] p-5 m-5 rounded-xl">
          <img
            className="w-32.5 h-41 rounded-lg"
            src={book.image}
            alt={book.bookName}
          />
        </figure>
        <div className="card-body">
          <div className="flex gap-5 mt-0 mb-2">
            <div className="badge font-semibold badge-soft badge-accent">
              {book.tags[0]}
            </div>
            <div className="badge font-semibold badge-soft badge-accent">
              {book.tags[1]}
            </div>
          </div>
          <h2 className="card-title text-xl font-bold mt-0">{book.bookName}</h2>
          <p className="text-[15px] font-semibold text-gray-600">
            By: {book.author}
          </p>
          <div className="flex justify-between mt-2">
            <div className="badge font-semibold badge-soft badge-info">
              {book.category}
            </div>
            <div className="badge font-bold badge-soft badge-warning">
              {book.rating} <FaRegStar></FaRegStar>
            </div>
          </div>
        </div>
      </Link>
    </div>
  );
};

export default BookCards;
