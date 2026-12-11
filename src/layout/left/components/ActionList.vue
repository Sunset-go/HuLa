<template>
  <div ref="actionList" class="flex-1 mt-20px flex-col-x-center justify-between" data-tauri-drag-region>
    <!-- 上部分操作栏 -->
    <header ref="header" class="flex-col-x-center gap-10px color-[--left-icon-color]">
      <div
        v-for="(item, index) in menuTop"
        :key="index"
        :class="[
          { active: activeUrl === item.url },
          openWindowsList.has(item.url) ? 'color-[--left-win-icon-color]' : 'top-action flex-col-center',
          showMode === ShowModeEnum.ICON ? 'p-[6px_8px]' : 'w-46px py-4px'
        ]"
        style="text-align: center"
        @click="pageJumps(item.url, item.title, item.size, item.window)"
        :title="item.title">
        <!-- 已经打开窗口时展示 -->
        <n-popover :show-arrow="false" v-if="openWindowsList.has(item.url)" trigger="hover" placement="right">
          <template #trigger>
            <n-badge :max="99" :value="item.badge">
              <svg class="size-22px">
                <use
                  :href="`#${activeUrl === item.url || openWindowsList.has(item.url) ? item.iconAction || item.icon : item.icon}`"></use>
              </svg>
            </n-badge>
          </template>
          <p>{{ item.title }} {{ t('home.action.opened') }}</p>
        </n-popover>
        <!-- 该选项无提示时展示 -->
        <!-- 消息提示 -->
        <n-badge
          v-if="item.url === 'message'"
          :max="99"
          :value="unReadMark.newMsgUnreadCount"
          :show="unreadReady && unReadMark.newMsgUnreadCount > 0">
          <svg class="size-22px">
            <use
              :href="`#${activeUrl === item.url || openWindowsList.has(item.url) ? item.iconAction : item.icon}`"></use>
          </svg>
        </n-badge>
        <!-- 好友提示 -->
        <n-badge
          v-if="item.url === 'friendsList'"
          :max="99"
          :value="unreadApplyCount"
          :show="unreadApplyCount > 0 && unreadReady">
          <svg class="size-22px">
            <use
              :href="`#${activeUrl === item.url || openWindowsList.has(item.url) ? item.iconAction : item.icon}`"></use>
          </svg>
        </n-badge>
        <p v-if="showMode === ShowModeEnum.TEXT && item.title" class="text-(10px center)">
          {{ item.shortTitle }}
        </p>
      </div>
    </header>

    <!-- 下部分操作栏 -->
    <footer class="flex-col-x-center mt-10px gap-10px color-[--left-icon-color] select-none">
      <div
        v-for="(item, index) in itemsBottom"
        :key="index"
        :class="[
          { active: activeUrl === item.url },
          openWindowsList.has(item.url) ? 'color-[--left-win-icon-color]' : 'bottom-action flex-col-center',
          showMode === ShowModeEnum.ICON ? 'p-[6px_8px]' : 'w-46px py-4px'
        ]"
        style="text-align: center"
        @click="pageJumps(item.url, item.title, item.size, item.window)"
        :title="item.title">
        <!-- 已经打开窗口时展示 -->
        <n-popover :show-arrow="false" v-if="openWindowsList.has(item.url)" trigger="hover" placement="right">
          <template #trigger>
            <n-badge :max="99" :value="item.badge">
              <svg class="size-22px">
                <use
                  :href="`#${activeUrl === item.url || openWindowsList.has(item.url) ? item.iconAction : item.icon}`"></use>
              </svg>
            </n-badge>
          </template>
          <p>{{ item.title }} {{ t('home.action.opened') }}</p>
        </n-popover>
        <!-- 该选项无提示时展示 -->
        <n-badge v-else :max="99" :value="item.badge">
          <svg class="size-22px">
            <use
              :href="`#${activeUrl === item.url || openWindowsList.has(item.url) ? item.iconAction : item.icon}`"></use>
          </svg>
        </n-badge>
        <p v-if="showMode === ShowModeEnum.TEXT && item.title" class="menu-text text-(10px center)">
          {{ item.shortTitle }}
        </p>
      </div>

      <!--  更多选项面板  -->
      <div :title="t('home.action.more')" :class="{ 'bottom-action py-4px': showMode === ShowModeEnum.TEXT }">
        <n-popover
          v-model:show="settingShow"
          style="padding: 0; background: transparent; user-select: none"
          :show-arrow="false"
          trigger="click">
          <template #trigger>
            <svg
              :class="[
                { 'color-[--left-active-hover]': settingShow },
                showMode === ShowModeEnum.ICON ? 'more p-[6px_8px]' : 'w-46px'
              ]"
              class="size-22px relative"
              @click="settingShow = !settingShow">
              <use :href="settingShow ? '#hamburger-button-action' : '#hamburger-button'"></use>
            </svg>
          </template>
          <div class="setting-item">
            <div class="menu-list">
              <div v-for="(item, index) in moreList" :key="index">
                <div class="menu-item" @click="() => item.click()">
                  <svg>
                    <use :href="`#${item.icon}`"></use>
                  </svg>
                  {{ item.label }}
                </div>
              </div>
            </div>
          </div>
        </n-popover>
        <p v-if="showMode === ShowModeEnum.TEXT" class="text-(10px center)">{{ t('home.action.more') }}</p>
      </div>
    </footer>
  </div>
</template>
<script setup lang="ts">
import { invoke } from '@tauri-apps/api/core'
import { WebviewWindow } from '@tauri-apps/api/webviewWindow'
import { ShowModeEnum } from '@/enums'
import { useTauriListener } from '@/hooks/useTauriListener.ts'
import { useGlobalStore } from '@/stores/global.ts'
import { useMenuTopStore } from '@/stores/menuTop.ts'
import { useSettingStore } from '@/stores/setting.ts'
import { useItemsBottom, useMoreList } from '../config.tsx'
import { leftHook } from '../hook.ts'
import { storeToRefs } from 'pinia'
import { useI18n } from 'vue-i18n'

const appWindow = WebviewWindow.getCurrent()
const { addListener } = useTauriListener()
const globalStore = useGlobalStore()
const { showMode } = storeToRefs(useSettingStore())
const { menuTop } = storeToRefs(useMenuTopStore())
const itemsBottom = useItemsBottom()
const { t } = useI18n()
const unReadMark = computed(() => globalStore.unReadMark)
const unreadReady = computed(() => globalStore.unreadReady)
// const headerRef = useTemplateRef('header')
// const actionListRef = useTemplateRef('actionList')
//const { } = toRefs(getCurrentInstance) // 所有菜单的外层div
const moreList = useMoreList()
const { activeUrl, openWindowsList, settingShow, pageJumps } = leftHook()

const unreadApplyCount = computed(() => {
  return globalStore.unReadMark.newFriendUnreadCount + globalStore.unReadMark.newGroupUnreadCount
})

const startResize = () => {
  window.dispatchEvent(new Event('resize'))
}

/** 调整主界面高度 */
const setHomeHeight = () => {
  invoke('set_height', { height: showMode.value === ShowModeEnum.TEXT ? 505 : 423 })
}

onMounted(async () => {
  // 初始化窗口高度
  setHomeHeight()

  // 触发一次 resize 事件，让布局重新计算
  startResize()

  // 监听自定义事件，处理设置中菜单显示模式切换导致的高度变化
  await addListener(
    appWindow.listen('startResize', () => {
      startResize()
    }),
    'startResize'
  )
})
</script>
<style lang="scss" scoped>
@use '../style';

.setting-item {
  left: 24px;
  bottom: -40px;
}
</style>
