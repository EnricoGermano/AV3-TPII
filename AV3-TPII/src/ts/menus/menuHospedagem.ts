import Menu from "../interfaces/menu";

export default class MenuHospedagem implements Menu {
    mostrar(): void {
        console.log(`****************************`)
        console.log(`| Gestão de Hospedagem`)
        console.log(`----------------------`)
        console.log(`| 1 - Registrar hóspede`)
        console.log(`| 2 - Listar hóspedes`)
        console.log(`| 0 - Voltar`)
        console.log(`****************************`)
    }
}
