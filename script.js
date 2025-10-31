let pokemonAleatorio;
// Variável global para guardar o Pokémon atual sorteado para adivinhar

/* ==================== FUNÇÃO: Buscar um Pokémon aleatório ==================== */
async function buscarPokemonAleatorio() {
  // Define uma função assíncrona chamada "buscarPokemonAleatorio"
  // "async" permite que a função use "await" para lidar com operações assíncronas, como requisições à internet
  // O termo "async" transforma essa função em uma função assíncrona.
  // Isso significa que ela pode conter comandos que demoram (como buscar dados da internet)
  // e que esses comandos não travam o funcionamento do restante do site.

  const id = Math.floor(Math.random() * 898) + 1;
  // Math.random() -> Gera número aleatório entre 0 e 1
  // Multiplicamos por 898 para pegar de 1 até 898 (quantidade de Pokémons conhecidos)
  // Math.floor() -> Arredonda para baixo para obter um número inteiro

  const url = `https://pokeapi.co/api/v2/pokemon/${id}`;
  // Monta a URL da API PokeAPI para buscar o Pokémon pelo ID sorteado

  const response = await fetch(url);
  // fetch(url) -> Faz uma requisição para a internet para buscar os dados do Pokémon
  // await -> Espera a resposta chegar antes de continuar o código

  const data = await response.json();
  // .json() -> Converte a resposta da API (que vem em texto) para objeto JavaScript

  return data;
  // Retorna o objeto Pokémon para quem chamou a função
}

/* ==================== FUNÇÃO: Mostrar as dicas e a imagem do Pokémon ==================== */
function exibirDicas(pokemon) {
  const dicas = document.getElementById("dicas");
  const imagemPokemon = document.getElementById("imagem-pokemon");

  dicas.innerHTML = `
                <p><strong>Tipo:</strong> ${pokemon.types
                  .map((type) => type.type.name)
                  .join(", ")}</p>
                <p><strong>Altura:</strong> ${pokemon.height / 10}m</p>
                <p><strong>Peso:</strong> ${pokemon.weight / 10}kg</p>
                <p><strong>Habilidades:</strong> ${pokemon.abilities
                  .map((ability) => ability.ability.name)
                  .join(", ")}</p>
            `;
  console.log(pokemon);
  // Sobre as dicas:
  // pokemon.types -> é uma lista de tipos (ex: fogo, água)
  // map() -> percorre cada tipo para pegar o nome
  // join(', ') -> junta os nomes separados por vírgula
  //
  // pokemon.height -> altura do Pokémon em decímetros (dividimos por 10 para metros)
  // pokemon.weight -> peso do Pokémon em hectogramas (dividimos por 10 para kg)

  imagemPokemon.src =
    pokemon.sprites.other["official-artwork"].front_default ||
    pokemon.sprites.front_default;
  // Define a imagem do Pokémon
  // Preferência para imagem oficial, caso não exista, usa outra padrão
}

/* ==================== FUNÇÃO: Verificar se o palpite está correto ==================== */
function verificarPalpite(palpite, pokemon) {
  const resultado = document.getElementById("resultado");

  const palpiteNormalizado = palpite.trim().toLowerCase();
  // .trim() -> Remove espaços em branco no início e fim
  // .toLowerCase() -> Converte todo o texto para minúsculas

  const nomePokemonNormalizado = pokemon.name.toLowerCase();
  // Também convertemos o nome correto para minúsculo para comparar de forma justa

  if (palpiteNormalizado === nomePokemonNormalizado) {
    // Se o palpite for exatamente igual ao nome do Pokémon
    resultado.textContent = "Parabéns! Você acertou!";
    resultado.className = "certo";
    // Mudamos a cor para verde

    document.getElementById("imagem-pokemon").style.filter = "none";
    document.getElementById("imagem-pokemon").style.opacity = "1";
    // Remove o filtro da imagem para mostrar ela claramente

    // Espera 3 segundos antes de iniciar novo jogo e poder ver a imagem
    setTimeout(iniciarNovoJogo, 3000); // Modificado aqui

    // Chama a função para iniciar um novo jogo
  } else {
    resultado.textContent = "Ops! Tente novamente.";
    resultado.className = "errado";
    // Muda a mensagem para vermelho informando que errou
  }
}

/* ==================== FUNÇÃO: Iniciar um Novo Jogo ==================== */
async function iniciarNovoJogo() {
  pokemonAleatorio = await buscarPokemonAleatorio();
  // Busca e guarda o novo Pokémon aleatório

  exibirDicas(pokemonAleatorio);
  // Mostra as dicas baseadas no novo Pokémon

  document.getElementById("entrada-palpite").value = "";
  // Limpa o campo de texto

  document.getElementById("resultado").textContent = "";
  // Limpa o resultado da tentativa anterior

  document.getElementById("imagem-pokemon").style.filter =
    "blur(5px) grayscale(100%) brightness(0) contrast(200%)";
  document.getElementById("imagem-pokemon").style.opacity = "0.7";
  // Aplica novamente o filtro de silhueta
}

/* ==================== EVENTO: Quando clicar no botão de enviar palpite ==================== */
document.getElementById("botao-palpite").addEventListener("click", function () {
  const palpite = document.getElementById("entrada-palpite").value;
  // Pega o que o jogador digitou no campo

  verificarPalpite(palpite, pokemonAleatorio);
  // Chama a função que verifica se o palpite está certo
});

/* ==================== INICIALIZAÇÃO: Quando a página terminar de carregar ==================== */
window.onload = iniciarNovoJogo;
// window.onload -> é chamado automaticamente quando a página termina de carregar
// Assim, o jogo já começa sem o jogador precisar clicar em nada
