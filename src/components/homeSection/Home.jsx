import { MdKeyboardArrowDown } from "react-icons/md";
import homeBg from "../../assets/Home/home.png";

const Home = () => {
  return (
    <section
      id="home"
      className="relative w-full min-h-screen flex flex-col
                 items-start justify-start pt-8 pl-4
                 md:items-center md:justify-center md:pt-0 md:pl-0
                 text-white bg-cover bg-center bg-fixed"
      style={{ backgroundImage: `url(${homeBg})` }}
    >
      <div className="absolute inset-0 bg-black opacity-30 z-0"></div>

      <div className="mt-40 md:mt-0 md:ml-0 z-10 px-4 space-y-4 text-left">
        <div className="flex items-center mb-4">
          <hr className="w-12 border-goldish border-2 mr-3" />
          <span className="text-goldish font-semibold cursor-pointer tracking-widest">
            A HIKING GUIDE
          </span>
        </div>
        <h1
          className="text-6xl sm:text-5xl md:text-7xl font-bold leading-tight"
          style={{ fontFamily: "Times New Roman, serif" }}
        >
          <span className="block">Be Prepared For The</span>
          <span className="block">Mountains And Beyond!</span>
        </h1>

        <div className="mt-6 animate-bounce flex text-white text-lg md:flex md:text-xl md:text-left">
          Scroll down
          <MdKeyboardArrowDown />
        </div>
      </div>
    </section>
  );
};

export default Home;
