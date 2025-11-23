import { Request, Response } from "express";
import { sseService } from "../services/sseService";

export const sseController = {
  handleSSE(req: Request, res: Response): void {
    const clientId = `client-${Date.now()}-${Math.random()}`;

    // Set SSE headers
    res.setHeader("Content-Type", "text/event-stream");
    res.setHeader("Cache-Control", "no-cache");
    res.setHeader("Connection", "keep-alive");
    res.setHeader("Access-Control-Allow-Origin", "*");

    // Send initial connection message
    res.write(`data: ${JSON.stringify({ type: "connected", clientId })}\n\n`);

    // Add client to SSE service
    sseService.addClient(clientId, res);

    // Handle client disconnect
    req.on("close", () => {
      sseService.removeClient(clientId);
    });
  },
};
