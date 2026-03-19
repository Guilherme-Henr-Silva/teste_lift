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