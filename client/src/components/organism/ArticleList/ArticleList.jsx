// src/components/organisms/ArticleList.jsx
import ArticleCard from "../../molecule/ArticleCard/ArticleCrad";
import BriefCard from "../../molecule/briefCard/BriefCard";

const ArticleList = ({ articles,className="", briefcard=false,n=10 }) => (
  <div className="grid gap-6">
{articles.slice(0,n).map((article, index) =>
      briefcard
        ? <BriefCard key={index} article={article} />
        : <ArticleCard key={index} article={article} />
    )}
  </div>
);

export default ArticleList;
