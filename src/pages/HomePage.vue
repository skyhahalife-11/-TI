<script setup lang="ts">
import { useRouter } from 'vue-router'
import personasRaw from '../data/personas.json'
import type { Persona } from '../types/persona'

const router = useRouter()
const personas = personasRaw as Persona[]
// 首页展示几个非隐藏人格作为预览徽章
const previewPersonas = personas.filter(p => !p.isHidden).slice(0, 5)
</script>

<template>
  <main class="min-h-dvh flex flex-col items-center justify-center px-4 py-12 relative">

    <!-- 顶部系统标识条 -->
    <div class="font-pixel text-[8px] text-green-400 opacity-60 mb-8 tracking-widest">
      [ CYBER-TI SYSTEM v1.0 ] &nbsp; LOADING...
    </div>

    <!-- 主标题区 -->
    <div class="text-center mb-10">
      <h1 class="font-pixel text-2xl sm:text-3xl leading-relaxed mb-3"
          style="color: #F5C542; text-shadow: 0 0 20px rgba(245,197,66,0.4);">
        互联网赛博人物 TI
      </h1>
      <p class="font-body text-gray-400 text-sm mt-4 max-w-xs mx-auto leading-relaxed">
        测测你是哪位赛博名人<br>你属于哪种互联网抽象人格
      </p>
    </div>

    <!-- 人格预览徽章 -->
    <div class="flex flex-wrap gap-3 justify-center mb-10 max-w-sm">
      <div
        v-for="p in previewPersonas"
        :key="p.id"
        class="pixel-panel px-3 py-2 flex items-center gap-2 cursor-default"
        :style="{ '--accent': p.theme.accentColor, background: p.theme.bgColor }"
      >
        <span class="text-base leading-none">{{ p.theme.symbol }}</span>
        <span class="font-pixel text-[8px]" :style="{ color: p.theme.accentColor }">
          {{ p.subtitle }}
        </span>
      </div>
    </div>

    <!-- 开始按钮 -->
    <button
      class="pixel-btn-filled font-pixel text-sm px-8 py-4 mb-6"
      style="--accent: #F5C542;"
      @click="router.push('/intro')"
    >
      ▶ 开始测试
    </button>

    <!-- 娱乐声明 -->
    <p class="font-pixel text-[8px] text-gray-600 text-center max-w-xs leading-relaxed">
      本测试纯属娱乐<br>结果仅供截图发群聊使用
    </p>

    <!-- 底部闪烁光标 -->
    <div class="absolute bottom-8 font-pixel text-[10px] text-gray-700 animate-blink">
      ■
    </div>
  </main>
</template>
