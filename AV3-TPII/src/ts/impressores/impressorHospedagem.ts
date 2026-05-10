import Impressor from "../interfaces/impressor";
import Hospedagem from "../modelos/hospedagem";
import ImpressorAcomodacao from "./impressorAcomodacao";

export default class ImpressorHospedagem implements Impressor {
    private hospedagem: Hospedagem

    constructor(hospedagem: Hospedagem) {
        this.hospedagem = hospedagem
    }

    imprimir(): string {
        const impAcomodacao = new ImpressorAcomodacao(this.hospedagem.Acomodacao)
        let descricao = `****************************\n`
            + `| Hóspede: ${this.hospedagem.Cliente.Nome}\n`
            + `| Nome social: ${this.hospedagem.Cliente.NomeSocial}\n`
            + `| Data de entrada: ${this.hospedagem.DataEntrada.toLocaleDateString()}\n`
            + `| Acomodação:\n`
            + impAcomodacao.imprimir()
            + `****************************`
        return descricao
    }
}
