import { storeToRefs } from 'pinia'
import { useI18n } from 'vue-i18n'
import { MittEnum, ModalEnum } from '@/enums'
import { useLogin } from '@/hooks/useLogin.ts'
import { useMitt } from '@/hooks/useMitt.ts'
import { useWindow } from '@/hooks/useWindow.ts'
import { useSettingStore } from '@/stores/setting'
import * as ImRequestUtils from '@/utils/ImRequestUtils'

/**
 * 这里的顶部的操作栏使用pinia写入了localstorage中
 */
/** 下半部分操作栏配置 */
const baseItemsBottom: Array<Omit<OPT.L.Common, 'title' | 'shortTitle'>> = [
  {
    url: 'fileManager',
    icon: 'file',
    iconAction: 'file-action',
    size: {
      width: 840,
      height: 600
    },
    window: {
      resizable: false
    }
  },
  {
    url: 'mail',
    icon: 'collect',
    iconAction: 'collect-action',
    size: {
      width: 840,
      height: 600
    },
    window: {
      resizable: true
    }
  }
]

const useItemsBottom = () =>
  (() => {
    const { t } = useI18n()
    return computed<OPT.L.Common[]>(() => [
      {
        ...baseItemsBottom[0],
        title: t('home.action.file_manager'),
        shortTitle: t('home.action.file_manager_short_title')
      },
      {
        ...baseItemsBottom[1],
        title: t('home.action.favorite'),
        shortTitle: t('home.action.favorite_short_title')
      }
    ])
  })()
/** 设置列表菜单项 */
const useMoreList = () => {
  const { t } = useI18n()
  const { createWebviewWindow } = useWindow()
  const settingStore = useSettingStore()
  const { login } = storeToRefs(settingStore)
  const { logout, resetLoginState } = useLogin()

  return computed<OPT.L.MoreList[]>(() => [
    {
      label: t('menu.check_update'),
      icon: 'arrow-circle-up',
      click: () => {
        useMitt.emit(MittEnum.LEFT_MODAL_SHOW, {
          type: ModalEnum.CHECK_UPDATE
        })
      }
    },
    {
      label: t('menu.lock_screen'),
      icon: 'lock',
      click: () => {
        useMitt.emit(MittEnum.LEFT_MODAL_SHOW, {
          type: ModalEnum.LOCK_SCREEN
        })
      }
    },
    {
      label: t('menu.settings'),
      icon: 'settings',
      click: async () => {
        await createWebviewWindow('设置', 'settings', 840, 840, '', true, 840, 600)
      }
    },
    {
      label: t('menu.about'),
      icon: 'info',
      click: async () => {
        await createWebviewWindow('关于', 'about', 360, 480)
      }
    },
    {
      label: t('menu.sign_out'),
      icon: 'power',
      click: async () => {
        try {
          await ImRequestUtils.logout({ autoLogin: login.value.autoLogin })
          await resetLoginState()
          await logout()
        } catch (error) {
          console.error('退出登录失败:', error)
          window.$message.error('退出登录失败，请重试')
        }
      }
    }
  ])
}

export { useItemsBottom, useMoreList }
