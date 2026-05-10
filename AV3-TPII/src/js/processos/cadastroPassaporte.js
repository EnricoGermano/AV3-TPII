"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const processo_1 = __importDefault(require("../abstracoes/processo"));
const TipoDocumento_1 = require("../enumeracoes/TipoDocumento");
const documento_1 = __importDefault(require("../modelos/documento"));
class CadastroPassaporte extends processo_1.default {
    constructor(cliente) {
        super();
        this.cliente = cliente;
    }
    processar() {
        const numero = this.entrada.receberTexto('Qual o numero do documento?');
        const dataExpedicao = this.entrada.receberData('Qual a data de expedicao do documento?');
        const passaporte = new documento_1.default(numero, TipoDocumento_1.TipoDocumento.Passaporte, dataExpedicao);
        this.cliente.Documentos.push(passaporte);
    }
}
exports.default = CadastroPassaporte;
