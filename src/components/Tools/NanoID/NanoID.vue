<script setup lang="ts">
import { t } from '@/i18n'

import { computed, reactive } from 'vue'
import DetailHeader from '@/components/Layout/DetailHeader/DetailHeader.vue'
import ToolDetail from '@/components/Layout/ToolDetail/ToolDetail.vue'
import { copy } from '@/utils/string'
import { ElMessage } from 'element-plus'
import { buildNanoIdAlphabet, generateNanoId } from '@/utils/nanoid'

const info = reactive({
  title: 'Nano ID生成器',
  resStr: '',
  checkedNum: true,
  checkedLower: true,
  checkedUpper: false,
  checkedSymbol: false,
  checkedExclude: false,
  excludeChars: '0oO1iIlLq9g',
  count: 8,
  length: 8,
  autosize: {
    minRows: 5
  },
})

const alphabet = computed(() => buildNanoIdAlphabet({
  digits: info.checkedNum,
  lowercase: info.checkedLower,
  uppercase: info.checkedUpper,
  symbols: info.checkedSymbol,
  excludeEnabled: info.checkedExclude,
  excludedChars: info.excludeChars,
}))

const showWarning = (message: string) => {
  ElMessage({
    message,
    type: 'warning',
    duration: 1500
  })
}

// 生成
const gen = () => {
  if (!Number.isInteger(info.count) || info.count < 1 || info.count > 1024) {
    showWarning(t('生成数量范围在1~1024'))
    return
  }
  if (!Number.isInteger(info.length) || info.length < 1 || info.length > 256) {
    showWarning(t('长度范围在1~256'))
    return
  }
  if (alphabet.value === '') {
    showWarning(t('可用字符为空，请选择字符表或调整排除字符'))
    return
  }

  info.resStr = Array.from(
    { length: info.count },
    () => generateNanoId(alphabet.value, info.length)
  ).join('\n')
}

// 复制全部
const copyRes = async (resStr: string) => {
  copy(resStr)
}
</script>

<template>
  <div class="flex flex-col mt-3 flex-1">
    <DetailHeader :title="info.title"></DetailHeader>

    <div class="p-4 rounded-2xl bg-white">
      <div>
        <div class="mb-2 font-medium">{{ t('字符表') }}</div>
        <div class="flex flex-wrap items-center gap-y-1">
          <el-checkbox v-model="info.checkedNum">{{ t('0-9') }}</el-checkbox>
          <el-checkbox v-model="info.checkedLower">{{ t('a-z') }}</el-checkbox>
          <el-checkbox v-model="info.checkedUpper">{{ t('A-Z') }}</el-checkbox>
          <el-checkbox v-model="info.checkedSymbol">{{ t('_-') }}</el-checkbox>
          <el-checkbox v-model="info.checkedExclude">{{ t('排除字符') }}</el-checkbox>
        </div>
        <el-input
          v-if="info.checkedExclude"
          v-model="info.excludeChars"
          class="mt-3"
          :placeholder="t('请输入排除字符')"
        >
          <template #prepend>{{ t('排除字符:') }}</template>
        </el-input>
        <div class="mt-2 text-xs text-gray-400">
          {{ t('可用字符：{count} 个', { count: alphabet.length }) }}
        </div>
      </div>

      <div class="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <div class="mb-1 flex justify-between text-sm">
            <span>{{ t('生成数量:') }}</span>
            <span class="text-xs text-gray-400">1-1024</span>
          </div>
          <el-input-number
            v-model="info.count"
            style="width: 100%"
            :min="1"
            :max="1024"
            :step="1"
            :precision="0"
            step-strictly
            controls-position="right"
          />
        </div>
        <div>
          <div class="mb-1 flex justify-between text-sm">
            <span>{{ t('长度:') }}</span>
            <span class="text-xs text-gray-400">1-256</span>
          </div>
          <el-input-number
            v-model="info.length"
            style="width: 100%"
            :min="1"
            :max="256"
            :step="1"
            :precision="0"
            step-strictly
            controls-position="right"
          />
        </div>
      </div>

      <div class="mt-3 mb-3">
        <el-button type="primary" @click="gen">{{ t('生成') }}</el-button>
        <el-button type="primary" @click="copyRes(info.resStr)">{{ t('复制全部') }}</el-button>
      </div>
      <!-- res -->
      <div>
        <el-input type="textarea" :autosize="info.autosize" v-model="info.resStr"></el-input>
      </div>
    </div>

    <!-- desc -->
    <ToolDetail :title="t('描述')">
      <el-text>{{ t('在线批量生成 Nano ID，支持自定义字符表、长度和排除字符。') }}</el-text>
    </ToolDetail>
  </div>
</template>

<style scoped>

</style>
