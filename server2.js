import { createServer } from 'http';
const PORT = process.env.PORT;

const users = [
    {id: 1, name: 'Adrian Anicete'},
    {id: 2, name: 'Aaron Anicete'},
    {id: 3, name: 'Angelo Anicete'},
]

const server = createServer((req, res) => {
    if (req.url === '/api/users' && req.method === 'GET') {
        res.setHeader('Content-Type', 'application/json');
        res.write(JSON.stringify(users));
        res.end();
    } else {
        res.setHeader('Content-Type', 'application/json');
        res.write(JSON.stringify({message: 'Routes not found'}));
        res.end();
    }
})

server.listen(PORT, () => console.log(`Server running on port ${PORT}`))