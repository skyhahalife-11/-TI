<script setup lang="ts">
import { useRouter } from 'vue-router'
import questionsRaw from '../data/questions.json'

const router = useRouter()
const totalQ = questionsRaw.length
</script>

<template>
  <main class="min-h-dvh flex flex-col items-center justify-center px-4 py-12">

    <div class="w-full max-w-sm">
      <!-- 面板标题 -->
      <div class="pixel-panel p-6 mb-6" style="--accent: #7EC8E3; background: #0d1017;">
        <div class="font-pixel text-[9px] text-blue-300 mb-4 opacity-70">// SYSTEM INFO</div>

        <h2 class="font-pixel text-sm text-white mb-6 leading-relaxed">
          人格鉴定<br>说明书
        </h2>

        <ul class="space-y-4 text-sm font-body text-gray-300">
          <li class="flex items-start gap-3">
            <span class="font-pixel text-[9px] text-blue-300 mt-0.5 shrink-0">01</span>
            <span>共 {{ totalQ }} 道题，每题选一个最符合你的选项</span>
          </li>
          <li class="flex items-start gap-3">
            <span class="font-pixel text-[9px] text-blue-300 mt-0.5 shrink-0">02</span>
            <span>没有标准答案，选第一感觉就对了</span>
          </li>
          <li class="flex items-start gap-3">
            <span class="font-pixel text-[9px] text-blue-300 mt-0.5 shrink-0">03</span>
            <span>结果会生成你的专属像素人格卡，适合截图发群聊</span>
          </li>
          <li class="flex items-start gap-3">
            <span class="font-pixel text-[9px] text-yellow-400 mt-0.5 shrink-0">⚠</span>
            <span class="text-yellow-400/80">存在 2 种隐藏彩蛋人格，非常难出</span>
          </li>
        </ul>
      </div>

      <!-- 按钮区 -->
      <div class="flex flex-col gap-3">
        <button
          class="pixel-btn-filled w-full text-center font-pixel text-xs py-4"
          style="--accent: #F5C542;"
          @click="router.push('/quiz')"
        >
          ▶ 立即开始
        </button>
        <button
          class="pixel-btn w-full text-center font-pixel text-xs py-3"
          style="--accent: #7EC8E3;"
          @click="router.push('/')"
        >
          ← 返回首页
        </button>
      </div>
    </div>
  </main>
</template>
