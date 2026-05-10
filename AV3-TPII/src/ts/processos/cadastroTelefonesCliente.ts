import Processo from "../abstracoes/processo";
import Cliente from "../modelos/cliente";
import Telefone from "../modelos/telefone";

export default class CadastroTelefonesCliente extends Processo {
    private cliente: Cliente

    constructor(cliente: Cliente) {
        super()
        this.cliente = cliente
        this.execucao = true
    }

    processar(): void {
        console.log('Coletando os dados de telefone...')
        while (this.execucao) {
            this.opcao = this.entrada.receberNumero('Deseja cadastrar um telefone? (1 - Sim | 0 - Não)')
            switch (this.opcao) {
                case 1:
                    const ddd = this.entrada.receberTexto('Qual o DDD?')
                    const numero = this.entrada.receberTexto('Qual o numero?')
                    this.cliente.addTelefone(new Telefone(ddd, numero))
                    break
                case 0:
                    this.execucao = false
                    break
                default:
                    console.log('Opcao nao entendida :(')
            }
        }
    }
}
