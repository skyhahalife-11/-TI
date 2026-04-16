<script setup lang="ts">
import { onMounted } from 'vue'
import { useQuiz } from '../composables/useQuiz'

const {
  currentQuestion, currentIndex, totalQuestions,
  progress, isFirst, isLast, currentAnswer,
  selectOption, next, prev, restoreFromStorage,
} = useQuiz()

onMounted(() => {
  restoreFromStorage()
})
</script>

<template>
  <main class="min-h-dvh flex flex-col items-center justify-center px-4 py-10">
    <div class="w-full max-w-sm">

      <!-- 顶部进度区 -->
      <div class="mb-5">
        <div class="flex justify-between items-center mb-2">
          <span class="font-pixel text-[8px] text-gray-500">
            QUESTION {{ currentIndex + 1 }} / {{ totalQuestions }}
          </span>
          <span class="font-pixel text-[8px]" style="color: #F5C542;">
            {{ Math.round(progress) }}%
          </span>
        </div>
        <!-- RPG 血条式进度条 -->
        <div class="pixel-progress-bar" style="--accent: #F5C542;">
          <div class="pixel-progress-fill" :style="{ width: progress + '%' }" />
        </div>
      </div>

      <!-- 题目卡片 -->
      <div
        class="pixel-panel p-5 mb-5 relative scanlines"
        style="--accent: #F5C542; background: #12121a;"
      >
        <div class="font-pixel text-[8px] text-yellow-500 opacity-50 mb-3">// QUERY</div>
        <p class="font-body text-white text-base leading-relaxed relative z-10">
          {{ currentQuestion?.title }}
        </p>
      </div>

      <!-- 选项列表 -->
      <div class="space-y-2 mb-6">
        <button
          v-for="opt in currentQuestion?.options"
          :key="opt.id"
          class="w-full text-left px-4 py-3 border-2 font-body text-sm transition-all duration-75 flex items-start gap-3"
          :class="[
            currentAnswer === opt.id
              ? 'border-yellow-400 bg-yellow-400/10 text-yellow-300'
              : 'border-gray-700 bg-pixel-panel text-gray-300 hover:border-gray-500 hover:bg-gray-800/50'
          ]"
          @click="selectOption(opt.id)"
        >
          <span
            class="font-pixel text-[9px] shrink-0 mt-0.5"
            :class="currentAnswer === opt.id ? 'text-yellow-400' : 'text-gray-600'"
          >
            {{ opt.id }}
          </span>
          <span>{{ opt.text }}</span>
        </button>
      </div>

      <!-- 导航按钮 -->
      <div class="flex gap-3">
        <button
          v-if="!isFirst"
          class="pixel-btn flex-1 text-center font-pixel text-[9px] py-3"
          style="--accent: #7EC8E3;"
          @click="prev"
        >
          ← 上一题
        </button>
        <button
          class="pixel-btn-filled flex-1 text-center font-pixel text-[9px] py-3"
          :class="{ 'opacity-50 cursor-not-allowed': !currentAnswer }"
          style="--accent: #F5C542;"
          :disabled="!currentAnswer"
          @click="next"
        >
          {{ isLast ? '✓ 查看结果' : '下一题 →' }}
        </button>
      </div>

    </div>
  </main>
</template>
