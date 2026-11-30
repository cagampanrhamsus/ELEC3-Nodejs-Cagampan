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

const students = [
  { id: 1, name: "Rhamsus Cagampan", course: "BSIT" },
  { id: 2, name: "Adrian Manangan", course: "BSCS" },
  { id: 3, name: "Kevin Vila", course: "BSIT" },
];

function loggerMiddleware(request, response, next) {
  console.log(`${request.method} ${request.url} - ${new Date().toISOString()}`);
  next();
}

function jsonHeaderMiddleware(request, response, next) {
  const pathname = new URL(request.url, "http://localhost").pathname;
  if (pathname === "/api" || pathname.startsWith("/api/")) {
    response.setHeader("Content-Type", "application/json; charset=utf-8");
  }
  next();
}

function runMiddleware(request, response, middleware, handler) {
  let index = 0;

  function next() {
    const current = middleware[index++];
    if (current) {
      current(request, response, next);
    } else {
      handler(request, response);
    }
  }

  next();
}

function sendJson(response, statusCode, data) {
  response.writeHead(statusCode);
  response.end(JSON.stringify(data));
}

function readJsonBody(request) {
  return new Promise((resolve, reject) => {
    let body = "";

    request.on("data", (chunk) => {
      body += chunk;
    });
    request.on("end", () => {
      try {
        resolve(JSON.parse(body));
      } catch {
        reject(new Error("Request body must be valid JSON."));
      }
    });
    request.on("error", reject);
  });
}

function findStudentId(pathname) {
  const match = pathname.match(/^\/api\/students\/(\d+)$/);
  return match ? Number(match[1]) : null;
}

async function handleApiRequest(request, response, pathname) {
  if (pathname === "/api/students" && request.method === "GET") {
    sendJson(response, 200, students);
    return;
  }

  if (pathname === "/api/students" && request.method === "POST") {
    try {
      const body = await readJsonBody(request);
      if (!body || typeof body.name !== "string" || !body.name.trim() ||
          typeof body.course !== "string" || !body.course.trim()) {
        sendJson(response, 400, { message: "name and course are required." });
        return;
      }

      const student = {
        id: Math.max(0, ...students.map((item) => item.id)) + 1,
        name: body.name.trim(),
        course: body.course.trim(),
      };
      students.push(student);
      sendJson(response, 201, student);
    } catch (error) {
      sendJson(response, 400, { message: error.message });
    }
    return;
  }

  const id = findStudentId(pathname);
  if (id === null) {
    sendJson(response, 404, { message: "Route not found." });
    return;
  }

  const studentIndex = students.findIndex((student) => student.id === id);
  if (studentIndex === -1) {
    sendJson(response, 404, { message: "Student not found." });
    return;
  }

  if (request.method === "GET") {
    sendJson(response, 200, students[studentIndex]);
    return;
  }

  if (request.method === "PUT") {
    try {
      const body = await readJsonBody(request);
      if (!body || typeof body.name !== "string" || !body.name.trim() ||
          typeof body.course !== "string" || !body.course.trim()) {
        sendJson(response, 400, { message: "name and course are required." });
        return;
      }

      students[studentIndex] = {
        id,
        name: body.name.trim(),
        course: body.course.trim(),
      };
      sendJson(response, 200, students[studentIndex]);
    } catch (error) {
      sendJson(response, 400, { message: error.message });
    }
    return;
  }

  if (request.method === "DELETE") {
    const [deletedStudent] = students.splice(studentIndex, 1);
    sendJson(response, 200, deletedStudent);
    return;
  }

  sendJson(response, 404, { message: "Route not found." });
}

async function handleRequest(request, response) {
  const pathname = new URL(request.url, "http://localhost").pathname;

  if (pathname === "/api" || pathname.startsWith("/api/")) {
    await handleApiRequest(request, response, pathname);
    return;
  }

  const page = pages[pathname];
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
}

const middleware = [loggerMiddleware, jsonHeaderMiddleware];
const server = http.createServer((request, response) => {
  runMiddleware(request, response, middleware, handleRequest);
});

server.on("error", (error) => {
  if (error.code === "EADDRINUSE") {
    console.error("Port 8000 is already in use. Stop the other server before starting this one.");
    return;
  }

  throw error;
});

server.listen(8000, () => {
  console.log("N4 server is running at http://localhost:8000");
  console.log("N5 API is running at http://localhost:8000");
  console.log("N6 middleware API is running at http://localhost:8000");
});
