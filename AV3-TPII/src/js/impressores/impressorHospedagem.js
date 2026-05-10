"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const impressorAcomodacao_1 = __importDefault(require("./impressorAcomodacao"));
class ImpressorHospedagem {
    constructor(hospedagem) {
        this.hospedagem = hospedagem;
    }
    imprimir() {
        const impAcomodacao = new impressorAcomodacao_1.default(this.hospedagem.Acomodacao);
        let descricao = `****************************\n`
            + `| Hóspede: ${this.hospedagem.Cliente.Nome}\n`
            + `| Nome social: ${this.hospedagem.Cliente.NomeSocial}\n`
            + `| Data de entrada: ${this.hospedagem.DataEntrada.toLocaleDateString()}\n`
            + `| Acomodação:\n`
            + impAcomodacao.imprimir()
            + `****************************`;
        return descricao;
    }
}
exports.default = ImpressorHospedagem;
