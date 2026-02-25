// // import fs from 'fs';
import fs from 'fs/promises'

// // // readFile() - callback which is a default
// // fs.readFile('./test.txt', 'utf8', (err, data) => {
// //     if(err) throw err;
// //     console.log(data);
// // });

// // // readFileSync() - Synchronous version
// // const data = fs.readFileSync('./test.txt', 'utf8')
// // console.log('Synchronous version: ',data)

// // readFile() - Promise version with .then()
// // fs.readFile('./test.txt', 'utf8')
// //     .then(data => console.log('Promise version: ', data))
// //     .catch(err => console.error(err));

// // readFile() - async
// const readFile = async () => {
//     try {
//         const data = await fs.readFile('./test.txt', 'utf8');
//         console.log(`Async version: ${data}`);
//     } catch (error) {
//         console.error(error);
//     }
// }

// // writeFile() - papalitan nya yung dating data
// const writeFile = async () => {
//     try {
//         await fs.writeFile('./test.txt', 'Hello World')
//         console.log('File written to....')
//     } catch (error) {
//         console.error(error)
//     }
// }

// // appendFile()
// const appendFile = async () => {
//     try {
//         await fs.appendFile('./test.txt', '\nThis is append text')
//         console.log('File append to....')
//     } catch (error) {
//         console.error(error)
//     }
// }

// writeFile();
// appendFile();
// readFile();

const readFile = async () => {
    try {
        const data = await fs.readFile('./.env', 'utf8');
        console.log('Reading .env file:', data)
    } catch (error) {
        console.error(error)
    }
}

readFile();