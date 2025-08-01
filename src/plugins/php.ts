import fp from "fastify-plugin";
import { Request as PhpRequest } from "@platformatic/php-node";

// Type augmentation for FastifyRequest to include `php`
declare module "fastify" {
  interface FastifyRequest {
    php: PhpRequest | null;
  }
}

const phpRequestPlugin = fp(
  async function (fastify) {
    fastify.decorateRequest("php", null);

    fastify.addHook("onRequest", async function (req, _reply) {
      let bodyBuffer: Buffer | null = null;

      if (req.body !== undefined) {
        if (Buffer.isBuffer(req.body)) {
          bodyBuffer = req.body;
        } else if (typeof req.body === "string") {
          bodyBuffer = Buffer.from(req.body);
        } else {
          try {
            bodyBuffer = Buffer.from(JSON.stringify(req.body));
          } catch (e) {
            bodyBuffer = null;
          }
        }
      }

      const fullUrl = `${req.protocol}://${req.headers.host}${req.url}`;

      req.php = new PhpRequest({
        url: fullUrl,
        method: req.method,
        headers: req.headers as any,
        body: bodyBuffer ?? undefined,
      });
    });
  },
  {
    name: "fastify-php-request",
    fastify: "5.x",
  },
);

export default phpRequestPlugin;
