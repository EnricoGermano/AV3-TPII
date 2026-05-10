"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const processo_1 = __importDefault(require("../abstracoes/processo"));
const armazem_1 = __importDefault(require("../dominio/armazem"));
const cliente_1 = __importDefault(require("../modelos/cliente"));
const cadastroDocumentosCliente_1 = __importDefault(require("./cadastroDocumentosCliente"));
class CadastroClienteDependente extends processo_1.default {
    processar() {
        const armazem = armazem_1.default.InstanciaUnica;
        const titulares = armazem.Clientes.filter(c => c.Titular == undefined);
        if (titulares.length === 0) {
            console.log('Nenhum titular cadastrado!');
            return;
        }
        console.log('Titulares disponiveis:');
        titulares.forEach((titular, indice) => console.log(`${indice + 1} - ${titular.Nome}`));
        let indiceTitular = -1;
        while (true) {
            const opcao = this.entrada.receberNumero('Escolha o titular:');
            indiceTitular = opcao - 1;
            if (Number.isInteger(opcao) && indiceTitular >= 0 && indiceTitular < titulares.length) {
                break;
            }
            console.log('Titular invalido! Informe um numero da lista.');
        }
        const titular = titulares[indiceTitular];
        const nome = this.entrada.receberTexto('Nome do dependente?');
        const nomeSocial = this.entrada.receberTexto('Nome social do dependente?');
        const dataNascimento = this.entrada.receberData('Data de nascimento?');
        const dependente = new cliente_1.default(nome, nomeSocial, dataNascimento);
        if (titular.Endereco) {
            dependente.Endereco = titular.Endereco.clonar();
        }
        titular.Telefones.forEach(telefone => {
            dependente.addTelefone(telefone.clonar());
        });
        this.processo = new cadastroDocumentosCliente_1.default(dependente);
        this.processo.processar();
        dependente.Titular = titular;
        titular.addDependente(dependente);
        armazem.Clientes.push(dependente);
        console.log('Dependente cadastrado com sucesso!');
    }
}
exports.default = CadastroClienteDependente;
