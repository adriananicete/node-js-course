// const {generateRandomNumber, celciusToFahrenheit } = require('./utils')

// console.log(`Random Number: ${generateRandomNumber()}`)
// console.log(`Celcius to Fahrenheit: ${celciusToFahrenheit(35)}`)

import getPosts, { getPostsLength } from "./postController.js";

console.log(`Length: ${getPostsLength()}`)
console.log(getPosts())