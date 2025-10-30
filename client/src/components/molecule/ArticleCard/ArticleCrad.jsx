// src/components/molecules/ArticleCard.jsx
import Image from "../../atoms/Image/Image";
import Text from "../../atoms/Text/Text";
import Tag from "../../atoms/Tag/Tag";
import Button from "../../atoms/Button/Button";

const ArticleCard = ({ article }) => (
  <div className="bg-white border border-violet-800 rounded shadow hover:shadow-lg transition flex flex-col min-w-[230px] ">
    {/* Article Image */}
    {article.urlToImage && <Image src={article.urlToImage} alt={article.title} classname="w-full h-50 object-cover rounded-t"/>}

    {/* Article Content */}
    <div className="p-4 flex flex-col flex-1 justify-between bg-violet-100">
      {/* Source Tag */}
      <Tag label={article.source.name} />

      {/* Article Title */}
      <h2 className="font-semibold text-lg mt-1">{article.title}</h2>

      {/* Article Description */}
      <Text className="text-sm text-gray-600 line-clamp-3">
        {article.description}
      </Text>

      
<div className="mt-3">
          {/* Read More Button */}
      <a
        href={article.url}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-3"
      >
        <Button  variant="primary">Read more →</Button> 
      </a>
</div>
      </div>
    </div>

);

export default ArticleCard;
