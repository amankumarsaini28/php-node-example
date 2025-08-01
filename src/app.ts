import Fastify from "fastify";
import { Php } from "@platformatic/php-node";
import { join } from "node:path";
import phpRequestPlugin from "./plugins/php.ts";

interface Context {}

const fastify = Fastify({
  logger: true,
});

const php = new Php({
  argv: process.argv,
  docroot: join(process.cwd(), "php"),
});

await fastify.register(phpRequestPlugin);

// Declare a route
fastify.get("/*", async function handler(request, reply) {
  if (!request.php) {
    return reply.code(500).send("Missing PhpRequest");
  }
  const res: any = await php.handleRequest(request.php);
  return reply.headers({ "Content-Type": "text/html" }).send(res.body);
});

// Run the server!
try {
  await fastify.listen({ port: 3000 });
} catch (err) {
  fastify.log.error(err);
  process.exit(1);
}
