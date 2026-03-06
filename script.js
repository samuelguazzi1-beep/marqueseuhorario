let servicoSelecionado = ""
let valorServico = 0

let horariosOcupados = []

function selecionarServico(servico, valor){

servicoSelecionado = servico
valorServico = valor

document.getElementById("valor").innerText = "Valor: R$ " + valor

}

function agendar(){

let horario = document.getElementById("horario").value
let pagamento = document.getElementById("pagamento").value

if(servicoSelecionado == ""){

alert("Escolha um serviço")
return

}

if(horariosOcupados.includes(horario)){

alert("Horário já reservado")
return

}

horariosOcupados.push(horario)

if(servicoSelecionado == "Pé e Mão"){

let index = document.getElementById("horario").selectedIndex

let proximo = document.getElementById("horario").options[index+1]

let proximo2 = document.getElementById("horario").options[index+2]

if(proximo){
horariosOcupados.push(proximo.value)
}

if(proximo2){
horariosOcupados.push(proximo2.value)
}

}

let mensagem = `Olá, gostaria de agendar:

Serviço: ${servicoSelecionado}
Horário: ${horario}
Pagamento: ${pagamento}
Valor: R$ ${valorServico}`

let url = "https://wa.me/5532998540653?text=" + encodeURIComponent(mensagem)

window.open(url)

}