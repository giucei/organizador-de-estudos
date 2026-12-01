
import "dotenv/config";
import express from "express";
import cors from "cors";
import { prisma } from "./utils/prisma.js";
import authRoutes from "./routes/auth.routes.js";
import userRoutes from "./routes/user.routes.js";
import subjectRoutes from "./routes/subject.routes.js";
import taskRoutes from "./routes/task.routes.js";
import { errorHandler, notFoundHandler } from "./middlewares/error-handler.js";

const app = express();
const allowedOrigins = (process.env.FRONTEND_URL || "http://localhost:5173")
  .split(",")
  .map((origin) => origin.trim());

app.use(cors({ origin: allowedOrigins }));
app.use(express.json({ limit: "1mb" }));

app.get("/", (req, res) => {
  res.json({
    mensagem: "Organizador de Estudos API funcionando!",
    versao: "1.0.0",
  });
});

async function checkDatabase(req, res) {
  try {
    const totalUsuarios = await prisma.usuario.count();
    res.json({
      mensagem: "Conexão com o banco funcionando!",
      usuariosCadastrados: totalUsuarios,
    });
  } catch (error) {
    console.error("Falha na verificação do banco de dados:", error);
    res.status(503).json({
      mensagem: "MySQL/MariaDB indisponível. Verifique o serviço e a configuração DATABASE_URL.",
      codigo: "DATABASE_UNAVAILABLE",
    });
  }
}

app.get("/teste-banco", checkDatabase);
app.get("/health/db", checkDatabase);
app.use("/auth", authRoutes);
app.use("/usuarios", userRoutes);
app.use("/disciplinas", subjectRoutes);
app.use("/tarefas", taskRoutes);
app.use(notFoundHandler);
app.use(errorHandler);

const PORT = process.env.PORT || 3000;

const server = app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});

function shutdown() {
  server.close(async () => {
    await prisma.$disconnect();
    process.exit(0);
  });
}

process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);

export default app;
