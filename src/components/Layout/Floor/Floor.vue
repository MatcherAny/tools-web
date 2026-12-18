<script setup lang="ts">
import { t } from '@/i18n'
import {  ref } from 'vue';
const appDesc = ref(import.meta.env.VITE_APP_DESC || '')
const currentYear: number = new Date().getFullYear();
</script>

<template>
  <div class="w-full rounded-2xl z-10 p-5 text-center tech-footer">
    <el-text>{{ t(appDesc) }}  © {{ currentYear }} <a href="https://github.com/MatcherAny/tools-web" target="_blank" class="text-blue-700 tech-link">Tools-Web</a> <span class="mx-1">|</span> <a href="https://beian.miit.gov.cn/" target="_blank" rel="noopener noreferrer" class="text-blue-700 tech-link">皖ICP备2026048056号-1</a></el-text>
  </div>
</template>

<style scoped>
/* 简约页脚 */
.tech-footer {
  background: transparent;
  border: none;
  position: relative;
}

/* 简约链接 */
.tech-link {
  transition: all 0.2s ease;
  text-decoration: none;
}

.tech-link:hover {
  color: #409EFF;
}
</style>
