import http from "node:http"; // library that knows these rules
import express from "express";
import { prisma } from "./db.js"
import { error } from "node:console";


const app = express(); //menu book

app.use(express.json()); // for every request, read the JSON text and put the object in req.body

app.get("/markets/:id", (req, res) => {
  // req.params.id  → the value in the URL. For /markets/1, it is the "1".
  try {
    const tempRes = markets.find((obj) => {
      return obj.id === Number(req.params.id);
    })
    if (tempRes === undefined) {
      res.status(404).send({ error: "No such id present.." }); // 404 ->Not Found.
      return;
    }
    res.send(tempRes);
  } catch {
    res.status(400).send("Error-400");
  }
})
app.post("/users", async (req, res) => { // which mean creat an account
  try {
    const { mail, userName } = req.body;
    const user = await prisma.user.create({ data: { mail, userName } });
    res.status(201).send({user});
  } catch (err: any) {
    if (err.code === "P2002") {
      res.status(409).send({ error: "mail or userName already taken" });
      return;
    }
    res.status(500).send({error:"Server_Error"});
  }
})

app.get("/users/:id", async (req, res) => {
  try {
    const id = Number(req.params.id);
    if (Number.isNaN(id)) {
      res.status(400).send({ error: "Error Not A Number!!" });
      return;
    }
    const user = await prisma.user.findUnique({
      where: { id }
    });
    if (user === null) {
      res.status(404).send({ error: "The User Is Missing" });
      return;
    }
    res.status(200).send(user);
  } catch (err: any) {
    console.log(err);
    res.status(500).send({error:"Server_Error"});
  }
})


interface Markets {
  id: number,
  question: string,
  yesPrice: number,
}

let markets: Markets[] = [
  { id: 1, question: "Will CSK win the IPL?", yesPrice: 60 }
];

const server = http.createServer((req, res) => {
  console.log(req.method, req.url); // this give the route
  if (req.method === "GET" && req.url === "/health") {  // this is the real name the brocurl
    // if the route is correct and the req is get
    res.writeHead(200, { "content-type": "application/json" }); // it send the res header (status code + labels)
    res.end(JSON.stringify({ status: "OK" }));
    return;
  } else if (req.method === "GET" && req.url === "/markets") {
    res.writeHead(200, { "content-type": "application/json" })
    res.end(JSON.stringify({value : markets})); // obj to text cause in the net you can throw bytes
    return;
  } else if (req.method === "POST" && req.url === "/markets") {
    // data is coming in chunk
     let tempBody:string = "";
    req.on("data", (chunk) => {
      tempBody += chunk; // this will get us the full body
    });
    console.log("A: before req.on end");   // just before line 31
    req.on("end", () => {
      try {
        console.log("B: inside end callback"); // first line inside the req.on("end", ...) callback
        markets.push(JSON.parse(tempBody)); // cl-this is working i think lol
        console.log(markets); // working
        res.writeHead(201, { "content-type": "application/json" }); // 201 Created
        res.end(JSON.stringify(JSON.parse(tempBody)));
      } catch {
        res.writeHead(400, { "content-type": "application/json" });
        res.end(JSON.stringify({ error: "Invalid JSON" }));
      }

    })
    return; // if not use this it will also try to send 404 which will give error cause you can only send one header
  }
  // res.writeHead(404, { "content-type": "application/json" });
  // res.end(JSON.stringify({ error: "Not Found" }));
  app(req, res); // this make us use the obj in app
})
server.listen(3001, () => {
  console.log("server is running");
})
