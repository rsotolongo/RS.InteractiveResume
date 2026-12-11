import { flushPromises, mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import FilePreview from '../src/components/FilePreview.vue'

const preview = async (name: string, content: string) => {
  const wrapper = mount(FilePreview, {
    props: { file: { name, path: name, readContent: async () => content } },
  })
  await flushPromises()
  return wrapper
}

describe('FilePreview', () => {
  it('filePreview_dockerfile_rendersHighlightedContent', async () => {
    const wrapper = await preview('Dockerfile', 'FROM php:8.4-apache\nRUN echo ok')
    expect(wrapper.find('[role=alert]').exists()).toBe(false)
    expect(wrapper.get('pre').text()).toContain('FROM php:8.4-apache')
    expect(wrapper.find('.hljs-keyword').exists()).toBe(true)
  })

  it('filePreview_unregisteredLanguage_fallsBackToPlainText', async () => {
    const wrapper = await preview('notes.txt', 'plain text')
    expect(wrapper.get('pre').text()).toBe('plain text')
  })

  it('filePreview_phpFile_rebuildsIndentation', async () => {
    const wrapper = await preview('a.php', 'class A\n{\nfoo();\n}')
    expect(wrapper.get('pre').text()).toContain('\n    foo();')
  })

  it('filePreview_pascalFile_rendersHighlightedContent', async () => {
    const wrapper = await preview('uA.pas', "unit uA;\nbegin\n  S := 'x'; // note\nend.")
    expect(wrapper.find('.hljs-keyword').exists()).toBe(true)
    expect(wrapper.find('.hljs-string').exists()).toBe(true)
    expect(wrapper.find('.hljs-comment').exists()).toBe(true)
  })
})
