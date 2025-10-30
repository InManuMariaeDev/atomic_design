// src/components/molecules/SearchBar.jsx
import Input from "../../atoms/Input/Input";
import Button from "../../atoms/Button/Button";

const SearchBar = ({ query, setQuery, onSearch, disabled }) => {

  return (
      <div className="flex gap-2 w-full max-w-md mx-auto">
    <Input
      value={query}
      onChange={(e) => setQuery(e.target.value)}
      placeholder="Search News..."
    />
    <Button onClick={onSearch} disabled={disabled} variant="primary">Search</Button> 
  </div>
  )
}


;

export default SearchBar;
