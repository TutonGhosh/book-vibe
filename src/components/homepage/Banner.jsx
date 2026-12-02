import { NavLink } from "react-router";
import bannerImg from '../../assets/hero_img.jpg'

const Banner = () => {
  return (
    <div className="mt-33 lg:mt-10">
      <div className="hero bg-[#f3f3f3] lg:min-h-120 rounded-2xl md:p-20">
        <div className="hero-content flex-col lg:flex-row-reverse gap-10 lg:gap-20">
          <img alt="Banner Image" src={bannerImg} className="w-auto lg:max-w-sm rounded-lg shadow-2xl"/>
          <div className="space-y-10">
            <h1 className="text-3xl lg:text-5xl font-bold uppercase">Books to freshen up <br /> your bookshelf</h1>
            <NavLink to='/not-ready-yet' className="btn btn-ghost border-0 rounded-lg text-white bg-[#23BE0A]">View The List</NavLink>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Banner;
