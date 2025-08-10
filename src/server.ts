import { ApolloServerPluginDrainHttpServer } from "apollo-server-core";
import { ApolloServer } from "apollo-server-express";
import dotenv from "dotenv";
import express, { Express } from "express";
import http from "http";
import "reflect-metadata";
import resolvers from "./graphql/resolvers/index";
import Schema from "./graphql/schemas/index";

dotenv.config();

async function bootstrap() {
  const app: Express = express();
  const httpServer = http.createServer(app);

  // Create Apollo Server
  const server = new ApolloServer({
    typeDefs: Schema,
    resolvers,
    //Attach GraphQL Functionality to Express Server
    plugins: [ApolloServerPluginDrainHttpServer({ httpServer })],
  });

  await server.start();

  // Apply middleware to express
  server.applyMiddleware({
    app: app as any, // Temporary workaround for type mismatch
    path: process.env.GRAPHQL_PATH || "/graphql",
  });

  // Start server
  const port = process.env.PORT || 4000;
  app.listen(port, () => {
    console.log(
      `Server is running on http://localhost:${port}${server.graphqlPath}`
    );
  });
}

bootstrap().catch(console.error);
