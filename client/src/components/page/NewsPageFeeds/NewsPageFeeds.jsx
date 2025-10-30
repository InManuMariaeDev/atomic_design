// src/components/pages/NewsFeedPage.jsx
import { useState, useEffect } from "react";
import NewsTemplate from "../../template/Newstemplate/Newstemplate";
import SearchBar from "../../molecule/Searchbar/Searchbar";
import ArticleList from "../../organism/ArticleList/ArticleList";
import Button from "../../atoms/Button/Button";
import Sidecard from "../../molecule/Sidecard/SideCard";
import SidecardList from "../../organism/SideCardList/SidecardList";

const NewsFeedPage = () => {
  const [articles, setArticles] = useState([]);
  const [sorted,setSorted]=useState(articles)
  const [query, setQuery] = useState("");
  const apiKey="66285c677a8f453c9370c5dfe64c2498"

  // Fetch news from API
  const fetchNews = async (q = "a") => {
    try {
      const res = await fetch(
        `https://newsapi.org/v2/everything?q=${q}&apiKey=${apiKey}`
      );
      const data = await res.json();
      console.log(data.articles);
      setArticles(data.articles|| [])

const sorted = (data.articles || []).slice().sort(
  (a, b) => new Date(b.publishedAt) - new Date(a.publishedAt)
);
setSorted(sorted);
// setArticles(sorted.slice(0,15) || []);


    } catch (err) {
      console.error(err);
    }
  };

  // Fetch initial articles on mount
  useEffect(() => {
    fetchNews();
  }, []);
  useEffect(()=>{
    setSorted(articles)
    setSorted(sorted.sort((a, b) => new Date(b.publishedAt) - new Date(a.publishedAt)))
console.log(sorted);

  },[articles])

  return (
    <NewsTemplate article={articles}>
{articles?.length>0 ?
      <div className="space-y-8">
        {/* Search Molecule */}
        <SearchBar query={query} setQuery={setQuery} disabled={query ===""} onSearch={() => fetchNews(query)} />

 <div className="md:grid grid-cols-[1fr_2fr_1fr] gap-5">
  <ArticleList articles={sorted} className="" briefcard={true} n={10}/>

         {/* ArticleList Organism */}
         {articles.length ? (
           <ArticleList articles={articles} />
         ) : (
           <p className="text-center text-gray-500">Loading Articles...</p>
         )}
         {/* side */}
         <div>
          {sorted.length>0 && <SidecardList articles={sorted.slice(0,25)}/>}
         </div>
 </div>
      </div>
:<p className="text-center text-gray-500">No Contents to View...</p>
}
    </NewsTemplate>

  );
};

export default NewsFeedPage;
