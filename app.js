const biblioteca = require("./biblioteca");

biblioteca.adicionarLivro("Dom Casmurro", "Machado de Assis", 1899, "Romance");
biblioteca.adicionarLivro("Memórias Póstumas de Brás Cubas", "Machado de Assis", 1881, "Romance");
biblioteca.adicionarLivro("O Cortiço", "Aluísio Azevedo", 1890, "Naturalismo");
biblioteca.adicionarLivro("Vidas Secas", "Graciliano Ramos", 1938, "Romance");
biblioteca.adicionarLivro("Capitães da Areia", "Jorge Amado", 1937, "Romance");
biblioteca.adicionarLivro("Iracema", "José de Alencar", 1865, "Romance");


biblioteca.listarLivros();


biblioteca.buscarLivroPorTitulo("vidas secas");
biblioteca.buscarLivrosPorAutor("Machado de Assis");


biblioteca.editarLivro(1, { genero: "Clássico" });
biblioteca.alterarDisponibilidade(4, false);


biblioteca.listarLivrosDisponiveis();


biblioteca.listarLivrosPorGenero("Romance");
biblioteca.ordenarLivrosPorAno("crescente");
biblioteca.ordenarLivrosPorAno("decrescente");


biblioteca.registrarEmprestimo(2, "Carlos", "30/09/2025");
biblioteca.registrarEmprestimo(2, "João", "15/10/2025"); 
biblioteca.gerarRelatorioEmprestimos();


biblioteca.removerLivro(6);
biblioteca.listarLivros();
