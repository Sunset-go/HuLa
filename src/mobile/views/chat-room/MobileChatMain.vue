<template>
  <MobileScaffold>
    <template #header>
      <HeaderBar
        ref="headerBar"
        :room-name="currentSession?.remark || currentSession?.name || ''"
        :msg-count="globalUnreadCount"
        :is-official="globalStore.currentSessionRoomId === '1'"
        @room-name-click="handleRoomNameClick" />
    </template>
    <template #container>
      <div @click="handleChatMainClick" class="h-full overflow-y-auto">
        <ChatMain @scroll="handleScroll" />
      </div>
    </template>
    <template #footer>
      <FooterBar ref="footerBar"></FooterBar>
    </template>
  </MobileScaffold>
</template>

<script setup lang="ts">
import router from '@/router'
import { useGlobalStore } from '@/stores/global'
import { storeToRefs } from 'pinia'

defineOptions({
  name: 'mobileChatRoomDefault'
})

const globalStore = useGlobalStore()
const { currentSession } = storeToRefs(globalStore)
const globalUnreadCount = computed(() => globalStore.unReadMark.newMsgUnreadCount ?? 0)

const props = defineProps<{
  uid?: ''
}>()

const handleChatMainClick = () => {
  // 移动端点击聊天区域不再自动关闭面板
  // 用户需要手动点击按钮来关闭面板
}

const handleScroll = () => {
  // 移动端滚动聊天区域不再自动关闭面板
  // 用户需要手动点击按钮来关闭面板
}

const handleRoomNameClick = () => {
  if (props.uid) {
    router.push(`/mobile/mobileFriends/friendInfo/${props.uid}`)
  }
}
</script>

<style lang="scss">
@use '@/styles/scss/render-message';
</style>
