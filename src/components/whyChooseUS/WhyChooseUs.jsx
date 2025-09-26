import Card1 from "../../assets/Cards/Card1.png";
import Card2 from "../../assets/Cards/Card2.png";
import Card3 from "../../assets/Cards/Card3.png";

const data = [
  {
    id: 1,
    img: Card1,
    title: "What level of hiker are you?",
    text: `Determining what level of hiker you are can be an important tool when planning future hikes. This hiking level guide will help you plan hikes according to different hike ratings set by various websites like All Trails and Modern Hiker. What type of hiker are you — novice, moderate, advanced moderate, expert, or expert backpacker?`,
    link: "read more ->",
    imgLeft: true,
    heading: "Get Started",
  },
  {
    id: 2,
    img: Card2,
    title: "Picking the right Hiking Gear!",
    text: "The nice thing about beginning hiking is that you dont really need any special gear, you can probably get away with things you already have. Lets start with clothing. A typical mistake hiking beginners make is wearing jeans and regular clothes, which will get heavy and chafe if they get sweaty or wet.",
    link: "read more ->",
    imgLeft: false,
    heading: "HIKING ESSENTIALS",
  },
  {
    id: 3,
    img: Card3,
    title: "Understand Your Map & Timing",
    text: `To start, print out the hiking guide and map. If it's raining, throw them in a Zip-Lock bag. Read over the guide, study the map, and have a good idea of what to expect. I like to know what my next landmark is as I hike. For example, I'll read the guide and know that say, in a mile, I make a right turn at the junction..`,
    link: "read more ->",
    imgLeft: true,
    heading: "WHERE YOU GO IS THE KEY",
  },
];

const WhyChooseUs = () => {
  return (
    <section id="why-choose-us" className="bg-[#10161d] py-16 px-8">
      {data.map((item) => (
        <div
          key={item.id}
          className={`max-w-7xl mx-auto flex flex-col md:flex-row items-center mb-16 md:gap-x-28 ${
            item.imgLeft ? "md:flex-row-reverse" : ""
          }`}
        >
          <div className="md:w-1/2 md:h-auto h-96 w-full mb-6 md:mb-0 flex justify-center">
            <img
              src={item.img}
              alt={item.title}
              className="w-full max-w-sm h-auto"
            />
          </div>

          <div className="md:w-1/2 w-full md:pl-10 md:pr-10 text-left text-white tracking-widest md:ml-12  ">
            <div className="flex items-center mb-4">
              <hr className="w-12 border-goldish border-2 mr-3" />
              <span className="text-goldish font-semibold cursor-pointer ">
                {item.heading}
              </span>
            </div>

            <h2 className="text-5xl md:text-5xl font-bold font-serif mb-10">
              {item.title}
            </h2>

            <p className="text-gray-300 text-lg leading-relaxed mb-4">
              {item.text}
            </p>

            <span className="text-goldish font-semibold cursor-pointer">
              {item.link}
            </span>
          </div>
        </div>
      ))}
    </section>
  );
};

export default WhyChooseUs;
