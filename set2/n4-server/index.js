const http = require("node:http");

const pages = {
  "/": {
    title: "Home",
    body: "<h1>Welcome!</h1><p>Name: Rhamsus Joshua Cagampan</p><p>Section: IV-BSIT C</p>",
  },
  "/about": {
    title: "About",
    body: "<h1>About Me</h1><p>I am an ELEC 3 student learning Node.js and web development.</p>",
  },
  "/contact": {
    title: "Contact",
    body: "<h1>Contact</h1><p>email: cagampanrhamsus@gmail.com</p>",
  },
};

const server = http.createServer((request, response) => {
  const page = pages[request.url];

  response.setHeader("Content-Type", "text/html; charset=utf-8");

  if (!page) {
    response.writeHead(404);
    response.end("<!doctype html><html><body><h1>Page not found</h1></body></html>");
    return;
  }

  response.writeHead(200);
  response.end(
    `<!doctype html><html><head><title>${page.title}</title></head><body>${page.body}</body></html>`,
  );
});

server.listen(8000, () => {
  console.log("N4 server is running at http://localhost:8000");
});
