import path from 'path';
import url from 'url';

const filePath = './dir1/dir2/test.txt';

// basename() - ginagamit para makuha yung mismo file name
const baseName = path.basename(filePath);
console.log(baseName);

// dirname() - ginagamit para makuha yung directory name like folder name
console.log(path.dirname(filePath)); 

// extname() - ginagamit para kunin yung extension name ng file
console.log(path.extname(filePath));

// parse() - ginagamit para yung filepath maging isang object
const fileOjb = path.parse(filePath);
console.log(fileOjb.dir)

const __filename = url.fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
console.log(__filename);
console.log(__dirname);

// join()
const filePath2 = path.join(__dirname, 'asset','img.png')
console.log(filePath2)

// resolve() - ito ay absolute path
const filePath3 = path.resolve(__dirname, 'dir1', 'asdf.txt')
console.log(filePath3)