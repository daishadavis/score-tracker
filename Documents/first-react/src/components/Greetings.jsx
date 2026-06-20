

const Greetings = (props) => {
    return props.timeOfDay === "morning" ? (
        <div>Good Morning</div>
    ) : (
        <div>Good Afternoon</div>
    )
}

export default Greetings