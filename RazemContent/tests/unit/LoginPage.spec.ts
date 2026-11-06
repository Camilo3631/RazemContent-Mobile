import { describe, it, expect, vi } from "vitest";
import { mount } from "@vue/test-utils";
import { ref } from "vue";
import LoginPage from "@/views/LoginPage.vue";

const login = vi.fn()
const loading = ref<boolean>(false)
const error = ref<string | null>(null)

vi.mock('@/composables/useLogin', () => ({
  useLogin: () => ({
    login,
    loading,
    error
  })
}))

const createWrapper = () =>
 mount(LoginPage, {
    global: {
      stubs: {
        Layout: {
          template: '<div><slot /></div>',
        },
        RouterLink: true,
        OhVueIcon: true,
      },
    },
 })

describe('LoginPage', () => {
  it('renders the login form', () => {
    const wrapper = createWrapper()

    expect(wrapper.text()).toContain('Login User')
    expect(wrapper.find('input[type="email"]').exists()).toBe(true)
  })

  it('does not show erro message by default', () => {
    const wrapper = createWrapper()

    expect(wrapper.text()).not.toContain('Credenciales inválidas')
  })

  it('shows error message when error exists', () => {
    error.value = 'Credenciales inválidas'

    const wrapper = createWrapper()

    expect(wrapper.text()).toContain('Credenciales inválidas')

    error.value = null
  })

  it('calls login on submit', async () => {
    const wrapper  = createWrapper()

    await wrapper.find('input[type="email"]').setValue('test@test.com')
    await wrapper.find('input[type="password"]').setValue('123456')
    await wrapper.find('form').trigger('submit.prevent')

    expect(login).toHaveBeenCalled()
  })

  it('toggles passoword visibility', async () => {
    const wrapper = createWrapper()

    expect(wrapper.find('input[type="password"]').exists()).toBe(true)

    await wrapper.find('button[type="button"]').trigger('click')

    expect(wrapper.find('input[type="text"]').exists()).toBe(true)
  })

  it('shows loading text when loading is true', () => {
    loading.value = true

    const wrapper = createWrapper()

    expect(wrapper.text()).toContain('Ingresando...')

    loading.value = false
  })
})