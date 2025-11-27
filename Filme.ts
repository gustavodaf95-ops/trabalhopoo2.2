export class Filme {
    constructor(
        private titulo: string,
        private diretor: string,
        private genero: string,
        private anoLancamento: number,
        private id: string,
        private disponivel: boolean = true
    ) {}

    public getId(): string { return this.id; }
    public getTitulo(): string { return this.titulo; }
    public isDisponivel(): boolean { return this.disponivel; }
    public setDisponivel(status: boolean): void { this.disponivel = status; }
    public setTitulo(novoTitulo: string): void { this.titulo = novoTitulo; }

    public toString(): string {
        return `[${this.disponivel ? 'DISPONÍVEL' : 'LOCADO'}] ID: ${this.id} | ${this.titulo} (${this.anoLancamento})`;
    }
}