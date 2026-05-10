import ConstrutorAcomodacao from "../construtores/construtorAcomodacao";
import { NomeAcomadacao } from "../enumeracoes/NomeAcomadacao";
import Acomodacao from "../modelos/acomodacao";
import Diretor from "../abstracoes/diretor";

export default class DiretorSuiteGerson extends Diretor<Acomodacao> {

    constructor() {
        super()
        this.construtor = new ConstrutorAcomodacao()
    }

    public construir(): Acomodacao {
        let objetoConstrutor = this.construtor as ConstrutorAcomodacao
        objetoConstrutor.NomeAcomodacao = NomeAcomadacao.SuiteGerson
        objetoConstrutor.CamaSolteiro = 99
        objetoConstrutor.CamaCasal = 99
        objetoConstrutor.Suite = 99
        objetoConstrutor.Climatizacao = true
        objetoConstrutor.Garagem = 99
        return objetoConstrutor.construir()
    }
}
