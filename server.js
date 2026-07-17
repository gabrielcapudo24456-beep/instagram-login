require("dotenv").config();
const { Pool } = require("pg");
const express = require("express");
const path = require("path");

const app = express();
const PORT = 3000;

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: {
    rejectUnauthorized: false
  }
});

app.use(express.json());
app.use(express.static(__dirname));

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});


// CADASTRO
app.post("/cadastro", async (req, res) => {
  const { usuario, senha } = req.body;

  try {
    await pool.query(
      "INSERT INTO usuarios (usuario, senha) VALUES ($1, $2)",
      [usuario, senha]
    );

    res.json({
      sucesso: true,
      mensagem: "Cadastro realizado com sucesso!"
    });

  } catch (erro) {
    console.log(erro);

    res.status(500).json({
      sucesso: false,
      mensagem: "Erro ao cadastrar usuário"
    });
  }
});


// LOGIN
app.post("/login", async (req, res) => {
  const { usuario, senha } = req.body;

  try {
    const resultado = await pool.query(
      "SELECT * FROM usuarios WHERE usuario = $1 AND senha = $2",
      [usuario, senha]
    );

    if (resultado.rows.length > 0) {
      return res.json({
        sucesso: true,
        mensagem: "Login realizado com sucesso!"
      });
    }

    res.status(401).json({
      sucesso: false,
      mensagem: "Usuário ou senha incorretos."
    });

  } catch (erro) {
    console.log(erro);

    res.status(500).json({
      sucesso: false,
      mensagem: "Erro no servidor"
    });
  }
});


pool.query("SELECT NOW()")
.then(() => {
  console.log("Banco Neon conectado!");
})
.catch((erro) => {
  console.log("Erro no Neon:");
  console.log(erro.message);
});


app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});
