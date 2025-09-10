const usuarios = [ 
    {
        nome: 'matheus', 
        email: 'matheus@gmail.com'
    }
    {
        nome: 'Lucas',
        email: 'lucas@gmail.com'
    }
    {
        nome: 'marcos',
        email: 'marcos@gmail.com'
    }
    {   
        nome:'joão',
        email: 'joao@gmail.com'
    }
];

function retornarUsarios() {
    return usuarios;
}

function adicionarNovoUsuario(nome) {
    usuarios.push(nome);
}

function capturarPropriedadeDoUsuario(indiceDoUsuario, propriedade)  {
    return usuarios.map(indiceDoUsuario)[propriedade];
}


module.export = {
    retornarUsuarios,
    adicionarNovoUsuario
}