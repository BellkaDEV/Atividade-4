import React, { useState } from "react";

export default function App() {
  const [forma, setForma] = useState("");
  const [medidas, setMedidas] = useState({ raio: "", largura: "", altura: "", base: "" });
  const [resultado, setResultado] = useState(null);
  const [erro, setErro] = useState("");
  const [carregando, setCarregando] = useState(false);

  function atualizarMedida(campo, valor) {
    setMedidas((m) => ({ ...m, [campo]: valor }));
  }

  async function calcularArea() {
    setErro("");
    setResultado(null);

    if (!forma) {
      setErro("Selecione uma forma");
      return;
    }

    let body = { forma };
    if (forma === "circulo") {
      const raio = Number(medidas.raio);
      if (!Number.isFinite(raio) || raio <= 0) {
        setErro("Informe um raio válido");
        return;
      }
      body.raio = raio;
    } else if (forma === "retangulo") {
      const largura = Number(medidas.largura);
      const altura = Number(medidas.altura);
      if (!Number.isFinite(largura) || largura <= 0 || !Number.isFinite(altura) || altura <= 0) {
        setErro("Informe largura e altura válidas");
        return;
      }
      body.largura = largura;
      body.altura = altura;
    } else if (forma === "triangulo") {
      const base = Number(medidas.base);
      const altura = Number(medidas.altura);
      if (!Number.isFinite(base) || base <= 0 || !Number.isFinite(altura) || altura <= 0) {
        setErro("Informe base e altura válidas");
        return;
      }
      body.base = base;
      body.altura = altura;
    }

    try {
      setCarregando(true);
      const resp = await fetch("http://localhost:3000/area", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      if (!resp.ok) {
        const erroJson = await resp.json().catch(() => ({}));
        setErro(erroJson?.erro || "Erro ao calcular área");
        return;
      }
      const data = await resp.json();
      setResultado(data.area);
    } catch (e) {
      setErro("Falha de conexão com o servidor");
    } finally {
      setCarregando(false);
    }
  }

  return (
    <div className="container">
      <div className="card">
        <h1 className="title">GeoTech • Calculadora de Áreas</h1>

        <div className="row">
          <span className="label">Forma</span>
          <select className="select" value={forma} onChange={(e) => setForma(e.target.value)}>
            <option value="">Selecione</option>
            <option value="circulo">Círculo</option>
            <option value="retangulo">Retângulo</option>
            <option value="triangulo">Triângulo</option>
          </select>
        </div>

      {forma === "circulo" && (
        <div className="row">
          <span className="label">Raio</span>
          <input className="input" type="number" step="any" value={medidas.raio} onChange={(e) => atualizarMedida("raio", e.target.value)} />
        </div>
      )}

      {forma === "retangulo" && (
        <div className="grid">
          <div className="row">
            <span className="label">Largura</span>
            <input className="input" type="number" step="any" value={medidas.largura} onChange={(e) => atualizarMedida("largura", e.target.value)} />
          </div>
          <div className="row">
            <span className="label">Altura</span>
            <input className="input" type="number" step="any" value={medidas.altura} onChange={(e) => atualizarMedida("altura", e.target.value)} />
          </div>
        </div>
      )}

      {forma === "triangulo" && (
        <div className="grid">
          <div className="row">
            <span className="label">Base</span>
            <input className="input" type="number" step="any" value={medidas.base} onChange={(e) => atualizarMedida("base", e.target.value)} />
          </div>
          <div className="row">
            <span className="label">Altura</span>
            <input className="input" type="number" step="any" value={medidas.altura} onChange={(e) => atualizarMedida("altura", e.target.value)} />
          </div>
        </div>
      )}

      <div className="actions">
        <button className="button" onClick={calcularArea} disabled={carregando}>
          {carregando ? "Calculando..." : "Calcular Área"}
        </button>
      </div>

      {erro && (
        <div className="status error">{erro}</div>
      )}

      {resultado !== null && (
        <div className="status result">Área: {resultado}</div>
      )}
      </div>
    </div>
  );
}
