"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Cliente {
    constructor(nome, nomeSocial, dataNascimento) {
        this.telefones = [];
        this.documentos = [];
        this.dependentes = [];
        this.nome = nome;
        this.nomeSocial = nomeSocial;
        this.dataNascimento = dataNascimento;
        this.dataCadastro = new Date();
    }
    get Nome() { return this.nome; }
    get NomeSocial() { return this.nomeSocial; }
    get DataNascimento() { return this.dataNascimento; }
    get DataCadastro() { return this.dataCadastro; }
    get Telefones() { return this.telefones; }
    get Endereco() { return this.endereco; }
    get Documentos() { return this.documentos; }
    get Dependentes() { return this.dependentes; }
    get Titular() { return this.titular; }
    set Endereco(endereco) { this.endereco = endereco; }
    set Titular(titular) { this.titular = titular; }
    addDependente(dependente) { this.dependentes.push(dependente); }
    addTelefone(telefone) { this.telefones.push(telefone); }
    setNome(nome) { this.nome = nome; }
    setNomeSocial(nomeSocial) { this.nomeSocial = nomeSocial; }
    removeDependente(dependente) {
        this.dependentes = this.dependentes.filter(d => d !== dependente);
    }
}
exports.default = Cliente;
