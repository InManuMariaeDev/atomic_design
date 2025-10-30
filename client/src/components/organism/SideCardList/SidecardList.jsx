import Sidecard from "../../molecule/Sidecard/SideCard";


const SidecardList = ({ articles }) => (
  <div className="">
    {articles.map((article, index) => (
      <Sidecard key={index} article={article} />
    ))}
  </div>
);

export default SidecardList;