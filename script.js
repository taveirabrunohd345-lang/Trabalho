// Função que confirma o envio da mensagem pelo formulário
function confirmaEnvio(){
    alert("Sua mensagem foi enviada com sucesso!")
    }

// Vetor de objetos no formato JSON
let produtos=[
    {imagem:"imagens/trufa_brigadeiro.png", nome:"Trufa de Brigadeiro", preco:4},
    {imagem:"imagens/trufa_coco.png", nome:"Trufa de Coco", preco:4},
    {imagem:"imagens/trufa_maracuja.png", nome:"Trufa de Maracujá", preco:4},
    {imagem:"imagens/trufa_ninho.png", nome:"Trufa de Ninho", preco:4},
    {imagem:"imagens/trufa_morango.png", nome:"Trufa de Morango", preco:4},
    {imagem:"imagens/trufa_bombom_de_uva.png", nome:"Trufa de Bombom de Uva", preco:6},
];

let preencher=()=>{
    let painel = document.getElementById("container-produtos");
    let conteudo="";

    for (let p of produtos){
        conteudo += `
        <div class="item">
        <img src="${p.imagem}" alt="${p.nome}" width="100">
        <p>${p.nome}</p>
        <hr/>
        <p>${p.preco.toLocaleString("pt-BR", {
            style: "currency",
            currency: "BRL"
        })}</p>
        </div>`;
    }

    painel.innerHTML = conteudo;
}

// Função que faz o cálculo da simulação do pedido (orçamento)
function calcularOrcamento() {
    let preco = 0;
    let data = document.getElementById("i_data_simulacao").value;
    let quantidade = document.getElementById("i_quantidade").value;
    let produto = document.getElementById("i_trufa").value;

    // Verifica uma data foi escolhida
    if (data == ""){
        alert("Por favor, selecione uma data!");
        return;
    }
    
    // Verifica se algum produto foi selecionado
    if (produto =="-"){
        alert("Por favor, selecione um produto!");
        return;
    }

    // Verifica se a quantidade está vazia ou é igual a zero
    if (quantidade == "" || quantidade == 0) {
        alert("Por favor, informe uma quantidade!");
        return;
    }
    
    // Converte para número depois da validação
    quantidade = parseInt(quantidade);

  
    // De acordo com o produto escolhido, define a variável de preço
    if (produto != "trufa_bombom_de_uva") {
        preco = 4;
    } else {
        preco = 6;
    }

    // Variável que calcula o total do pedido
    let total = preco * quantidade;

    document.getElementById("resultado").innerText =
        "Total do Pedido: R$ " + total.toFixed(2);
}
