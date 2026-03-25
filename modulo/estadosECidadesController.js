/*********************************************************
 * Objetivo: Desenvolver as funções de estados e cidades
 * Autor: Gabriel José
 * Data: 18/03/2026
 * Versão: 1.0.3.26
 ********************************************************/

const estados = require('./estados_cidades');

const MENSAGEM_ERRO = { status: false, status_code: 500, desenvolvedor: 'Gabriel José' };

function getListaDeEstados() {
    let resposta = { status: true, status_code: 200, desenvolvedor: 'Gabriel José', uf: [] };
    let quantidade;

    estados.listaDeEstados.estados.forEach(function (estado) {
        resposta.uf.push(estado.sigla);
    });

    quantidade = resposta.uf.length;
    resposta.quantidade = quantidade;

    if (resposta.uf.length > 0) {
        return resposta;
    } else {
        return MENSAGEM_ERRO;
    };
};


function getDadosEstado(siglaEstado) {
    let resposta = { status: true, status_code: 200, desenvolvedor: 'Gabriel José' };

    estados.listaDeEstados.estados.forEach(function (estado) {
        if (siglaEstado.toLowerCase() == estado.sigla.toLowerCase()) {
            resposta.uf = estado.sigla;
            resposta.descricao = estado.nome;
            resposta.capital = estado.capital;
            resposta.regiao = estado.regiao;
        };
    });

    if (resposta.uf != null & resposta.descricao != null && resposta.capital != null && resposta.regiao != null) {
        return resposta;
    } else {
        return MENSAGEM_ERRO;
    };

};

function getCapitalEstado(siglaEstado) {
    let resposta = { status: true, status_code: 200, desenvolvedor: 'Gabriel José' };

    estados.listaDeEstados.estados.forEach(function (estado) {
        if (siglaEstado.toLowerCase() == estado.sigla.toLowerCase()) {
            resposta.uf = estado.sigla;
            resposta.descricao = estado.nome;
            resposta.capital = estado.capital;
        };
    });

    if (resposta.uf != null && resposta.descricao != null && resposta.capital != null) {
        return resposta;
    } else {
        return MENSAGEM_ERRO;
    };
};

function getEstadosRegiao(regiaoEstado) {
    let resposta = { status: true, status_code: 200, desenvolvedor: 'Gabriel José' };
    let estadosArray = [];


    estados.listaDeEstados.estados.forEach(function (estado) {
        if (regiaoEstado.toLowerCase() == estado.regiao.toLowerCase()) {
            resposta.regiao = estado.regiao;

            estadosArray.push({ uf: estado.sigla, descricao: estado.nome });
        };
    });

    resposta.estados = estadosArray;

    if (resposta.regiao != null && resposta.estados != null && resposta.estados.length > 0) {
        return resposta;
    } else {
        return MENSAGEM_ERRO;
    };
};

function getCapitalPais() {
    let resposta = { status: true, status_code: 200, desenvolvedor: 'Gabriel José', capitais: [] };

    estados.listaDeEstados.estados.forEach(function (estado) {
        if (estado.capital_pais) {
            resposta.capitais.push(
                {
                    capital_atual: estado.capital_pais.capital,
                    uf: estado.sigla,
                    descricao: estado.nome,
                    capital: estado.capital,
                    regiao: estado.regiao,
                    capital_pais_ano_inicio: estado.capital_pais.ano_inicio,
                    capital_pais_ano_fim: estado.capital_pais.ano_fim
                }
            );
        };
    });

    if (resposta.capitais.length > 0) {
        return resposta;
    } else {
        return MENSAGEM_ERRO;
    };

};

function getCidades(estadoSigla) {
    let resposta = { status: true, status_code: 200, desenvolvedor: 'Gabriel José' };
    let cidadesArray = [];

    estados.listaDeEstados.estados.forEach(function (estado) {
        if (estadoSigla.toLowerCase() == estado.sigla.toLowerCase()) {
            resposta.uf = estado.sigla;
            resposta.descricao = estado.nome;
            resposta.quantidade_cidades = estado.cidades.length;

            for (indice = 0; indice < estado.cidades.length; indice++) {
                cidadesArray.push(estado.cidades[indice].nome);
            };
        };
    });

    resposta.cidades = cidadesArray;

    if (resposta.uf != null && resposta.descricao != null && resposta.quantidade_cidades != null && resposta.cidades.length > 0) {
        return resposta;
    } else {
        return MENSAGEM_ERRO;
    }

};

module.exports = {
    getListaDeEstados,
    getDadosEstado,
    getCapitalEstado,
    getEstadosRegiao,
    getCapitalPais,
    getCidades
};