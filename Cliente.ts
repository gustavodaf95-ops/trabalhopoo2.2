import { Pessoa } from "./Pessoa";

export class Cliente extends Pessoa {
    constructor(
        nome: string,
        endereco: string,
        telefone: string,
        private numeroMatricula: string
    ) {
        super(nome, endereco, telefone);
    }

    public getNumeroMatricula(): string { return this.numeroMatricula; }

    public exibirDetalhes(): string {
        return `Matrícula: ${this.numeroMatricula} | Nome: ${this.nome} | Tel: ${this.telefone}`;
    }
}