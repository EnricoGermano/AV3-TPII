import Processo from "../abstracoes/processo";
import Armazem from "../dominio/armazem";
import ImpressaorCliente from "../impressores/impressorCliente";
import Impressor from "../interfaces/impressor";
import Cliente from "../modelos/cliente";

export default class ListagemDependentes extends Processo {
    private impressor!: Impressor

    processar(): void {
        const armazem = Armazem.InstanciaUnica
        const titulares = armazem.Clientes.filter(cliente => cliente.Titular == undefined)

        if (titulares.length === 0) {
            console.log('Nenhum titular cadastrado!')
            return
        }

        console.log('Titulares disponiveis:')
        titulares.forEach((titular, indice) => {
            console.log(`${indice + 1} - ${titular.Nome}`)
        })

        const indice = this.entrada.receberNumero('Escolha o titular:') - 1
        if (indice < 0 || indice >= titulares.length) {
            console.log('Titular invalido!')
            return
        }

        const titular = titulares[indice]
        if (titular.Dependentes.length === 0) {
            console.log('Este titular nao possui dependentes cadastrados!')
            return
        }

        console.log(`Dependentes de ${titular.Nome}:`)
        titular.Dependentes.forEach((dependente: Cliente) => {
            this.impressor = new ImpressaorCliente(dependente)
            console.log(this.impressor.imprimir())
        })
    }
}
