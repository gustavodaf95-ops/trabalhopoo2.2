import * as fs from 'fs';
import { Filme } from './Filme';
import { Cliente } from './Cliente';
import { Locacao } from './Locacao';

export class SistemaLocadora {
    private readonly fileFilmes = 'filmes.json';
    private readonly fileClientes = 'clientes.json';
    private readonly fileLocacoes = 'locacoes.json';

    // DADOS
    private filmes: Filme[] = [
        new Filme("O Poderoso Chefão", "Coppola", "Drama", 1972, "101"),
        new Filme("Matrix", "Wachowski", "Sci-Fi", 1999, "102"),
        new Filme("Interestelar", "Christopher Nolan", "Sci-Fi", 2014, "103"),
        new Filme("O Senhor dos Anéis", "Peter Jackson", "Fantasia", 2001, "104"),
        new Filme("Vingadores: Ultimato", "Russo Bros", "Ação", 2019, "105"),
        new Filme("Parasita", "Bong Joon-ho", "Drama", 2019, "106"),
        new Filme("Cidade de Deus", "Fernando Meirelles", "Drama", 2002, "107"),
        new Filme("Toy Story", "John Lasseter", "Animação", 1995, "108"),
        new Filme("Coringa", "Todd Phillips", "Drama", 2019, "109"),
        new Filme("Pulp Fiction", "Tarantino", "Crime", 1994, "110")
    ];

    private clientes: Cliente[] = [
        new Cliente("João Silva", "Rua das Flores, 123", "1199999999", "C001"),
        new Cliente("Maria Oliveira", "Av. Paulista, 1000", "1188888888", "C002"),
        new Cliente("Pedro Santos", "Praça da Sé, 10", "1177777777", "C003")
    ];

    private locacoes: Locacao[] = [];

    constructor() {
        this.carregarDados();
        this.salvarDados();
    }

    // --- FILMES ---
    public adicionarFilme(filme: Filme): void {
        this.filmes.push(filme);
        this.salvarDados();
    }

    public listarFilmes(): void {
        console.log('\n=== 🎬 CATÁLOGO DE FILMES 🎬 ===');
        this.filmes.forEach(f => console.log(f.toString()));
    }

    public listarFilmesDisponiveis(): void {
        console.log('\n=== 🟢 FILMES DISPONÍVEIS ===');
        const disponiveis = this.filmes.filter(f => f.isDisponivel());
        if (disponiveis.length === 0) console.log("Tudo alugado!");
        else disponiveis.forEach(f => console.log(f.toString()));
    }

    public removerFilme(id: string): void {
        const inicial = this.filmes.length;
        this.filmes = this.filmes.filter(f => f.getId() !== id);
        if (this.filmes.length < inicial) {
            this.salvarDados();
            console.log("✅ Filme removido.");
        } else {
            console.log("❌ ID não encontrado.");
        }
    }

    // --- CLIENTES ---
    public adicionarCliente(cliente: Cliente): void {
        this.clientes.push(cliente);
        this.salvarDados();
    }

    public listarClientes(): void {
        console.log('\n=== 👥 LISTA DE CLIENTES 👥 ===');
        this.clientes.forEach(c => console.log(c.exibirDetalhes()));
    }

    // --- LOCAÇÕES ---
    public realizarLocacao(filmeId: string, matricula: string): void {
        const filme = this.filmes.find(f => f.getId() === filmeId);
        const cliente = this.clientes.find(c => c.getNumeroMatricula() === matricula);

        if (!filme) { console.log("❌ Filme não encontrado."); return; }
        if (!cliente) { console.log("❌ Cliente não encontrado."); return; }
        if (!filme.isDisponivel()) { console.log("❌ Filme já alugado."); return; }

        const idLocacao = Date.now().toString();
        this.locacoes.push(new Locacao(idLocacao, filmeId, matricula, new Date()));
        filme.setDisponivel(false);
        this.salvarDados();
        console.log(`✅ Sucesso! ID Locação: ${idLocacao}`);
    }

    public devolverFilme(filmeId: string): void {
        const locacao = this.locacoes.find(l => l.getFilmeId() === filmeId && l.getDataDevolucao() === null);
        const filme = this.filmes.find(f => f.getId() === filmeId);

        if (locacao && filme) {
            locacao.registrarDevolucao();
            filme.setDisponivel(true);
            this.salvarDados();
            console.log("✅ Devolução registrada!");
        } else {
            console.log("❌ Nenhuma locação ativa para este filme.");
        }
    }

    public listarLocacoes(): void {
        console.log('\n=== 📋 HISTÓRICO GERAL ===');
        if (this.locacoes.length === 0) console.log("Vazio.");
        else this.locacoes.forEach(l => console.log(l.toString()));
    }

    // NOVO: Mostra só o que precisa ser devolvido
    public listarLocacoesAtivas(): void {
        console.log('\n=== ⏳ PENDENTES DE DEVOLUÇÃO ===');
        const ativas = this.locacoes.filter(l => l.getDataDevolucao() === null);
        
        if (ativas.length === 0) console.log("Nenhuma pendência. Tudo devolvido!");
        else ativas.forEach(l => console.log(l.toString()));
    }

    // --- ARQUIVOS ---
    private salvarDados(): void {
        fs.writeFileSync(this.fileFilmes, JSON.stringify(this.filmes, null, 2));
        fs.writeFileSync(this.fileClientes, JSON.stringify(this.clientes, null, 2));
        fs.writeFileSync(this.fileLocacoes, JSON.stringify(this.locacoes, null, 2));
    }

    private carregarDados(): void {
        if (fs.existsSync(this.fileFilmes)) {
            const d = JSON.parse(fs.readFileSync(this.fileFilmes, 'utf-8'));
            this.filmes = d.map((x: any) => new Filme(x.titulo, x.diretor, x.genero, x.anoLancamento, x.id, x.disponivel));
        }
        if (fs.existsSync(this.fileClientes)) {
            const d = JSON.parse(fs.readFileSync(this.fileClientes, 'utf-8'));
            this.clientes = d.map((x: any) => new Cliente(x.nome, x.endereco, x.telefone, x.numeroMatricula));
        }
        if (fs.existsSync(this.fileLocacoes)) {
            const d = JSON.parse(fs.readFileSync(this.fileLocacoes, 'utf-8'));
            this.locacoes = d.map((x: any) => new Locacao(x.id, x.filmeId, x.clienteMatricula, new Date(x.dataLocacao), x.dataDevolucao ? new Date(x.dataDevolucao) : null));
        }
    }
}