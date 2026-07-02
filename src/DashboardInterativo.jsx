import { useState, useEffect } from "react";

export default function DashboardInterativo() {
  const [largura, setLargura] = useState(window.innerWidth);
  const [segundos, setSegundos] = useState(0);
  const [timerAtivo, setTimerAtivo] = useState(false);

  // Efeito 1: Rastrear tamanho da janela
  useEffect(() => {
    const handleResize = () => {
      console.log("📏 Janela redimensionada para:", window.innerWidth);
      setLargura(window.innerWidth);
    };

    window.addEventListener("resize", handleResize);

    return () => {
      console.log("🧹 Removendo listener...");
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  // Efeito 2: Cronômetro
 useEffect(() => {
  let intervalo;

  if (timerAtivo) {
    console.log("⏱️ Cronômetro INICIADO");

    intervalo = setInterval(() => {
      setSegundos((s) => s + 1);
    }, 1000);
  }

  // Função de limpeza
  return () => {
    if (intervalo) {
      console.log("🛑 Limpando o intervalo do cronômetro...");
      clearInterval(intervalo);
    }
  };
}, [timerAtivo]);

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h2>Dashboard Interativo</h2>

      <div
        style={{
          marginBottom: "20px",
          padding: "10px",
          backgroundColor: "#f0f0f0",
        }}
      >
        <h3>Largura da Janela: {largura}px</h3>
        <p>Redimensione a janela para testar.</p>
      </div>

      <div
        style={{
          padding: "10px",
          backgroundColor: "#e0f7fa",
        }}
      >
        <h3>Cronômetro: {segundos}s</h3>

        <button onClick={() => setTimerAtivo(!timerAtivo)}>
          {timerAtivo ? "Pausar Cronômetro" : "Iniciar Cronômetro"}
        </button>
      </div>
    </div>
  );
}