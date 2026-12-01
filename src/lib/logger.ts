export const logger = {
  error: (message: string, meta?: Record<string, unknown>) =>
    console.error(JSON.stringify({ level: "error", message, time: new Date().toISOString(), ...meta })),
};
