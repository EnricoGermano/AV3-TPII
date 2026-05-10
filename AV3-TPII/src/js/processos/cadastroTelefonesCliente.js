"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const processo_1 = __importDefault(require("../abstracoes/processo"));
const telefone_1 = __importDefault(require("../modelos/telefone"));
class CadastroTelefonesCliente extends processo_1.default {
    constructor(cliente) {
        super();
        this.cliente = cliente;
        this.execucao = true;
    }
    processar() {
        console.log('Coletando os dados de telefone...');
        while (this.execucao) {
            this.opcao = this.entrada.receberNumero('Deseja cadastrar um telefone? (1 - Sim | 0 - Não)');
            switch (this.opcao) {
                case 1:
                    const ddd = this.entrada.receberTexto('Qual o DDD?');
                    const numero = this.entrada.receberTexto('Qual o numero?');
                    this.cliente.addTelefone(new telefone_1.default(ddd, numero));
                    break;
                case 0:
                    this.execucao = false;
                    break;
                default:
                    console.log('Opcao nao entendida :(');
            }
        }
    }
}
exports.default = CadastroTelefonesCliente;
