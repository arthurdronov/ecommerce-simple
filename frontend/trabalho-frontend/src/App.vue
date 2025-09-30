<script setup>
  import HeaderComponent from './components/HeaderComponent.vue';
  import FooterComponent from './components/FooterComponent.vue';
</script>

<template>
  <div id="app-wrapper">
    <HeaderComponent />
    <main class="main-content">
      <router-view></router-view>
    </main>
    <FooterComponent />
  </div>
</template>

<style>
#app-wrapper {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}
.main-content {
  flex-grow: 1;
}
</style>