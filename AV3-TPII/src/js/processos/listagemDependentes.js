"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const processo_1 = __importDefault(require("../abstracoes/processo"));
const armazem_1 = __importDefault(require("../dominio/armazem"));
const impressorCliente_1 = __importDefault(require("../impressores/impressorCliente"));
class ListagemDependentes extends processo_1.default {
    processar() {
        const armazem = armazem_1.default.InstanciaUnica;
        const titulares = armazem.Clientes.filter(cliente => cliente.Titular == undefined);
        if (titulares.length === 0) {
            console.log('Nenhum titular cadastrado!');
            return;
        }
        console.log('Titulares disponiveis:');
        titulares.forEach((titular, indice) => {
            console.log(`${indice + 1} - ${titular.Nome}`);
        });
        const indice = this.entrada.receberNumero('Escolha o titular:') - 1;
        if (indice < 0 || indice >= titulares.length) {
            console.log('Titular invalido!');
            return;
        }
        const titular = titulares[indice];
        if (titular.Dependentes.length === 0) {
            console.log('Este titular nao possui dependentes cadastrados!');
            return;
        }
        console.log(`Dependentes de ${titular.Nome}:`);
        titular.Dependentes.forEach((dependente) => {
            this.impressor = new impressorCliente_1.default(dependente);
            console.log(this.impressor.imprimir());
        });
    }
}
exports.default = ListagemDependentes;
