import Vapi from "@vapi-ai/web";

const apiKey = process.env.NEXT_PUBLIC_VAPI_API_KEY;

export const vapiEnabled = Boolean(apiKey && process.env.NEXT_PUBLIC_VAPI_WORKFLOW_ID);

export const vapi = vapiEnabled ? new Vapi(apiKey!) : null;
