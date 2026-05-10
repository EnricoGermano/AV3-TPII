import Processo from "../abstracoes/processo";
import Armazem from "../dominio/armazem";
import Cliente from "../modelos/cliente";

export default class ExclusaoCliente extends Processo {
    processar(): void {
        const armazem = Armazem.InstanciaUnica
        const clientes = armazem.Clientes

        if (clientes.length === 0) {
            console.log('Nenhum cliente cadastrado para exclusao!')
            return
        }

        console.log('Clientes disponiveis para exclusao:')
        clientes.forEach((cliente, indice) => {
            const tipo = cliente.Titular == undefined ? 'Titular' : 'Dependente'
            console.log(`${indice + 1} - ${cliente.Nome} (${tipo})`)
        })

        const indice = this.entrada.receberNumero('Escolha o cliente para excluir:') - 1
        if (indice < 0 || indice >= clientes.length) {
            console.log('Cliente invalido!')
            return
        }

        const clienteSelecionado = clientes[indice]
        if (clienteSelecionado.Titular == undefined) {
            clienteSelecionado.Dependentes.forEach(dependente => {
                this.removerCliente(armazem.Clientes, dependente)
            })
        } else {
            clienteSelecionado.Titular.removeDependente(clienteSelecionado)
        }

        this.removerCliente(armazem.Clientes, clienteSelecionado)
        console.log('Cliente excluido com sucesso!')
    }

    private removerCliente(clientes: Cliente[], cliente: Cliente): void {
        const indice = clientes.indexOf(cliente)
        if (indice >= 0) {
            clientes.splice(indice, 1)
        }
    }
}
