export abstract class Pessoa {
    constructor(
        protected nome: string,
        protected endereco: string,
        protected telefone: string
    ) {}

    public getNome(): string { return this.nome; }
    public abstract exibirDetalhes(): string;
}