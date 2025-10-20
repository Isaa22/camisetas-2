// Array para armazenar os pedidos
let orders = [];

// Elementos DOM
const orderForm = document.getElementById('orderForm');
const ordersBody = document.getElementById('ordersBody');
const emptyMessage = document.getElementById('emptyMessage');
const summaryGrid = document.getElementById('summaryGrid');

// Função para adicionar um pedido
function addOrder(name, size, color) {
    const order = {
        id: Date.now(), // ID único baseado no timestamp
        name: name,
        size: size,
        color: color
    };
    
    orders.push(order);
    updateOrdersTable();
    updateSummary();
    saveToLocalStorage();
}

// Função para remover um pedido
function removeOrder(id) {
    orders = orders.filter(order => order.id !== id);
    updateOrdersTable();
    updateSummary();
    saveToLocalStorage();
}

// Função para atualizar a tabela de pedidos
function updateOrdersTable() {
    ordersBody.innerHTML = '';
    
    if (orders.length === 0) {
        emptyMessage.style.display = 'block';
        return;
    }
    
    emptyMessage.style.display = 'none';
    
    orders.forEach(order => {
        const row = document.createElement('tr');
        
        row.innerHTML = `
            <td>${order.name}</td>
            <td>${order.size}</td>
            <td><span class="color-box ${order.color}"></span>${order.color}</td>
            <td><button class="delete-btn" data-id="${order.id}">Excluir</button></td>
        `;
        
        ordersBody.appendChild(row);
    });
    
    // Adicionar event listeners aos botões de exclusão
    document.querySelectorAll('.delete-btn').forEach(button => {
        button.addEventListener('click', function() {
            const id = parseInt(this.getAttribute('data-id'));
            removeOrder(id);
        });
    });
}

// Função para atualizar o resumo
function updateSummary() {
    summaryGrid.innerHTML = '';
    
    // Contagem por tamanho
    const sizeCount = {};
    orders.forEach(order => {
        sizeCount[order.size] = (sizeCount[order.size] || 0) + 1;
    });
    
    // Contagem por cor
    const colorCount = {};
    orders.forEach(order => {
        colorCount[order.color] = (colorCount[order.color] || 0) + 1;
    });
    
    // Contagem por combinação de tamanho e cor
    const sizeColorCount = {};
    orders.forEach(order => {
        const key = `${order.size}-${order.color}`;
        sizeColorCount[key] = (sizeColorCount[key] || 0) + 1;
    });
    
    // Adicionar cartões de resumo
    // Total geral
    const totalCard = document.createElement('div');
    totalCard.className = 'summary-card';
    totalCard.innerHTML = `
        <h3>Total de Camisetas</h3>
        <p>${orders.length}</p>
    `;
    summaryGrid.appendChild(totalCard);
    
    // Por tamanho
    Object.keys(sizeCount).forEach(size => {
        const card = document.createElement('div');
        card.className = 'summary-card';
        card.innerHTML = `
            <h3>Tamanho ${size}</h3>
            <p>${sizeCount[size]}</p>
        `;
        summaryGrid.appendChild(card);
    });
    
    // Por cor
    Object.keys(colorCount).forEach(color => {
        const card = document.createElement('div');
        card.className = 'summary-card';
        card.innerHTML = `
            <h3><span class="color-box ${color}"></span>${color}</h3>
            <p>${colorCount[color]}</p>
        `;
        summaryGrid.appendChild(card);
    });
    
    // Por combinação tamanho-cor
    Object.keys(sizeColorCount).forEach(key => {
        const [size, color] = key.split('-');
        const card = document.createElement('div');
        card.className = 'summary-card';
        card.innerHTML = `
            <h3>Tamanho ${size} - <span class="color-box ${color}"></span>${color}</h3>
            <p>${sizeColorCount[key]}</p>
        `;
        summaryGrid.appendChild(card);
    });
}

// Função para salvar no localStorage
function saveToLocalStorage() {
    localStorage.setItem('camisetaOrders', JSON.stringify(orders));
}

// Função para carregar do localStorage
function loadFromLocalStorage() {
    const storedOrders = localStorage.getItem('camisetaOrders');
    if (storedOrders) {
        orders = JSON.parse(storedOrders);
        updateOrdersTable();
        updateSummary();
    }
}

// Event listener para o formulário
orderForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const name = document.getElementById('name').value;
    const size = document.getElementById('size').value;
    const color = document.getElementById('color').value;
    
    addOrder(name, size, color);
    
    // Limpar o formulário
    orderForm.reset();
});

// Carregar dados do localStorage ao iniciar
loadFromLocalStorage();
