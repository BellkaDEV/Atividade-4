const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

app.post("/area", (req, res) => {
  console.log("Dados recebidos:", req.body);
  const { forma } = req.body || {};
  if (!forma) {
    return res.status(400).json({ erro: "Forma não informada" });
  }

  let area;
  if (forma === "circulo") {
    const raio = Number(req.body.raio);
    if (!Number.isFinite(raio) || raio <= 0) {
      return res.status(400).json({ erro: "Raio inválido" });
    }
    area = Math.PI * raio * raio;
  } else if (forma === "retangulo") {
    const largura = Number(req.body.largura);
    const altura = Number(req.body.altura);
    if (!Number.isFinite(largura) || largura <= 0 || !Number.isFinite(altura) || altura <= 0) {
      return res.status(400).json({ erro: "Largura/altura inválidas" });
    }
    area = largura * altura;
  } else if (forma === "triangulo") {
    const base = Number(req.body.base);
    const altura = Number(req.body.altura);
    if (!Number.isFinite(base) || base <= 0 || !Number.isFinite(altura) || altura <= 0) {
      return res.status(400).json({ erro: "Base/altura inválidas" });
    }
    area = (base * altura) / 2;
  } else {
    return res.status(400).json({ erro: "Forma desconhecida" });
  }

  res.json({ forma, area });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Servidor iniciado em http://localhost:${PORT}`);
});

