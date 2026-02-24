import http from "http";
const PORT = process.env.PORT;
import fs from 'fs/promises';
import url from 'url';
import path, { dirname } from 'path';

const __filename = url.fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const server = http.createServer( async (req, res) => {
  try {
    let filePath;
    if (req.method === "GET") {
        
      if (req.url === "/") {
        filePath = path.join(__dirname, 'public', 'index.html')
      } else if (req.url === "/about") {
        filePath = path.join(__dirname, 'public', 'about.html')
      } else {
        throw new Error('Not Found')
      }
    } else {
        throw new Error('Method not Allowed')
    }

    const data = await fs.readFile(filePath);
    res.setHeader('Content-Type', 'text/html');
    res.write(data);
    res.end();

  } catch (error) {
    res.writeHead(500, {'Content-Type': 'text/plain'})
    res.end('Server Error')
  }
});

server.listen(PORT, () => console.log(`Server running on port ${PORT}`));
