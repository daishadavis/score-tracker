

const ProfuctInfo = () => {
    const product = {
        name: "Laptop",
        price: "1200",
        availability: "In stock"
    }

  return (
    <div>
        <h1>Name: {product.name}</h1>
        <h1>Price: ${product.price}</h1>
        <h1>Availability: {product.name}</h1>
    </div>
  )
}

export default ProfuctInfo;