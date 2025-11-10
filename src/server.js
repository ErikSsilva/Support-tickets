import http from "node:http"

import { jsonHandler } from "./middlewares/jsonHandler.js" 
import { routeHandler } from "./middlewares/routeHandler.js"

//separo a função do create server
async function listener(request, response){
  await jsonHandler(request, response)
  routeHandler(request, response)
}

//chamo a função e coloco o listen(333) direto no comando de criar server
http.createServer(listener).listen(3333)