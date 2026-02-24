import { createServer } from "http";
const PORT = process.env.PORT;

const users = [
  { id: 1, name: "Adrian Anicete" },
  { id: 2, name: "Aaron Anicete" },
  { id: 3, name: "Angelo Anicete" },
];

// logger middleware
const logger = (req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next();
};

// json middleware
const jsonMiddleware = (req, res, next) => {
  res.setHeader("Content-Type", "application/json");
  next();
};

// Routes handler for GET /api/users
const getUserHandler = (req, res) => {
  res.write(JSON.stringify(users));
  res.end();
};

// Routes handler for GET /api/users/:id
const getUserByIdHandler = (req, res) => {
  const id = req.url.split("/")[3];
  const user = users.find((user) => user.id === Number(id));

  if (user) {
    res.setHeader("Content-Type", "application/json");
    res.write(JSON.stringify(user));
  } else {
    res.writeHead(404, { "Content-Type": "application/json" });
    res.write(JSON.stringify({ message: "User not found" }));
  }

  res.end();
};

// Route hanlder for POST /api/users
const createUserHandler = (req, res) => {
    let body = '';
    // listen for data
    req.on('data', (chunk => {
        body += chunk.toString();
    }));
    req.on('end', () => {
        const newUser = JSON.parse(body);
        users.push(newUser);
        res.statusCode = 201;
        res.write(JSON.stringify(newUser));
        res.end();
    })
}

// Not Found handler
const notFoundHandler = (req, res) => {
  res.statusCode = 404;
  res.write(JSON.stringify({ message: "Routes not found" }));
  res.end();
};

const server = createServer((req, res) => {
  logger(req, res, () => {
    jsonMiddleware(req, res, () => {
        if(req.url === '/api/users' && req.method === 'GET') {
            getUserHandler(req, res);
        } else if ( req.url.match(/\/api\/users\/([0-9]+)/) && req.method === 'GET') {
            getUserByIdHandler(req, res);
        } else if (req.url === '/api/users' && req.method === 'POST') {
            createUserHandler(req, res);
        } else {
            notFoundHandler(req, res);
        }
    })
  });
});

server.listen(PORT, () => console.log(`Server running on port ${PORT}`));
