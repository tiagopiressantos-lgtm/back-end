async function getDados () {
    try{
        const resposta = await fetch("http://viacep.com.br/ws/85990000/json/")
        const dados = await resposta.json();
        console.log(dados);
        document.getElementById('resposta').innerHTML = 'Nossa escola está localizado na região: ' + dados.regiao;
    }catch (error){
        console.log('Erro: ' + error);
    }
}

getDados();