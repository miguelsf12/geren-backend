import express from "express";
import cors from "cors";
const app = express();
import authRoutes from "./auth/routes/auth.js";

app.use(cors());
app.use(express.json());
app.use("/public", express.static("src/public"));

// Rotas
app.use("/user/auth", authRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});
