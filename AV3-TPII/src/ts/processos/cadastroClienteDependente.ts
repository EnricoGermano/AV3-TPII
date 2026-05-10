import Processo from "../abstracoes/processo";
import Armazem from "../dominio/armazem";
import Cliente from "../modelos/cliente";
import Endereco from "../modelos/endereco";
import Telefone from "../modelos/telefone";
import CadastroDocumentosCliente from "./cadastroDocumentosCliente";

export default class CadastroClienteDependente extends Processo {
    processar(): void {
        const armazem = Armazem.InstanciaUnica

        const titulares = armazem.Clientes.filter(c => c.Titular == undefined)
        if (titulares.length === 0) {
            console.log('Nenhum titular cadastrado!')
            return
        }

        console.log('Titulares disponiveis:')
        titulares.forEach((titular, indice) => console.log(`${indice + 1} - ${titular.Nome}`))

        let indiceTitular = -1
        while (true) {
            const opcao = this.entrada.receberNumero('Escolha o titular:')
            indiceTitular = opcao - 1

            if (Number.isInteger(opcao) && indiceTitular >= 0 && indiceTitular < titulares.length) {
                break
            }

            console.log('Titular invalido! Informe um numero da lista.')
        }

        const titular = titulares[indiceTitular]

        const nome = this.entrada.receberTexto('Nome do dependente?')
        const nomeSocial = this.entrada.receberTexto('Nome social do dependente?')
        const dataNascimento = this.entrada.receberData('Data de nascimento?')
        const dependente = new Cliente(nome, nomeSocial, dataNascimento)

        if (titular.Endereco) {
            dependente.Endereco = titular.Endereco.clonar() as Endereco
        }

        titular.Telefones.forEach(telefone => {
            dependente.addTelefone(telefone.clonar() as Telefone)
        })

        this.processo = new CadastroDocumentosCliente(dependente)
        this.processo.processar()

        dependente.Titular = titular
        titular.addDependente(dependente)

        armazem.Clientes.push(dependente)
        console.log('Dependente cadastrado com sucesso!')
    }
}
