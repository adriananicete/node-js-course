import { EventEmitter } from 'events';

const myEmitter = new EventEmitter();

myEmitter.on('greet',(name) => {
    console.log('Hello ' + name);
})

myEmitter.on('bye',(name) => {
    console.log('Goodbye ' + name);
})

myEmitter.emit('greet', 'Adrian')
myEmitter.emit('bye', 'Adrian')

myEmitter.on('error', (err) => {
    console.log('An Error occured: ', err);
})

myEmitter.emit('error', new Error('Something went wrong'))