import { createApp } from "./app";

const port = Number(process.env.PORT ?? 3000);
const server = createApp().listen(port, () => {
  const address = server.address();
  if (address && typeof address === "object") {
    console.log(`Listening on port ${address.port}`);
  }
});
