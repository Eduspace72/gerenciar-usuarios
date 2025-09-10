const { retornarUsuarios, adicionarNovoUsuario } = require('../src/gerenciarUsuarios');
const { expect } = require('chai');

describe('testar as funçoes de gestão de usuários', function () {
    it('Validar que posso adicionar um novo nome de usuario na lista', function () {
         //1. Adicionar um novo nome na lista de usuários
        adicionarNovoUsuario({
            nome: 'maria',
            email: 'maria@gmail.com'
        });

        //2. Retornar a lista de usuários na caixa lista de usuarios
        const listaDeUsuarios = retornarUsuario();

        //3. comparar se o novo nome esta no fim da lista de usuários
        expect(listaDeUsuarios.at(-1)).to.eql({
            nome: 'maria',
            email: 'maria@gmail.com'    
        });
     
      });

});