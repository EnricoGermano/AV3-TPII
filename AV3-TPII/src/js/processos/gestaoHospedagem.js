"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const processo_1 = __importDefault(require("../abstracoes/processo"));
const menuHospedagem_1 = __importDefault(require("../menus/menuHospedagem"));
const listagemHospedagens_1 = __importDefault(require("./listagemHospedagens"));
const registrarHospede_1 = __importDefault(require("./registrarHospede"));
class GestaoHospedagem extends processo_1.default {
    constructor() {
        super();
        this.menu = new menuHospedagem_1.default();
        this.execucao = true;
    }
    processar() {
        while (this.execucao) {
            this.menu.mostrar();
            this.opcao = this.entrada.receberNumero('Qual opção desejada?');
            switch (this.opcao) {
                case 1:
                    this.processo = new registrarHospede_1.default();
                    this.processo.processar();
                    break;
                case 2:
                    this.processo = new listagemHospedagens_1.default();
                    this.processo.processar();
                    break;
                case 0:
                    this.execucao = false;
                    break;
                default:
                    console.log('Opção não entendida :(');
            }
        }
    }
}
exports.default = GestaoHospedagem;
