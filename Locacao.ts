export class Locacao {
    constructor(
        private id: string,
        private filmeId: string,
        private clienteMatricula: string,
        private dataLocacao: Date,
        private dataDevolucao: Date | null = null
    ) {}

    public getId(): string { return this.id; }
    public getFilmeId(): string { return this.filmeId; }
    public getDataDevolucao(): Date | null { return this.dataDevolucao; }
    
    public registrarDevolucao(): void {
        this.dataDevolucao = new Date();
    }

    public toString(): string {
        const status = this.dataDevolucao ? `Devolvido` : "EM ABERTO";
        return `Locação ${this.id} | Filme: ${this.filmeId} | Cliente: ${this.clienteMatricula} | ${status}`;
    }
}