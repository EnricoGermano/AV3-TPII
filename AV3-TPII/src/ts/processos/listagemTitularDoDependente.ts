import Processo from "../abstracoes/processo";
import Armazem from "../dominio/armazem";
import ImpressaorCliente from "../impressores/impressorCliente";
import Impressor from "../interfaces/impressor";

export default class ListagemTitularDoDependente extends Processo {
    private impressor!: Impressor

    processar(): void {
        const armazem = Armazem.InstanciaUnica
        const dependentes = armazem.Clientes.filter(cliente => cliente.Titular != undefined)

        if (dependentes.length === 0) {
            console.log('Nenhum dependente cadastrado!')
            return
        }

        console.log('Dependentes disponiveis:')
        dependentes.forEach((dependente, indice) => {
            console.log(`${indice + 1} - ${dependente.Nome}`)
        })

        const indice = this.entrada.receberNumero('Escolha o dependente:') - 1
        if (indice < 0 || indice >= dependentes.length) {
            console.log('Dependente invalido!')
            return
        }

        const dependente = dependentes[indice]
        this.impressor = new ImpressaorCliente(dependente.Titular)
        console.log(`Titular de ${dependente.Nome}:`)
        console.log(this.impressor.imprimir())
    }
}
