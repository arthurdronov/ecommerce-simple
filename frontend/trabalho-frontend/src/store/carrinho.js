import { reactive, computed } from 'vue';

const state = reactive({
  items: [],
});

function adicionar(produto) {
  const itemExistente = state.items.find(item => item._id === produto._id);
  if (itemExistente) {
    itemExistente.qtd++;
  } else {
    state.items.push({ ...produto, qtd: 1 });
  }
}

function remover(produtoId) {
  state.items = state.items.filter(item => item._id !== produtoId);
}

export const carrinho = {
  state,

  total: computed(() => {
    return state.items.reduce((acc, item) => acc + (item.preco * item.qtd), 0);
  }),

  adicionar,
  remover,
};