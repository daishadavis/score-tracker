import EventEmitter from 'events';

//Creating instance
const customEmitter = new EventEmitter()

//1. on: listen/register for an event\
//2. once: listen /register for an event. (only once)
//3. emit: emit / call an event

//Creating an event
customEmitter.once('response', (name, id) => {
    console.log(`user: ${name} id: ${id}`)
})

//Calling the event
customEmitter.emit('response', "daisha", 34)