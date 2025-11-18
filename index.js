//importing jsonserver    1
const jsonServer = require("json-server"); //common js moduling system

//new json server create cheyanam  2
const server = jsonServer.create();

//creating middlewares  3
const middleWares = jsonServer.defaults();

const route = jsonServer.router("db.json"); //5

server.use(middleWares); //4
server.use(route); //6

const PORT = process.env.PORT || 3000; //7

//8
server.listen(PORT, () => {
  console.log("server is running at ", PORT);
});
