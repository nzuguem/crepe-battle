import { createServer } from "node:http";
import { creerApp } from "./app.ts";

const port = Number(process.env.PORT ?? 4000);

createServer(creerApp()).listen(port, () => {
  console.log(`🥞 Mock GraphQL prêt : http://localhost:${port}/graphql`);
});
