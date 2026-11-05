import { describe, it, expect } from 'vitest'
import { shallowMount } from '@vue/test-utils'
import { IonInput } from '@ionic/vue'
import SearchResults from '@/components/SearchResults.vue'

describe('SearchResults', () => {
  it('renders the input',  () => {
    const wrapper = shallowMount(SearchResults, {
      props: {
        modelValue: 'Daria'
      }
    })

    const input = wrapper.findComponent(IonInput)

    expect(input.exists()).toBe(true)
    expect(input.props('value')).toBe('Daria')
  })

  it('emits update:modelValue when typing', async () => {
    const wrapper = shallowMount(SearchResults, {
      props: {
        modelValue: ''
      }
    })

    const input = wrapper.findComponent(IonInput)

    await input.vm.$emit('ionInput', {
      detail: {
        value: 'Daria'
      }
    })

    expect(wrapper.emitted('update:modelValue')).toEqual([
      ['Daria']
    ])
 })
})

 


//     const input = wrapper.findComponent(IonInput)

//     await input.vm.$emit('ionInput', {
//       detail: {
//         value: 'Daria'
//       }
//     })

//     expect(wrapper.emitted('update:modelValue')).toEqual([
//       ['Daria']
//     ])
//   })
// })





// import { describe, it, expect } from 'vitest'
// import { shallowMount } from '@vue/test-utils'
// import { IonInput } from '@ionic/vue'
// import SearchResults from '@/components/SearchResults.vue'

// describe('SearchResults', () => {
//   it('renders the input', () => {
//     const wrapper = shallowMount(SearchResults, {
//       props: {
//         modelValue: 'Daria'
//       }
//     })

//     const input = wrapper.findComponent(IonInput)

//     expect(input.exists()).toBe(true)
//     expect(input.props('value')).toBe('Daria')
//   })

//   it('emits update:modelValue when typing', async () => {
//     const wrapper = shallowMount(SearchResults, {
//       props: {
//         modelValue: ''
//       }
//     })

//     const input = wrapper.findComponent(IonInput)

//     await input.vm.$emit('ionInput', {
//       detail: {
//         value: 'Daria'
//       }
//     })

//     expect(wrapper.emitted('update:modelValue')).toEqual([
//       ['Daria']
//     ])
//   })
// })
