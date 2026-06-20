import { useState } from "react"



const Todolist = () => {

    const [list, setList] = useState([])
    const [inputValue, setInputValue] = useState('');

    const handleSubmit = (event) => {
        event.preventDefault();
        if(inputValue.trim() !== '') {
            setList([...list, inputValue]);
            setInputValue('')
        }
        
    }

    const handleChange = e => {
        setInputValue(e.target.value);
    }

  return (
    <div>
        <h1>To do list: </h1>
        <form onSubmit={handleSubmit}>
            <input
             onChange={handleChange} 
             value={inputValue} 
             type="text"
              placeholder="List item" 
              />
            <button type="submit">Add</button>
        </form>

        <ul>
            {list.map((li, index) => (
                <li key={index}>{li}</li>
            ))}
        </ul>
    </div>
  )
}

export default Todolist