/***************************************************************
 * Objetivo: Desenvolver os end points da API estados e cidades
 * Autor: Gabriel José
 * Data: 25/03/2026
 * Versão: 1.0.3.25
 **************************************************************/

/****************************************************************************************
 * Instalando algumas dependencias
 * 
 * npm install express --save - Instala o express ele é responsável pela API;
 * 
 * npm install cors    --save - Instala o cors ele é responsavel pelas permissoes da API;
 * 
 * npm install body-parser --save - Instala o body-parser ele é responsavel por gerenciar
 * a chegada dos dados da api no front.
 ***************************************************************************************/

//Importando as dependencias da API
const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');

//Arquivo de funções
const dados = require('./modulo/estadosECidadesController');

//Retorna a porta atual do servidor e caso seja local retorna a porta 8080
const PORT = process.PORT || 8080;

//Criando uma instancia da classe do express
const app = express();

//Configurando as permissões da API
app.use((request, response, next) => {
    response.header('Acess-Control-Allow-Origin', '*');     //Servidor de origem da API
    response.header('Acess-Control-Allow-Methods', 'GET');  //Permitindo apenas o verbo de GET na API

    app.use(cors()); //Carregando o CORS na API
    next(); //Continua carregando o resto dos endpoints
});

//request -> Chegada de dados na API
//response -> Retorno de dados na API

//Endoints da API
app.get('/', function (request, response) {
    response.set('Content-Type', 'text/html');
    response.send('<h2 style = "font-family: Comic Sans MS;"> 🌵 Tudo funcionando como deveria 🌵</h2>')
});

app.get('/v1/estados/', function (request, response) {
    let estados = dados.getListaDeEstados();

    response.status(estados.status_code); //Definindo o status code
    response.json(estados); //Retornando o JSON
});

app.get('/v1/estados/:uf', function (request, response) {
    let sigla = request.params.uf;
    let estado = dados.getDadosEstado(sigla);

    response.status(estado.status_code);
    response.json(estado);
});

app.get('/v1/estados/capital/:sigla', function (request, response) {
    let sigla = request.params.sigla;
    let capital = dados.getCapitalEstado(sigla);

    response.status(capital.status_code);
    response.json(capital);
});

app.get('/v1/estados/regiao/:regiao', function (request, response) {
    let sigla = request.params.regiao;
    let regiao = dados.getEstadosRegiao(sigla);

    response.status(regiao.status_code);
    response.json(regiao);
});

app.get('/v1/pais/capitais', function (request, response) {
    let capitais = dados.getCapitalPais();

    response.status(capitais.status_code);
    response.json(capitais);
});

app.get('/v1/cidades/:sigla', function (request, response) {
    let sigla = request.params.sigla;
    let cidades = dados.getCidades(sigla);

    response.status(cidades.status_code);
    response.json(cidades);
})

//Iniciando a API
app.listen(PORT, function () {
    console.log(`A API está decolando em http://localhost:8080 🚀`);
});