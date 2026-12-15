import { describe, it, expect, vi, beforeEach  } from 'vitest'
import { mount, flushPromises } from '@vue/test-utils'
import { ref } from 'vue'
import VerifyCodePage from '@/views/VerifyCodePage.vue'

const replaceMock = vi.fn()
const routeMock = { query: { email: 'camilo@correo.com' } as Record<string, string> }

vi.mock('vue-router', () => ({
  useRoute: () => routeMock,
  useRouter: () => ({ replace: replaceMock }),
  RouterLink: { template: '<a><slot /></a>' },
}))

const verificarCodigoMock = vi.fn()
const loading = ref(false)
const error = ref('')

vi.mock('@/composables/useLogin', () => ({
  useLogin: () => ({ verificarCodigo: verificarCodigoMock, loading, error }),
}))

const limpiarMock = vi.fn()

const VerifyCodeStub = {
  name: 'VerifyCode',
  props: ['modelValue', 'error', 'disabled'],
  emits: ['update:modelValue', 'complete'],
  setup(_: unknown, { expose }: { expose: (e: object) => void }) {
    expose({ limpiar: limpiarMock })
    return {}
  },
  template: '<div data-test="verify-code" />'
}

const LayoutStub = { template: '<div><slot /></div>' }

const mountPage = () => 
  mount(VerifyCodePage, {
    global: {
      stubs: { Layout: LayoutStub, VerifyCode: VerifyCodeStub },
    },
  })

describe('VerifyCodePage', () => {
   beforeEach(() => {
    vi.clearAllMocks(),
    routeMock.query = { email: 'camilo@correo.com' }
    loading.value = false,
    error.value = ''
   })

   it('shows the email receved in the query', () => {
    const wrapper = mountPage()
    expect(wrapper.text()).toContain('camilo@correo.com')
   })

   it('redirects to login when there is no email', () => {
     routeMock.query = {}
     mountPage()
     expect(replaceMock).toHaveBeenCalledWith('/login')
   })

   it('disables the button when the code is not 6 digits long', async () => {
    const wrapper = mountPage()
    const button = wrapper.get('button[type="submit"]')
    await wrapper.getComponent(VerifyCodeStub).vm.$emit('update:modelValue', '123')
    expect(button.attributes('disabled')).toBeDefined()
   })
   
   it('enbles the button with a 6-digit code', async () => {
    const wrapper = mountPage()
    await wrapper.getComponent(VerifyCodeStub).vm.$emit('update:modelValue', '123456')
    const button = wrapper.get('button[type="submit"]')
    expect(button.attributes('disabled')).toBeUndefined()
   })

   it('calls verificarCodigo when the code is complate', async () => {
    verificarCodigoMock.mockResolvedValue(undefined)
    const wrapper = mountPage()

    await wrapper.getComponent(VerifyCodeStub).vm.$emit('complete', '123456')
    await flushPromises()

    expect(verificarCodigoMock).toHaveBeenCalledWith('camilo@correo.com', '123456')
    expect(limpiarMock).not.toHaveBeenCalled()
  })

  it('does not call verificarCodigo if the code is not a 6 digits long', async () => {
    const wrapper = mountPage()

    await wrapper.getComponent(VerifyCodeStub).vm.$emit('complete', '123')
    await flushPromises()

    expect(verificarCodigoMock).not.toHaveBeenCalled()
  })

  it('clears the field when verification fails', async () => {
   const consoleSpy = vi.spyOn(console, 'error').mockImplementation(() => {})
   verificarCodigoMock.mockRejectedValue(new Error('invalid code'))
   const wrapper = mountPage()

   await wrapper.getComponent(VerifyCodeStub).vm.$emit('complete', '123456')
   await flushPromises()

   expect(limpiarMock).toHaveBeenCalledTimes(1)
   consoleSpy.mockRestore()
  })

  it('shows the error message when there is one', async () => {
    error.value = 'Incorrect code'
    const wrapper = mountPage()
    expect(wrapper.get('[role="alert"]').text()).toBe('Incorrect code')
  })

  it('shows Verificando... while loading', async () => {
    loading.value = true
    const wrapper = mountPage()
    expect(wrapper.get('button[type="submit"]').text()).toBe('Verificando...')
  })
})




