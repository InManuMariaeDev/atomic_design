import Heading from "../../atoms/Heading/Heading"
import Text from "../../atoms/Text/Text"

const Sidecard=({article})=>{
   
const [date, time] = article.publishedAt.split("T");
const timePart = time.slice(0,-4); // "06:00:00"


    return(
<div className="border-b-2 border-violet-300 py-3">
           <Heading as="h5" className="">{article.title}</Heading>
            <Text className="line-clamp-3 text-sm">{article.description}</Text>
            <div className="flex text-gray-400">
                <Text className="me-2">{`${date} ${timePart}`}</Text> | <Text className="ms-2">{article.author}</Text>
            </div>
</div>

    )
}
export default Sidecard