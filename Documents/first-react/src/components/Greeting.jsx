

const Greeting = () => {
    const greeting = "Hello, nice to meet you";
    const date = new Date();

  return (
    <div>
        <h1>{greeting}</h1>
        <p>Date: {date.getDate()}</p>
    </div>
  )
}

export default Greeting;