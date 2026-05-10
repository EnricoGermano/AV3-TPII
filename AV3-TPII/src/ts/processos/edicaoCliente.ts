import Processo from "../abstracoes/processo";
import Armazem from "../dominio/armazem";
import Cliente from "../modelos/cliente";
import Endereco from "../modelos/endereco";

export default class EdicaoCliente extends Processo {
    processar(): void {
        const armazem = Armazem.InstanciaUnica
        const clientes = armazem.Clientes

        if (clientes.length === 0) {
            console.log('Nenhum cliente cadastrado para edicao!')
            return
        }

        console.log('Clientes disponiveis para edicao:')
        clientes.forEach((cliente, indice) => {
            const tipo = cliente.Titular == undefined ? 'Titular' : 'Dependente'
            console.log(`${indice + 1} - ${cliente.Nome} (${tipo})`)
        })

        const indice = this.entrada.receberNumero('Escolha o cliente para editar:') - 1
        if (indice < 0 || indice >= clientes.length) {
            console.log('Cliente invalido!')
            return
        }

        const clienteSelecionado = clientes[indice]
        this.editarDadosBasicos(clienteSelecionado)
        this.editarEndereco(clienteSelecionado)

        console.log('Cliente atualizado com sucesso!')
    }

    private editarDadosBasicos(cliente: Cliente): void {
        const novoNome = this.entrada.receberTexto('Novo nome (pressione Enter para manter):')
        if (novoNome.trim().length > 0) {
            cliente.setNome(novoNome)
        }

        const novoNomeSocial = this.entrada.receberTexto('Novo nome social (pressione Enter para manter):')
        if (novoNomeSocial.trim().length > 0) {
            cliente.setNomeSocial(novoNomeSocial)
        }
    }

    private editarEndereco(cliente: Cliente): void {
        const opcao = this.entrada.receberNumero('Deseja atualizar o endereco? (1 - Sim | 0 - Nao)')
        if (opcao !== 1) {
            return
        }

        const rua = this.entrada.receberTexto('Qual a rua?')
        const bairro = this.entrada.receberTexto('Qual o bairro?')
        const cidade = this.entrada.receberTexto('Qual a cidade?')
        const estado = this.entrada.receberTexto('Qual o estado?')
        const pais = this.entrada.receberTexto('Qual o pais?')
        const codigoPostal = this.entrada.receberTexto('Qual o codigo postal?')
        cliente.Endereco = new Endereco(rua, bairro, cidade, estado, pais, codigoPostal)
    }
}
