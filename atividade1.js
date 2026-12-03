//Atividade 1 Cadastro de livros 
//Etapa 1: Criando a classe. Crie uma classe chamada Livro.

class Livro {
    constructor(titulo, autor, ano, genero) {
        this.titulo = titulo
        this.autor = autor
        this.ano = ano
        this.genero = genero
    }
    apresentarLivro() {
        return `Título: ${this.titulo}\nAutor: ${this.autor}\nAno de publicação: ${this.ano}\nGênero literário: ${this.genero}.\n`
    }
}

const livro1 = new Livro("O Vencedor", "João Alves", 2010, "autoajuda")
const livro2 = new Livro("Destruído", "João Alves", 2013, "autoajuda")
const livro3 = new Livro("Fortalecido", "João Alves", 2023, "autoajuda")

console.log(livro1.titulo);
console.log(livro1.apresentarLivro());
console.log(livro2.apresentarLivro());
console.log(livro3.apresentarLivro());

livro2.genero = "romance"
console.log(livro2.apresentarLivro());


