"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const processo_1 = __importDefault(require("../abstracoes/processo"));
const armazem_1 = __importDefault(require("../dominio/armazem"));
const impressorCliente_1 = __importDefault(require("../impressores/impressorCliente"));
class ListagemTitularDoDependente extends processo_1.default {
    processar() {
        const armazem = armazem_1.default.InstanciaUnica;
        const dependentes = armazem.Clientes.filter(cliente => cliente.Titular != undefined);
        if (dependentes.length === 0) {
            console.log('Nenhum dependente cadastrado!');
            return;
        }
        console.log('Dependentes disponiveis:');
        dependentes.forEach((dependente, indice) => {
            console.log(`${indice + 1} - ${dependente.Nome}`);
        });
        const indice = this.entrada.receberNumero('Escolha o dependente:') - 1;
        if (indice < 0 || indice >= dependentes.length) {
            console.log('Dependente invalido!');
            return;
        }
        const dependente = dependentes[indice];
        this.impressor = new impressorCliente_1.default(dependente.Titular);
        console.log(`Titular de ${dependente.Nome}:`);
        console.log(this.impressor.imprimir());
    }
}
exports.default = ListagemTitularDoDependente;
