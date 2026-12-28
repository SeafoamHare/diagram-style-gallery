export class ParseError extends Error {
  constructor(line, code, detail) {
    super(code);
    this.line = line;
    this.code = code;
    this.detail = detail || "";
  }
}
