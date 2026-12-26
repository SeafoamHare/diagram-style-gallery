import { llmsText } from "../documents/agent-guide";

export const GET = () => new Response(llmsText);
