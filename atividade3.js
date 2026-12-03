class Jogo {
    constructor(nome, genero, plataforma, horasJogadas, nota) {
        this.nome = nome
        this.genero = genero
        this.plataforma = plataforma
        this.horasJogadas = horasJogadas
        this.nota = nota
    }

mostrarJogo() {
    return `Jogo: Nome ${this.nome}\nGenero: ${this.genero}\nPlataforma: ${this.plataforma}\nHoras Jogadas: ${this.horasJogadas}\nNota: ${this.nota}.\n`
}

registrarHoras(horas) {
    this.horasJogadas = this.horasJogadas + horas;
}

avaliarJogo(novaNota) {

    if (novaNota >= 0 && novaNota <= 10) {
        this.nota = novaNota;
    } else {
        console.log("Nota inválida!");
    }
}
}
const jogo1 = new Jogo("EA Sports FC 26", "Esportes", "PS5", 120, 8.5);
const jogo2 = new Jogo("Football Manager", "Esportes / Simulação", "PC", 350, 9.5);
const jogo3 = new Jogo("Rocket League", "Esportes / Arcade", "Xbox", 80, 9.0);

jogo1.registrarHoras(5);
jogo2.registrarHoras(12);

jogo1.avaliarJogo(9);
jogo2.avaliarJogo(11);

jogo3.horasJogadas = 90;

console.log(jogo1.mostrarJogo());
console.log(jogo2.mostrarJogo());
console.log(jogo3.mostrarJogo());





