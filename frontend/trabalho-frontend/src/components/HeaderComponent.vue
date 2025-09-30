<script setup>
  import { RouterLink } from 'vue-router';
</script>

<template>
  <header class="main-header">
    <div class="header-container">
      <h1 class="site-title">UCDBE-commerce</h1>

      <nav class="main-nav">
        <router-link to="/">Página inicial</router-link>
        <router-link to="/Produtos">Produtos</router-link>
        <router-link to="/Admin">Administrador</router-link>
      </nav>
    </div>
  </header>
</template>

<style scoped>
.main-header {
  background-color: var(--cor-branco);
  padding: 1rem 0;
  border-bottom: 1px solid var(--cor-borda);
  box-shadow: 0 2px 4px rgba(0,0,0,0.05);
}

.header-container {
  display: flex;
  justify-content: space-between;
  align-items: center;
  max-width: var(--tamanho-container);
  margin: 0 auto;
  padding: 0 1rem;
}

.site-title {
  font-size: 1.5rem;
  font-weight: 700;
  color: var(--cor-secundaria);
}

.main-nav a {
  margin-left: 20px;
  text-decoration: none;
  color: var(--cor-texto);
  font-weight: 600;
  padding-bottom: 5px;
  border-bottom: 2px solid transparent;
  transition: all 0.2s ease;
}

.main-nav a:hover {
  color: var(--cor-primaria);
}

.main-nav a.router-link-exact-active {
  color: var(--cor-primaria);
  border-bottom-color: var(--cor-primaria);
}

</style>