import { describe, it, expect } from "vitest";
import { mount } from "@vue/test-utils";
import App from "@/App.vue";

describe('App', () => {
   it('mounts renders properly', () => {
    const wrapper = mount(App)
    expect(wrapper.exists()).toBe(true)
   })

   it('contains RazemContent', () => {
    const warpper = mount(App)
    expect(warpper.text()).toContain('RazemContent')
   })   
})
