import Image from "../../atoms/Image/Image";
// import banner from '../../../assets/banner.jpg'
import banner from "../../../assets/Banner.png";
import Heading from "../../atoms/Heading/Heading";

const Banner = () => {
  return (
    <div
      className="sm:grid grid-cols-2
 bg-white"
    >
      <Image src={banner} alt="banner image" classname="h-full w-full" />
      <div className="flex  flex-col justify-center sm:p-7 lg:p-20 p-5">
        <Heading as="h2" className="text-center">Download RapidFeed App Today!</Heading>
        <Heading as="h4" className="text-left">
          RapidFed News Feed App Features:
        </Heading>
        <ul className="list-disc pl-5">
          <li>Personalized news feed tailored to your interests</li>

          <li>Real-time updates with breaking stories</li>

          <li>Category filtering for topics you care about</li>

          <li>Bookmarks to save articles for later</li>

          <li>Push notifications for important news</li>

          <li>Easy sharing to social media or chat apps</li>
        </ul>
        <Image
          src="https://thumbs.dreamstime.com/b/download-app-store-get-google-play-white-button-icons-kiev-ukraine-october-printed-paper-200025423.jpg"
          alt="banner image"
          classname="h-[100px] w-[200px] self-center mt-5"
        />
      </div>
    </div>
  );
};
export default Banner;
