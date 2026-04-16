<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import { useQuiz } from '../composables/useQuiz'
import { useStorage } from '../composables/useStorage'
import type { QuizResult } from '../types/quiz'

const router = useRouter()
const { result, restart } = useQuiz()
const storage = useStorage()

const localResult = ref<QuizResult | null>(null)

onMounted(() => {
  // 有内存结果直接用，否则从 localStorage 恢复
  localResult.value = result.value ?? storage.loadResult()
  if (!localResult.value) {
    router.replace('/')
  }
})

function copyShareText() {
  if (!localResult.value) return
  const { mainPersona, subPersona } = localResult.value
  const text = `我在《互联网赛博人物TI》中测出了【${mainPersona.name}】！\n"${mainPersona.shareTitle}"\n副人格：${subPersona.name}\n来测测你是谁：${location.origin}`
  navigator.clipboard.writeText(text).catch(() => {})
  copied.value = true
  setTimeout(() => (copied.value = false), 2000)
}

const copied = ref(false)
</script>

<template>
  <main class="min-h-dvh flex flex-col items-center justify-center px-4 py-12" v-if="localResult">
    <div class="w-full max-w-sm">

      <!-- 彩蛋提示 -->
      <div
        v-if="localResult.isEasterEgg"
        class="font-pixel text-[9px] text-center mb-4 animate-flicker"
        style="color: #FF2D55;"
      >
        ⚡ 恭喜！你触发了隐藏彩蛋人格 ⚡
      </div>

      <!-- 主人格卡片（临时像素风 DOM 版，Phase 3 换成 PixelCard 组件） -->
      <div
        class="pixel-panel scanlines relative mb-5 overflow-hidden"
        :style="{
          '--accent': localResult.mainPersona.theme.accentColor,
          background: localResult.mainPersona.theme.bgColor,
        }"
      >
        <!-- 扫描线装饰 -->
        <div class="relative z-10 p-6">
          <!-- 系统标识 -->
          <div class="font-pixel text-[7px] opacity-40 mb-4" :style="{ color: localResult.mainPersona.theme.accentColor }">
            [ PERSONA IDENTIFIED ]
          </div>

          <!-- 像素人物占位（你后续替换为真实立绘） -->
          <div
            class="w-20 h-20 mx-auto mb-4 border-2 flex items-center justify-center text-4xl"
            :style="{ borderColor: localResult.mainPersona.theme.accentColor, background: localResult.mainPersona.theme.frameColor }"
          >
            {{ localResult.mainPersona.theme.symbol }}
          </div>

          <!-- 人格名称 -->
          <h1
            class="font-pixel text-lg text-center mb-1"
            :style="{ color: localResult.mainPersona.theme.accentColor }"
          >
            {{ localResult.mainPersona.name }}
          </h1>
          <p class="font-pixel text-[9px] text-center opacity-70 mb-4" :style="{ color: localResult.mainPersona.theme.accentColor }">
            {{ localResult.mainPersona.subtitle }}
          </p>

          <!-- 标签 -->
          <div class="flex flex-wrap gap-2 justify-center mb-4">
            <span
              v-for="tag in localResult.mainPersona.tags"
              :key="tag"
              class="pixel-tag"
              :style="{ '--accent': localResult.mainPersona.theme.accentColor }"
            >
              {{ tag }}
            </span>
          </div>

          <!-- 一句话 shareTitle -->
          <p
            class="font-body text-sm text-center italic opacity-90 leading-relaxed border-t pt-4"
            :style="{ color: localResult.mainPersona.theme.titleColor, borderColor: localResult.mainPersona.theme.frameColor }"
          >
            "{{ localResult.mainPersona.shareTitle }}"
          </p>
        </div>
      </div>

      <!-- 人格描述 -->
      <div class="pixel-panel p-4 mb-4" style="--accent: #2a2a3d; background: #12121a;">
        <p class="font-body text-gray-300 text-sm leading-relaxed">
          {{ localResult.mainPersona.description }}
        </p>
      </div>

      <!-- 副人格 -->
      <div
        class="pixel-panel px-4 py-3 mb-6 flex items-center gap-3"
        :style="{ '--accent': localResult.subPersona.theme.accentColor, background: localResult.subPersona.theme.bgColor }"
      >
        <span class="text-xl">{{ localResult.subPersona.theme.symbol }}</span>
        <div>
          <div class="font-pixel text-[8px] text-gray-500 mb-0.5">副人格</div>
          <div class="font-pixel text-[10px]" :style="{ color: localResult.subPersona.theme.accentColor }">
            {{ localResult.subPersona.name }} · {{ localResult.subPersona.subtitle }}
          </div>
        </div>
      </div>

      <!-- 操作按钮 -->
      <div class="flex flex-col gap-3">
        <button
          class="pixel-btn-filled w-full font-pixel text-[10px] py-4"
          style="--accent: #F5C542;"
          @click="copyShareText"
        >
          {{ copied ? '✓ 已复制！' : '📋 复制结果发给朋友' }}
        </button>
        <button
          class="pixel-btn w-full font-pixel text-[10px] py-3"
          style="--accent: #7EC8E3;"
          @click="restart"
        >
          ↺ 再测一次
        </button>
      </div>

    </div>
  </main>
</template>
