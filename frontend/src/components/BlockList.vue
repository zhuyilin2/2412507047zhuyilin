<script setup>
import { onMounted, ref } from 'vue'

const blocks = ref([])
const error = ref('')

async function loadBlocks() {
  try {
    const res = await fetch('/api/chain')
    if (!res.ok) throw new Error(`HTTP ${res.status}`)
    blocks.value = await res.json()
  } catch (err) {
    error.value = '区块链 API 未启动，请先运行 blockchaindemo 的 npm start。'
  }
}

onMounted(loadBlocks)
</script>

<template>
  <section class="panel">
    <header class="panel-head">
      <div>
        <h2>区块列表</h2>
        <p>共 {{ blocks.length }} 个区块</p>
      </div>
      <button type="button" @click="loadBlocks">刷新</button>
    </header>
    <p v-if="error" class="error">{{ error }}</p>
    <div v-else class="block-list">
      <article v-for="block in blocks" :key="block.hash" class="block-card">
        <div class="block-index">#{{ block.index }}</div>
        <div class="block-body">
          <strong>{{ block.data }}</strong>
          <span class="hash">哈希：{{ block.hash }}</span>
        </div>
      </article>
    </div>
  </section>
</template>
