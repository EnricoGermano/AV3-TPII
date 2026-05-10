"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const processo_1 = __importDefault(require("../abstracoes/processo"));
const armazem_1 = __importDefault(require("../dominio/armazem"));
const impressorHospedagem_1 = __importDefault(require("../impressores/impressorHospedagem"));
class ListagemHospedagens extends processo_1.default {
    constructor() {
        super();
        this.hospedagens = armazem_1.default.InstanciaUnica.Hospedagens;
    }
    processar() {
        console.clear();
        console.log('Iniciando a listagem de hóspedes...');
        console.log(`-------------------------------------------------`);
        if (this.hospedagens.length === 0) {
            console.log('Nenhum hóspede registrado no momento.');
            return;
        }
        this.hospedagens.forEach(hospedagem => {
            this.impressor = new impressorHospedagem_1.default(hospedagem);
            console.log(this.impressor.imprimir());
            console.log(`-------------------------------------------------`);
        });
    }
}
exports.default = ListagemHospedagens;
