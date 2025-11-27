import * as readline from 'readline';
import { SistemaLocadora } from './Sistema';
import { Filme } from './Filme';
import { Cliente } from './Cliente';

const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
const question = (q: string) => new Promise<string>(res => rl.question(q, res));

async function main() {
    const sistema = new SistemaLocadora();

    while (true) {
        console.log('\n=== 🎬 SISTEMA DE LOCADORA 🎬 ===');
        console.log('1. Filmes (Catálogo)');
        console.log('2. Clientes (Membros)');
        console.log('3. Locações (Balcão)');
        console.log('0. Sair');
        
        const opcao = await question('Escolha uma opção: ');

        switch (opcao) {
            case '1':
                console.log('\n--- FILMES ---');
                console.log('1. Listar Filmes');
                console.log('2. Adicionar Filme');
                console.log('3. Remover Filme');
                const opF = await question('Opção: ');
                
                if (opF === '1') {
                    sistema.listarFilmes();
                }
                else if (opF === '2') {
                    const tit = await question('Título: ');
                    const dir = await question('Diretor: ');
                    const gen = await question('Gênero: ');
                    const ano = parseInt(await question('Ano: '));
                    sistema.adicionarFilme(new Filme(tit, dir, gen, ano, Date.now().toString()));
                    console.log('✅ Filme cadastrado!');
                }
                else if (opF === '3') {
                    // UX: Mostra a lista antes de pedir pra remover
                    sistema.listarFilmes(); 
                    console.log('--------------------------------');
                    const id = await question('Digite o ID do filme para remover: ');
                    sistema.removerFilme(id);
                }
                break;

            case '2':
                console.log('\n--- CLIENTES ---');
                console.log('1. Listar Clientes');
                console.log('2. Adicionar Cliente');
                const opC = await question('Opção: ');
                
                if (opC === '1') {
                    sistema.listarClientes();
                }
                else if (opC === '2') {
                    const nome = await question('Nome: ');
                    const end = await question('Endereço: ');
                    const tel = await question('Telefone: ');
                    const mat = Date.now().toString();
                    sistema.adicionarCliente(new Cliente(nome, end, tel, mat));
                    console.log(`✅ Cliente cadastrado! Matrícula: ${mat}`);
                }
                break;

            case '3':
                console.log('\n--- LOCAÇÕES ---');
                console.log('1. Alugar Filme');
                console.log('2. Devolver Filme');
                console.log('3. Histórico Geral');
                const opL = await question('Opção: ');
                
                if (opL === '1') {
                    // UX: Mostra disponíveis e clientes
                    console.log('\n👇 DADOS NECESSÁRIOS 👇');
                    sistema.listarFilmesDisponiveis();
                    sistema.listarClientes();
                    console.log('-------------------------');
                    
                    const fid = await question('ID do Filme: ');
                    const cid = await question('Matrícula do Cliente: ');
                    sistema.realizarLocacao(fid, cid);
                } 
                else if (opL === '2') {
                    // UX: Mostra apenas o que está pendente de devolução
                    console.log('\n👇 ITENS PENDENTES DE DEVOLUÇÃO 👇');
                    sistema.listarLocacoesAtivas();
                    console.log('-----------------------------------');
                    
                    const fid = await question('ID do Filme que está voltando: ');
                    sistema.devolverFilme(fid);
                } 
                else if (opL === '3') {
                    sistema.listarLocacoes();
                }
                break;

            case '0':
                rl.close();
                return;
            
            default:
                console.log('Opção inválida.');
        }
    }
}

main();