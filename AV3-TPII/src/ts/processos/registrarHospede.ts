import Processo from "../abstracoes/processo";
import Armazem from "../dominio/armazem";
import Hospedagem from "../modelos/hospedagem";

export default class RegistrarHospede extends Processo {
    processar(): void {
        const armazem = Armazem.InstanciaUnica
        const clientes = armazem.Clientes
        const acomodacoes = armazem.Acomodacoes

        if (clientes.length === 0) {
            console.log('Nenhum cliente cadastrado!')
            return
        }

        if (acomodacoes.length === 0) {
            console.log('Nenhuma acomodação disponível!')
            return
        }

        console.log('Clientes disponíveis:')
        clientes.forEach((cliente, indice) => {
            const tipo = cliente.Titular == undefined ? 'Titular' : 'Dependente'
            console.log(`${indice + 1} - ${cliente.Nome} (${tipo})`)
        })

        const idxCliente = this.entrada.receberNumero('Escolha o cliente para hospedar:') - 1
        if (idxCliente < 0 || idxCliente >= clientes.length) {
            console.log('Cliente inválido!')
            return
        }

        console.log('Acomodações disponíveis:')
        acomodacoes.forEach((acomodacao, indice) => {
            console.log(`${indice + 1} - ${acomodacao.NomeAcomadacao}`)
        })

        const idxAcomodacao = this.entrada.receberNumero('Escolha a acomodação:') - 1
        if (idxAcomodacao < 0 || idxAcomodacao >= acomodacoes.length) {
            console.log('Acomodação inválida!')
            return
        }

        const cliente = clientes[idxCliente]
        const acomodacao = acomodacoes[idxAcomodacao]
        const hospedagem = new Hospedagem(cliente, acomodacao)

        armazem.Hospedagens.push(hospedagem)
        console.log(`Hóspede ${cliente.Nome} registrado com sucesso na acomodação "${acomodacao.NomeAcomadacao}"!`)
    }
}
