# ELEC 3 - Node.js

Name: Rhamsus Joshua Cagampan  
Section: IV-BSIT C  
Course: ELEC 3 - Node.js

## Activities

| Activity | Description | Folder |
| --- | --- | --- |
| N1 | Project setup with npm, `package.json`, and the `dayjs` and `nodemon` packages | [set1/n1-setup](set1/n1-setup) |
| N2 | Modular calculator using custom modules and `process.argv` | [set1/n2-calculator](set1/n2-calculator) |
| N3 | File manager using the `fs` and `path` modules | [set1/n3-file-manager](set1/n3-file-manager) |
| N4 | Basic HTTP server with home, about, contact, and 404 pages | [set2/n4-server](set2/n4-server) |
| N5 | REST-style students API with in-memory CRUD endpoints | [set2/n5-api](set2/n5-api) |
| N6 | Students API with logger and JSON-header middleware | [set2/n6-middleware](set2/n6-middleware) |

## Project Structure

```text
set1/
├── n1-setup/
│   ├── index.js
│   ├── package.json
│   └── screenshots/
├── n2-calculator/
│   ├── index.js
│   ├── operations.js
│   ├── formatter.js
│   └── screenshots/
└── n3-file-manager/
    ├── index.js
    ├── files/
    └── screenshots/
```

## How to Run

Make sure Node.js and npm are installed.

### N1 - Project Setup

```bash
cd set1/n1-setup
npm install
npm start
```

Prints a greeting and today's date formatted with `dayjs`.

### N2 - Modular Calculator

```bash
cd set1/n2-calculator
node index.js add 12 8
node index.js divide 5 0
```

Supported operations: `add`, `subtract`, `multiply`, `divide`, and `average`.

- `add`, `subtract`, `multiply`, and `divide` require exactly two numbers.
- `average` accepts one or more numbers, for example `node index.js average 10 20 30`.
- Invalid input and division by zero print an error message.

Files: `index.js` (CLI), `operations.js` (math functions), and `formatter.js` (output formatting).

### N3 - File Manager

```bash
cd set1/n3-file-manager
node index.js create notes.txt "Hello"
node index.js read notes.txt
node index.js update notes.txt "More text"
node index.js delete notes.txt
node index.js list
```

All files are stored in the `files/` folder. Use file names only; folder paths are not allowed. `create` fails if the file already exists, `update` appends text, and `list` displays each file's full path, name, extension, and contents.

## Screenshots

### N1

![N1 package.json and npm start](set1/n1-setup/screenshots/n1_screenshot.png)

### N2

![N2 calculator operations](set1/n2-calculator/screenshots/n2_screenshot.png)

### N3

![N3 file manager commands and file listing](set1/n3-file-manager/screenshots/n3_screenshot.png)

## Set 2 Activities

Set 2 contains the N4 HTTP server, N5 REST-style API, and N6 middleware/API testing assignments. These projects are kept separately from `set1/`; all Set 1 files remain unchanged.

To keep N4, N5, and N6 available through port 8000 at the same time, start the combined server from `set2/`. The N5 and N6 exercises share `/api/students`, so the combined API uses the N6 middleware-enhanced implementation for those endpoints.

## Set 2 Project Structure

```text
set2/
├── index.js
├── package.json
├── n4-server/
│   ├── index.js
│   ├── package.json
│   └── screenshots/
├── n5-api/
│   ├── index.js
│   ├── package.json
│   └── screenshots/
├── n6-middleware/
│   ├── index.js
│   ├── package.json
│   └── screenshots/
```

### N4 - Basic HTTP Server

For the combined N4-N6 server on port 8000, run:

```bash
cd set2
npm start
```

This serves N4 pages and the shared N5/N6 API together. Do not start a standalone activity server while the combined server is running.

To run N4 by itself instead:

```bash
cd set2/n4-server
npm start
```

Open `http://localhost:8000/`, `/about`, and `/contact` in a browser. Other paths display a 404 page. Capture each page with the browser address bar visible for submission.

#### N4 Screenshots

![N4 home page](set2/n4-server/screenshots/ss1.png)

![N4 about page](set2/n4-server/screenshots/ss2.png)

![N4 contact page](set2/n4-server/screenshots/ss3.png)

The 404 screenshot has not been added yet.

### N5 - REST-style API

To use N5 alongside N4 and N6 on port 8000, start the combined server shown above. The standalone command below runs N5 by itself; stop it before starting another standalone activity.

```bash
cd set2/n5-api
npm start
```

The server listens on port 8000 and exposes `GET /api/students`, `GET /api/students/:id`, `POST /api/students`, `PUT /api/students/:id`, and `DELETE /api/students/:id`. POST and PUT requests accept a JSON body with `name` and `course`.

#### N5 Screenshots

![N5 screenshot 1](set2/n5-api/screenshots/ss_n5.png)

![N5 screenshot 2](set2/n5-api/screenshots/ss2_n5.png)

![N5 screenshot 3](set2/n5-api/screenshots/ss3_n5.png)

![N5 screenshot 4](set2/n5-api/screenshots/ss4_n5.png)

### N6 - Middleware and API Testing

To use N6 alongside N4 and N5 on port 8000, start the combined server shown above. The standalone command below runs N6 by itself; stop it before starting another standalone activity.

```bash
cd set2/n6-middleware
npm start
```

Use Postman or Thunder Client to test the five students endpoints. The server logs each request and applies the JSON content type through middleware. Save the endpoint and terminal screenshots in `set2/n6-middleware/screenshots/`.

#### N6 Screenshots

![N6 screenshot 1](set2/n6-middleware/screenshots/ss_n6.png)

![N6 screenshot 2](set2/n6-middleware/screenshots/ss2_n6.png)

![N6 screenshot 3](set2/n6-middleware/screenshots/ss3_n6.png)

![N6 screenshot 4](set2/n6-middleware/screenshots/ss4_n6.png)

![N6 screenshot 5](set2/n6-middleware/screenshots/ss5_n6.png)

![N6 screenshot 6](set2/n6-middleware/screenshots/ss6_n6.png)
