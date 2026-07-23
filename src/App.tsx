import "./App.css";

function App() {
  const personagens = [
    {
      nome: "Mario",
      descricao: "Encanador mais famoso dos videogames.",
      imagem: "/images/mario.svg",
    },
    {
      nome: "Sonic",
      descricao: "O ourico mais rapido do mundo.",
      imagem: "/images/sonic.svg",
    },
    {
      nome: "Pikachu",
      descricao: "Pokemon do tipo eletrico.",
      imagem: "/images/pikachu.svg",
    },
  ];

  return (
    <main className="app">
      <h1>Personagens</h1>

      <section className="lista-personagens">
        {personagens.map((item) => (
          <article className="card-personagem" key={item.nome}>
            <img
              src={item.imagem}
              alt={item.nome}
              className="imagem-personagem"
            />
            <h2>{item.nome}</h2>
            <p>{item.descricao}</p>
          </article>
        ))}
      </section>
    </main>
  );
}

export default App;
