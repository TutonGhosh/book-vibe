import { NavLink } from "react-router";

const Navbar = () => {
    const links = (
        <>
            <li><NavLink to="/" className={({isActive}) => isActive ? 'btn text-lg text-[#23BE0A] font-semibold bg-white border-2 border-[#23BE0A] rounded-lg' : 'text-lg font-medium'}>Home</NavLink></li>
            <li><NavLink to="/books" className={({isActive}) => isActive ? 'btn text-lg text-[#23BE0A] font-semibold bg-white border-2 border-[#23BE0A] rounded-lg' : 'text-lg font-medium'}>Listed Books</NavLink></li>
            <li><NavLink to="/pages-to-read" className={({isActive}) => isActive ? 'btn text-lg text-[#23BE0A] font-semibold bg-white border-2 border-[#23BE0A] rounded-lg' : 'text-lg font-medium'}>Pages to Read</NavLink></li>
        </>
    )
  return (
    <div>
      <div className="navbar bg-base-100 p-0">
        <div className="navbar-start">
          <div className="dropdown">
            <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden pl-0 pr-1">
              <svg
                aria-label="Menu"
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                {" "}
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h8m-8 6h16"
                />{" "}
              </svg>
            </div>
            <ul
              tabIndex={-1}
              className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow font-extralight"
            >
                {links}
            </ul>
          </div>
          <h1 className="text-[15px] font-black md:text-3xl md:font-bold">BOOK VIBE</h1>
        </div>
        <div className="navbar-center hidden lg:flex">
          <ul className="flex items-center space-x-5">
            {links}
          </ul>
        </div>
        <div className="navbar-end gap-3">
          <a className="btn text-white bg-[#23BE0A] p-2 md:p-auto">Sign in</a>
          <a className="btn text-white bg-[#59C6D2] p-2 md:p-auto">Sign up</a>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
