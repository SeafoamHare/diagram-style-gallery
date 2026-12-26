declare function atob(text: string): string;
declare function btoa(text: string): string;
declare class TextEncoder { encode(text: string): Uint8Array; }
declare class TextDecoder {
  constructor(label?: string, options?: { fatal?: boolean });
  decode(bytes: Uint8Array): string;
}
declare class URLSearchParams { constructor(values: Record<string, string>); }
