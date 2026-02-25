import url from 'url';

const urlString = 'https://www.google.com/search?q=hello+world';

// URL Oject
const urlOjb = new URL(urlString);
console.log(urlOjb);

// format
console.log(typeof url.format(urlOjb))

// import.meta.url - file URL
console.log(import.meta.url);

// fileURLToPath
console.log(url.fileURLToPath(import.meta.url))

console.log(urlOjb.search)

const params = new URLSearchParams(urlOjb.search)
console.log(params)
console.log(params.get('q'))
console.log(params.append('limit', '5'))
console.log(params)
