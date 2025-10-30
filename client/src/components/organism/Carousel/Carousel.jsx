import { useState, useEffect } from "react";
import Image from "../../atoms/Image/Image";
import Button from "../../atoms/Button/Button";
import Arrows from "../../molecule/Arrows/Arows";
import Heading from "../../atoms/Heading/Heading";



const Carousel = ({article}) => {
  const [active, setActive] = useState(0);
  

  const handlePrev = () =>
    setActive((prev) => (prev === 0 ? article.length - 1 : prev - 1));
  const handleNext = () =>
    setActive((prev) => (prev === article.length - 1 ? 0 : prev + 1));
  const goToSlide = (idx) => setActive(idx);

  useEffect(() => {
    const interval = setInterval(() => {
      setActive((current) => (current === article.length - 1 ? 0 : current + 1));
    }, 50000000); // Change slide every 3s

    return () => clearInterval(interval); // Cleanup on unmount
  }, [article.length]);

  return (
    <div className="relative w-full pt-15 h-[90vh] lg:[100vh]">
      <div className="relative overflow-hidden  h-[100%]">
        {article.map((newsItem, index) => (
 <>
           <div
             key={index}
             className={`${
               index === active ? "" : "hidden"
             } duration-700 ease-in-out`}
           >
             <Image
               src={newsItem.urlToImage}
               alt="carousel Image"
               classname="absolute block w-full -translate-x-1/2 -translate-y-1/2 top-1/2 left-1/2 h-full object-fill"
             />
  <div className="w-full text-center bg-violet-300 text-amber-700 absolute"  key={index}>
         <Heading as="h3" className="">{newsItem.title}</Heading> 
       </div>
           </div>

 </>
        ))}

      </div>
      <div className="absolute z-30 flex -translate-x-1/2 bottom-10 left-1/2 space-x-3 h-1 pt-20 ">
        {article.map((_, index) => (
          <Button
            key={index}
            type="button"
            className={` rounded-50 ${
              index === active ? "bg-violet-400" : "bg-gray-300"
            }`}
            aria-current={index === active}
            aria-label={`Slide ${index + 1}`}
            onClick={() => goToSlide(index)}
          />
        ))}
      </div>
      {/* Controls */}
      <Button
        type="button"
        className="absolute top-0 left-0 z-30 flex items-center justify-center h-full px-4 cursor-pointer group focus:outline-none"
        onClick={handlePrev}
      >
        {/* Prev Icon */}

        <Arrows d="M5 1 1 5l4 4" arrowDir="Previous" />
      </Button>
      <Button
        type="button"
        className="absolute top-0 right-0 z-30 flex items-center justify-center h-full px-4 cursor-pointer group focus:outline-none"
        onClick={handleNext}
      >
        {/* Next Icon */}
        <Arrows d="m1 9 4-4-4-4" arrowDir="Next" />
      </Button>

    </div>
  );
};

export default Carousel;
