<script setup>
import hero from './assets/hero.png'
import BlockList from './components/BlockList.vue'
</script>

<template>
  <main class="page">
    <section class="hero" :style="{ backgroundImage: `url(${hero})` }">
      <div>
        <p class="eyebrow">BLOCKCHAIN DEMO</p>
        <h1>区块链教学演示系统</h1>
        <p class="subtitle">工作量证明 · P2P 同步 · 区块浏览器</p>
      </div>
    </section>
    <BlockList />
  </main>
</template>
