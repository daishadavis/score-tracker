import { useState } from 'react';
import styles from './App.module.css';
import SearchBar from './SearchBar';
import Additem from './Additem';
import ItemsDisplay from './ItemsDisplay';

function App() {
  const [filters, setFilters] = useState({});
  const [data, setData] = useState({ items: [] });

  const updateFilters = (searchParams) => {
    setFilters(searchParams);
  }

  const addItemToData = (item) => {
   setData((prevData) => ({
    items: [...prevData.items, item],
   }));
    console.log(data);
  }

  return (
    <div className="App">
      <p className={styles.blue}>test</p>
     <SearchBar updateSearchParams={updateFilters} />
     <ItemsDisplay items={data["items"]} />
     <Additem addItem={addItemToData} />
    </div>
  );
}








export default App;
