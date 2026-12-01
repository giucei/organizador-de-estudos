
import "dotenv/config";
import { PrismaClient } from "@prisma/client";
import { PrismaMariaDb } from "@prisma/adapter-mariadb";

const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
  throw new Error("DATABASE_URL não definida. Configure a variável no ambiente do backend.");
}

let databaseUrl;
try {
  databaseUrl = new URL(connectionString);
} catch {
  throw new Error("DATABASE_URL inválida. Use uma URL MySQL/MariaDB válida.");
}

if (!['mysql:', 'mariadb:'].includes(databaseUrl.protocol)) {
  throw new Error("DATABASE_URL deve usar o protocolo mysql:// ou mariadb://.");
}

const database = decodeURIComponent(databaseUrl.pathname.replace(/^\//, ""));
if (!database) {
  throw new Error("DATABASE_URL precisa informar o nome do banco de dados.");
}

const adapter = new PrismaMariaDb({
  host: databaseUrl.hostname,
  port: Number(databaseUrl.port || 3306),
  user: decodeURIComponent(databaseUrl.username),
  password: decodeURIComponent(databaseUrl.password),
  database,
});

export const prisma = new PrismaClient({ adapter });

