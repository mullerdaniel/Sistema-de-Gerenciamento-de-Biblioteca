let livros = [];
let emprestimos = [];
let proximoId = 1; 

// FUNÇÃO PARA ADICIONAR LIVRO
function adicionarLivro(titulo, autor, ano, genero) {
  const livroExiste = livros.some(
    (livro) => livro.titulo.toLowerCase() === titulo.toLowerCase()
  );

  if (livroExiste) {
    console.log(`\nO livro "${titulo}" já existe no catálogo!`);
    return;
  }

  const novoLivro = {
    id: proximoId++,  
    titulo,
    autor,
    ano,
    genero,
    disponivel: true,
  };

  livros.push(novoLivro);
  console.log(`\nO Livro "${titulo}" foi adicionado com sucesso!`);
}

// FUNÇÃO PARA LISTAR OS LIVROS
function listarLivros() {
  console.log("\n\n----- Todos os Livros -----\n\n");
  console.log(livros);
}

// FUNÇÃO PARA BUSCAR LIVRO PELO TÍTULO
function buscarLivroPorTitulo(titulo) {
  const livro = livros.find((l) => l.titulo.toLowerCase() === titulo.toLowerCase());
  if (livro) console.table([livro]);
  else console.log(`\nNenhum livro encontrado com o título "${titulo}".`);
}

// FUNÇÃO PARA BUSCAR LIVRO PELO AUTOR
function buscarLivrosPorAutor(autor) {
  const resultados = livros.filter((l) => l.autor.toLowerCase() === autor.toLowerCase());
  console.log(resultados);
}

// FUNÇÃO PARA EDITAR O LIVRO
function editarLivro(id, novosDados) {
  const livro = livros.find((l) => l.id === id);
  if(livro) {
    Object.assign(livro, novosDados);
    console.log(`\nID ${id} do livro atualizada!`);
  } else {
    console.log(`\nID ${id} do livro não encontrada!`);
  }
}

// FUNÇÃO PARA ALTERAR DISPONIBILIDADE
function alterarDisponibilidade(id, disponivel) {
  const livro = livros.find((l) => l.id === id);
  if(livro) {
    livro.disponivel = disponivel;
    console.log(`\nID ${id} agora está ${disponivel ? "disponível" : "emprestado"}.`);
  }
}

// FUNÇÃO PARA REMOVER O LIVRO
function removerLivro(id) {
  livros = livros.filter((l) => l.id !== id);
  console.log(`\nO livro foi removido (ID ${id}).`);
}

// FUNÇÃO PARA LISTAR LIVRO POR GÊNERO
function listarLivrosPorGenero(genero) {
  console.log(livros.filter((l) => l.genero.toLowerCase() === genero.toLowerCase()));
}

// FUNÇÃO PARA ORDENAR OS LIVROS PELO ANO
function ordenarLivrosPorAno(ordem = "crescente") {
  const ordenados = [...livros].sort((a, b) =>
    ordem === "crescente" ? a.ano - b.ano : b.ano - a.ano
  );
  console.table(ordenados);
}

// FUNÇÃO PARA LISTAR TODOS OS LIVROS DISPONÍVEIS
function listarLivrosDisponiveis() {
  console.log(livros.filter((l) => l.disponivel));
}

// FUNÇÃO PARA REGISTRAR EMPRÉSTIMOS
function registrarEmprestimo(idLivro, nomePessoa, dataDevolucao) {
  const livro = livros.find((l) => l.id === idLivro);
  if (!livro) return console.log(`\nLivro ID ${idLivro} não encontrado.`);
  if (!livro.disponivel) return console.log(`\nO livro "${livro.titulo}" já está emprestado.`);

  livro.disponivel = false;

  emprestimos.push({
    idLivro,
    titulo: livro.titulo,
    nomePessoa,
    dataEmprestimo: new Date().toLocaleDateString("pt-BR"),
    dataDevolucao,
  });

  console.log(`\n"${livro.titulo}" emprestado para ${nomePessoa}.`);
}

// FUNÇÃO PARA GERAR RELATÓRIO DE EMPRÉSTIMOS
function gerarRelatorioEmprestimos() {
  console.log(emprestimos);
}

// EXPORTA FUNÇÕES CORRETAMENTE
module.exports = {
  adicionarLivro,
  listarLivros,
  buscarLivroPorTitulo,
  buscarLivrosPorAutor,
  editarLivro,
  alterarDisponibilidade,
  removerLivro,
  listarLivrosPorGenero,
  ordenarLivrosPorAno,
  listarLivrosDisponiveis,
  registrarEmprestimo,
  gerarRelatorioEmprestimos,
};
