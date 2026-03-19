const API_URL = 'https://sistemalift1.com.br/lift_ps/api';

// Função para buscar e listar todos os pedidos
async function carregarPedidos() {
    try {
        const resposta = await fetch(`${API_URL}/Pedidos`);
        const pedidos = await resposta.json();
        
        const containerLista = document.getElementById('lista-pedidos');
        containerLista.innerHTML = ''; // Limpa o "Carregando..."

        pedidos.forEach(pedido => {
            const div = document.createElement('div');
            div.className = 'pedido-card';
            // Assumindo que o objeto pedido tem a propriedade 'id'
            div.innerHTML = `<strong>Pedido #${pedido.id}</strong><br>Clique para ver as informações`;
            
            // Adiciona o evento de clique para abrir os detalhes
            div.onclick = () => carregarDetalhesPedido(pedido);
            
            containerLista.appendChild(div);
        });
    } catch (erro) {
        console.error("Erro ao carregar pedidos:", erro);
        document.getElementById('lista-pedidos').innerHTML = 'Erro ao carregar os pedidos.';
    }
}

// Função para buscar os detalhes do pedido clicado
async function carregarDetalhesPedido(pedido) {
    // Mostra o painel de detalhes e preenche o ID
    document.getElementById('detalhes-pedido').classList.remove('hidden');
    document.getElementById('display-id-pedido').innerText = `#${pedido.id}`;
    document.getElementById('display-nome-cliente').innerText = 'Carregando...';
    document.getElementById('lista-itens').innerHTML = '<tr><td colspan="3">Carregando itens...</td></tr>';

    try {
        // Buscar informações do Cliente
        const idCliente = pedido.cliente || pedido.idCliente; 
        if (idCliente) {
            const resCliente = await fetch(`${API_URL}/Clientes/${idCliente}`);
            const cliente = await resCliente.json();
            document.getElementById('display-nome-cliente').innerText = cliente.nome || 'Nome não informado';
        }

        // Buscar Itens do Pedido
        const resItens = await fetch(`${API_URL}/ItensPedido/${pedido.id}`);
        const itens = await resItens.json();

        const tbodyItens = document.getElementById('lista-itens');
        tbodyItens.innerHTML = ''; // Limpa a tabela

        // Para cada item, buscar o nome do Produto correspondente
        for (const item of itens) {
            const idProduto = item.produto || item.idProduto;
            let nomeProduto = `Produto ${idProduto}`; // Fallback (plano B) caso a API falhe

            if (idProduto) {
                const resProduto = await fetch(`${API_URL}/Produtos/${idProduto}`);
                const produto = await resProduto.json();
                nomeProduto = produto.nome || produto.descricao || nomeProduto;
            }

            // Cria a linha na tabela
            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td>${nomeProduto}</td>
                <td>${item.quantidade || item.qtd || 1}</td>
                <td>${item.valor || 0.00}</td>
            `;
            tbodyItens.appendChild(tr);
        }

    } catch (erro) {
        console.error("Erro ao carregar detalhes:", erro);
    }
}

// Inicia a aplicação carregando os pedidos assim que o arquivo é lido
carregarPedidos();