declare module "busboy" {
  import type { IncomingHttpHeaders } from "node:http";
  import type { Readable, Writable } from "node:stream";

  interface Parser extends Writable {
    on(event: "field", listener: (name: string, value: string) => void): this;
    on(
      event: "file",
      listener: (
        name: string,
        stream: Readable,
        info: { filename?: string; mimeType: string },
      ) => void,
    ): this;
    on(event: "close", listener: () => void): this;
    on(event: "error", listener: (error: unknown) => void): this;
  }

  export default function Busboy(options: {
    headers: IncomingHttpHeaders;
    limits?: { fileSize?: number };
  }): Parser;
}
