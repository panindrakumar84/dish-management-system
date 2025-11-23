import { pool } from "@/config/database";
import { PoolClient } from "pg";

type SSEClient = {
  id: string;
  res: any;
};

class SSEService {
  private clients: SSEClient[] = [];
  private listenClient: PoolClient | null = null;

  async initialize() {
    try {
      this.listenClient = await pool.connect();
      await this.listenClient.query("LISTEN dish_updates");

      this.listenClient.on("notification", (msg) => {
        if (msg.channel === "dish_updates" && msg.payload) {
          this.broadcast(msg.payload);
        }
      });

      console.log("SSE Service initialized - listening for dish_updates");
    } catch (error) {
      console.error("Failed to initialize SSE service:", error);
    }
  }

  addClient(clientId: string, res: any) {
    const client = { id: clientId, res };
    this.clients.push(client);
    console.log(`Client ${clientId} connected. Total: ${this.clients.length}`);
  }

  removeClient(clientId: string) {
    this.clients = this.clients.filter((client) => client.id !== clientId);
    console.log(
      `Client ${clientId} disconnected. Total: ${this.clients.length}`
    );
  }

  broadcast(data: string) {
    this.clients.forEach((client) => {
      client.res.write(`data: ${data}\n\n`);
    });
  }

  async shutdown() {
    if (this.listenClient) {
      await this.listenClient.query("UNLISTEN dish_updates");
      this.listenClient.release();
    }
  }
}

export const sseService = new SSEService();
