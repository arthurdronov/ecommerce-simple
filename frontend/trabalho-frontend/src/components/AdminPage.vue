<script setup>
import { ref, onMounted } from 'vue';
import axios from 'axios';

const produtos = ref([]);
const loading = ref(true);
const error = ref(null);

const formProduto = ref({
  _id: null,
  nome: '',
  preco: null
});

const modoEdicao = ref(false);

const API_URL = `${import.meta.env.VITE_BASE_URL}/produtos`
//const apiUrl = `${import.meta.env.BASE_URL_MOCK}`

async function fetchProdutos() {
  loading.value = true;
  error.value = null;
  try {
    const response = await axios.get(API_URL);
    produtos.value = response.data;
  } catch (err) {
    console.error("Erro ao buscar produtos:", err);
    error.value = "Não foi possível carregar os produtos.";
  } finally {
    loading.value = false;
  }
}

onMounted(fetchProdutos);


async function salvarProduto() {
  const produtoData = {
    nome: formProduto.value.nome,
    preco: parseFloat(formProduto.value.preco)
  };

  try {
    if (modoEdicao.value) {
      await axios.put(`${API_URL}/${formProduto.value._id}`, produtoData);
      alert('Produto atualizado com sucesso!');
    } else {
      await axios.post(API_URL, produtoData);
      alert('Produto cadastrado com sucesso!');
    }
    limparFormulario();
    await fetchProdutos();
  } catch (err) {
    console.error("Erro ao salvar produto:", err);
    alert('Erro ao salvar produto. Verifique o console.');
  }
}

async function excluirProduto(id) {
  if (window.confirm('Tem certeza que deseja excluir este produto?')) {
    try {
      await axios.delete(`${API_URL}/${id}`);
      alert('Produto excluído com sucesso!');
      await fetchProdutos();
    } catch (err) {
      console.error("Erro ao excluir produto:", err);
      alert('Erro ao excluir produto.');
    }
  }
}

function prepararEdicao(produto) {
  formProduto.value = { ...produto };
  modoEdicao.value = true;
}

function limparFormulario() {
  formProduto.value = { _id: null, nome: '', preco: null };
  modoEdicao.value = false;
}
</script>

<template>
  <div class="container">
    <h1>Área Administrativa</h1>

    <div class="form-container">
      <h2>{{ modoEdicao ? 'Editar Produto' : 'Cadastrar Novo Produto' }}</h2>
      <form @submit.prevent="salvarProduto">
        <div class="form-group">
          <label for="nome">Nome do Produto</label>
          <input id="nome" v-model="formProduto.nome" type="text" placeholder="Ex: Macbook Pro" required>
        </div>
        <div class="form-group">
          <label for="preco">Preço (R$)</label>
          <input id="preco" v-model.number="formProduto.preco" type="number" step="0.01" placeholder="Ex: 7500.00" required>
        </div>
        <div class="form-actions">
          <button type="submit">{{ modoEdicao ? 'Atualizar' : 'Cadastrar' }}</button>
          <button v-if="modoEdicao" type="button" @click="limparFormulario" class="btn-cancel">Cancelar Edição</button>
        </div>
      </form>
    </div>

    <div class="list-container">
      <h2>Produtos Cadastrados</h2>
      <div v-if="loading">Carregando produtos...</div>
      <div v-else-if="error" class="error-message">{{ error }}</div>
      <table v-else-if="produtos.length > 0">
        <thead>
          <tr>
            <th>Nome</th>
            <th>Preço</th>
            <th>Ações</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="produto in produtos" :key="produto._id">
            <td>{{ produto.nome }}</td>
            <td>R$ {{ produto.preco.toFixed(2) }}</td>
            <td class="actions-cell">
              <button @click="prepararEdicao(produto)" class="btn-edit">Editar</button>
              <button @click="excluirProduto(produto._id)" class="btn-delete">Excluir</button>
            </td>
          </tr>
        </tbody>
      </table>
      <div v-else>Nenhum produto cadastrado.</div>
    </div>
  </div>
</template>

<style scoped>
h1, h2 {
  color: var(--cor-secundaria);
}

.form-container, .list-container {
  background-color: var(--cor-branco);
  padding: 2rem;
  border-radius: 8px;
  box-shadow: 0 4px 6px rgba(0,0,0,0.1);
  margin-bottom: 2rem;
}

.form-group {
  margin-bottom: 1rem;
}

.form-group label {
  display: block;
  margin-bottom: 0.5rem;
  font-weight: 600;
}

.form-group input {
  width: 100%;
  padding: 10px;
  border: 1px solid var(--cor-borda);
  border-radius: 5px;
  font-size: 1rem;
}

.form-actions {
  display: flex;
  gap: 1rem;
  margin-top: 1.5rem;
}

.btn-cancel {
  background-color: #7f8c8d;
}
.btn-cancel:hover {
  background-color: #6c7a7b;
}

table {
  width: 100%;
  border-collapse: collapse;
}
th, td {
  padding: 15px;
  text-align: left;
  border-bottom: 1px solid var(--cor-borda);
}
thead {
  background-color: #f5f5f5;
}
.actions-cell {
  display: flex;
  gap: 10px;
}
.btn-edit {
  background-color: #3498db;
}
.btn-edit:hover {
  background-color: #2980b9;
}
.btn-delete {
  background-color: #e74c3c;
}
.btn-delete:hover {
  background-color: #c0392b;
}
.error-message {
  color: #e74c3c;
}
</style>