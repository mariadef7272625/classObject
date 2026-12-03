
class Funcionario {
    constructor(nome, cargo, salario, horasTrabalhadas) {
        this.nome = nome
        this.cargo = cargo
        this.salario = salario
        this.horasTrabalhadas = horasTrabalhadas
    }
    mostrarDados() {
        return `Funcionário: Nome ${this.nome}\nCargo: ${this.cargo}\nSalario: ${this.salario}\nHoras Trabalhadas: ${this.horasTrabalhadas}.\n`
    }
    aumentarSalario(novoSalario) {
        this.salario += this.salario * novoSalario
    }
}
let funcionario1 = new Funcionario("Antonio", "caixa", 3000, 50)
let funcionario2 = new Funcionario("José", "repositor", 3200, 60)

console.log(funcionario1.mostrarDados())
funcionario1.aumentarSalario(0.10)
console.log(funcionario1.mostrarDados())

console.log(funcionario2.mostrarDados())
funcionario2.aumentarSalario(0.15)
console.log(funcionario2.mostrarDados())

funcionario1.cargo = "supervisor"
console.log(funcionario1);

