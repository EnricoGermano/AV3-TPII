"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const processo_1 = __importDefault(require("../abstracoes/processo"));
const armazem_1 = __importDefault(require("../dominio/armazem"));
class ExclusaoCliente extends processo_1.default {
    processar() {
        const armazem = armazem_1.default.InstanciaUnica;
        const clientes = armazem.Clientes;
        if (clientes.length === 0) {
            console.log('Nenhum cliente cadastrado para exclusao!');
            return;
        }
        console.log('Clientes disponiveis para exclusao:');
        clientes.forEach((cliente, indice) => {
            const tipo = cliente.Titular == undefined ? 'Titular' : 'Dependente';
            console.log(`${indice + 1} - ${cliente.Nome} (${tipo})`);
        });
        const indice = this.entrada.receberNumero('Escolha o cliente para excluir:') - 1;
        if (indice < 0 || indice >= clientes.length) {
            console.log('Cliente invalido!');
            return;
        }
        const clienteSelecionado = clientes[indice];
        if (clienteSelecionado.Titular == undefined) {
            clienteSelecionado.Dependentes.forEach(dependente => {
                this.removerCliente(armazem.Clientes, dependente);
            });
        }
        else {
            clienteSelecionado.Titular.removeDependente(clienteSelecionado);
        }
        this.removerCliente(armazem.Clientes, clienteSelecionado);
        console.log('Cliente excluido com sucesso!');
    }
    removerCliente(clientes, cliente) {
        const indice = clientes.indexOf(cliente);
        if (indice >= 0) {
            clientes.splice(indice, 1);
        }
    }
}
exports.default = ExclusaoCliente;
