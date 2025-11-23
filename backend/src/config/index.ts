import dotenv from "dotenv";

dotenv.config();

interface Config {
  port: number;
  databaseUrl: string;
  nodeEnv: string;
}

const config: Config = {
  port: parseInt(process.env.PORT || "5000", 10),
  databaseUrl: process.env.DATABASE_URL || "",
  nodeEnv: process.env.NODE_ENV || "development",
};

if (!config.databaseUrl) {
  throw new Error("DATABASE_URL is required in .env file");
}

export default config;
