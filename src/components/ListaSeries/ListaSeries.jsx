import { useState } from "react";

export default function ListaSeries() {
  const [series , setSeries] = useState ( [

    {
      id:1,
      titulo:"The Good Place",
      categoria:"comédia",
      descricão: "Uma comédia leve sobre ética e amizade"

    },
      "The Good Place",
      "Brooklyn Nine-Nine",
      "Unbreakable Kimmy Schmidt",
      "Never Have I Ever",
      "Emily in Paris",
      "Queer Eye",
      "Nailed It!",
      "Cobra Kai",
  ]);

  const [novaSerie, setNovaSerie] = useState("")

  function adicionarSeries() {
    setSeries([...series, novaSerie])
    setNovaSerie("")
  }
  return (
    <section className="container">
      <h2 className="section-title">Séries (Netflix) — Renderizadas de um Array</h2>

      <input type="text" 
      value={novaSerie}
      onChange={(e) => setNovaSerie(e.target.value)}
      placeholder="Digite o nome da série"

      />

      <button onClick={adicionarSeries}>Adicionar</button>

      <div className="grid">
        {series.map((serie)=> (
          <ul>
            <li>{serie}</li>
          </ul>
        ))}
      </div>
    </section>
  );
}
