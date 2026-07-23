O código abaixo apresenta alguns erros e está
incompleto. Sua tarefa é:


1.      
Corrigir os erros encontrados.


2.      
Fazer o componente renderizar corretamente.


3.      
Adicionar uma imagem para cada personagem.


4.      
Exibir o nome e a descrição de
cada personagem.

Código 1 

function
App() {
 
  const personagens = [
    {
      nome: "Mario",
      descricao: "Encanador mais famoso
dos videogames."
    },
    {
      nome: "Sonic",
      descricao: "O ouriço mais rápido do
mundo."
    },
    {
      nome: "Pikachu",
      descricao: "Pokémon do tipo
elétrico."
    }
  ]
 
  return (
    <div>
      <h1>Personagens</h1>
 
      {personagens.map((item) => (
        <div>
          <h2>{item.nome}</h2>
          <p>{item.descricao}</p>
 
          {/* Adicione a imagem aqui */}
 
        </div>
      ))}
 
    </div>
  )
}
 
export
default App
