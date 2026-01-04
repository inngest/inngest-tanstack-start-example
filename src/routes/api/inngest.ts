import { createFileRoute } from "@tanstack/react-router";
import { inngest, functions } from "@/inngest";
import { ServeHandlerOptions, InngestCommHandler } from "inngest";

const serve = (options: ServeHandlerOptions) => {
  const handler = new InngestCommHandler({
    frameworkName: "tanstack-start",
    fetch: fetch.bind(globalThis),
    ...options,
    handler: (req: Request) => {
      return {
        body: () => req.json(),
        headers: (key) => req.headers.get(key),
        method: () => req.method,
        url: () => new URL(req.url, `https://${req.headers.get("host") || ""}`),
        transformResponse: ({ body, status, headers }) => {
          return new Response(body, { status, headers });
        },
      };
    },
  });

  const requestHandler = handler.createHandler();
  return {
    ANY: ({ request }: { request: Request }) => {
      return requestHandler(request);
    },
  };
};

export const Route = createFileRoute("/api/inngest")({
  server: {
    handlers: serve({
      client: inngest,
      functions,
    }),
  },
});