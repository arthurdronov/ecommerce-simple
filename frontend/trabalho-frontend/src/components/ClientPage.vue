<script setup>
import { ref, onMounted } from 'vue'
import axios from 'axios'
import { carrinho } from '../store/carrinho.js'

const produtos = ref([])
const loading = ref(true)
const error = ref(null)

const showPopup = ref(false)
const popupMessage = ref('')
let popupTimer = null

onMounted(async () => {
  try {
    const apiUrl = `${import.meta.env.VITE_BASE_URL}/produtos`
    //const apiUrl = `${import.meta.env.BASE_URL_MOCK}`
    const response = await axios.get(apiUrl)

    console.log("Resposta da API recebida:", response.data);


    produtos.value = response.data.map(produtoAPI => ({
      _id: produtoAPI._id,
      nome: produtoAPI.nome,
      preco: parseFloat(produtoAPI.preco)
    }));

  } catch (err) {
    console.error("Erro ao buscar dados da API:", err)
    error.value = "Não foi possível carregar os produtos. Tente novamente mais tarde."
  } finally {
    loading.value = false;
  }
})

function adicionarAoCarrinho(produto) {
  carrinho.adicionar(produto);

  popupMessage.value = `"${produto.nome}" foi adicionado ao carrinho!`;
  showPopup.value = true;

  clearTimeout(popupTimer);

  popupTimer = setTimeout(() => {
    showPopup.value = false;
  }, 3000);
}
</script>

<template>
  <div class="container">
    <h2>Nossos Produtos</h2>
    
    <div v-if="loading" class="feedback-message">
      <p>Buscando dados no servidor...</p>
    </div>

    <div v-else-if="error" class="feedback-message error">
      <p>{{ error }}</p>
    </div>

    <div v-else-if="produtos.length > 0" class="product-list">
      <div v-for="produto in produtos" :key="produto._id" class="product-card">
        <h3>{{ produto.nome }}</h3>
        <p class="price">R$ {{ produto.preco.toFixed(2) }}</p>
        <button @click="adicionarAoCarrinho(produto)">Adicionar ao Carrinho</button>
      </div>
    </div>

    <div v-else class="feedback-message">
      <p>Nenhum produto encontrado.</p>
    </div>

    <div class="cart-container">
      <h2>Carrinho de Compras</h2>
      <div v-if="carrinho.state.items.length === 0" class="cart-empty">
        <p>Seu carrinho está vazio.</p>
      </div>
      <div v-else>
        <ul class="cart-items">
          <li v-for="item in carrinho.state.items" :key="item._id" class="cart-item">
            <span class="item-name">{{ item.nome }} ({{ item.qtd }}x)</span>
            <span class="item-price">R$ {{ (item.preco * item.qtd).toFixed(2) }}</span>
            <button @click="carrinho.remover(item._id)" class="remove-btn">Remover</button>
          </li>
        </ul>
        <div class="cart-total">
          <h3>Total: R$ {{ carrinho.total.value.toFixed(2) }}</h3>
        </div>
      </div>
    </div>
    <transition name="fade">
      <div v-if="showPopup" class="popup-notification">
        {{ popupMessage }}
      </div>
    </transition>
  </div>
</template>

<style scoped>
.product-list {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 20px;
  margin-bottom: 3rem;
}

.product-card {
  background-color: var(--cor-branco);
  border: 1px solid var(--cor-borda);
  border-radius: 8px;
  padding: 20px;
  text-align: center;
  box-shadow: 0 2px 4px rgba(0,0,0,0.05);
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.product-card h3 {
  margin-bottom: 10px;
  font-size: 1.1rem;
}

.price {
  font-size: 1.25rem;
  font-weight: 600;
  color: var(--cor-primaria);
  margin-bottom: 15px;
}

.cart-container {
  margin-top: 3rem;
  padding: 2rem;
  background-color: var(--cor-branco);
  border-radius: 8px;
  box-shadow: 0 4px 6px rgba(0,0,0,0.1);
}
.cart-empty {
  text-align: center;
  padding: 1rem;
  color: #888;
}
.cart-items {
  list-style: none;
}
.cart-item {
  display: flex;         
  align-items: center;  
  padding: 15px 10px;
  border-bottom: 1px solid var(--cor-borda);
  gap: 1rem;            
}
.cart-item:last-child {
  border-bottom: none;
}
.item-name {
  flex-grow: 1;          
  font-weight: 600;
  text-align: left;      
}
.item-price {
  flex-shrink: 0;       
  min-width: 120px;     
  text-align: right;    
  font-weight: 600;
}
.remove-btn {
  flex-shrink: 0;       
  background-color: #e74c3c;
  font-size: 0.8rem;
  padding: 5px 10px;
}
.remove-btn:hover {
  background-color: #c0392b;
}
.feedback-message {
  text-align: center;
  padding: 2rem;
}

.popup-notification {
  position: fixed; 
  bottom: 20px;
  left: 50%;
  transform: translateX(-50%);
  background-color: var(--cor-primaria);
  color: var(--cor-branco);
  padding: 15px 25px;
  border-radius: 8px;
  box-shadow: 0 4px 8px rgba(0,0,0,0.2);
  z-index: 1000;
  font-weight: 600;
}

.fade-enter-from {
  opacity: 0;
  transform: translateX(-50%) translateY(20px);
}

.fade-enter-active {
  transition: all 0.5s ease;
}

.fade-leave-to {
  opacity: 0;
  transform: translateX(-50%) translateY(20px);
}

.fade-leave-active {
  transition: all 0.5s ease;
}
</style>