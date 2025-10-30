// src/components/templates/NewsTemplate.jsx
import Banner from "../../organism/Banner/Banner";
import Carousel from "../../organism/Carousel/Carousel";
import Footer from "../../organism/Footer/Footer";
import Header from "../../organism/Header/Header";

const NewsTemplate = ({ children,article }) => (
  <div className="min-h-screen bg-gray-100 flex flex-col">
    {/* Top Header */}
    <Header />
    <Carousel article={article.slice(0,5)}/>
    <Banner />

    {/* Main content area */}
    <main className="flex-1 p-6">{children}</main>
    <Footer/>
  </div>
);

export default NewsTemplate;
