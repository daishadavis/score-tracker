import { useState } from "react"



const ShoppingList = () => {
     
    const [shoppingList, setShoppingList] = useState([{
        name: '',
        quantity: ''
    }])
    const [name, setName] = useState('')
    const [quantity, setQuantity] = useState('')

    const handleSumbit = (e) => {
        e.preventDefault();
        if (!name || !quantity) return;

        const newItem = {
            name, 
            quantity: parseInt(quantity),
        }

        setShoppingList((prevItems) => [...prevItems, newItem])

        setName('');
        setQuantity('');

    }


  return (
    <div>
        <h1>Shopping List:</h1>
        <form onSubmit={handleSumbit}>
            <label>
                Name:
                <input type="text" name="name" placeholder="Name" value={shoppingList.name} onChange={e => setName(e.target.value)}/>
            </label>
            <label>
                Quantity:
                <input type="number" name="quantity" placeholder="Quantity" value={shoppingList.quantity} onChange={e => setQuantity(e.target.value)} />
            </label>
            <button type="submit">Add Item</button>
        </form>

        <ul>
            {shoppingList.map((item, index) => (
                <li key={index}>
                    {item.name} - Quantity: {item.quantity}
                </li>
            ))}
        </ul>
    </div>
  )
}

export default ShoppingList