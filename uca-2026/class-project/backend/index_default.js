import * as http from "http";

let value = "Hello world again!";
console.log("Node.js first program", value);

const server = http.createServer((req, res) => {
  const url = req.url;
  console.log("Req url is: ", url);
  res.writeHead(200, {
    "Content-Type": "application/json",
    "Access-Control-Allow-Origin": "*",
  });

  if (url === "/") {
    res.end(
      JSON.stringify({
        name: "John Doe",
        description: "Hello world!",
      }),
    );
    return;
  }
  if (url === "/users") {
    res.end(
      JSON.stringify({
        data: [
          {
            name: "John Doe",
            description: "Hello world!",
          },
        ],
      }),
    );
    return;
  }

  res.end(
    JSON.stringify({
      data: "Invalid path",
    }),
  );
});

const hostname = "127.0.0.1";
const port = "5000";
server.listen(port, hostname);
