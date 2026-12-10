import { test, expect } from 'claude-code/testing'

const BAND = { plugin: 'long-chat-nudge', component: 'AbovePrompt', props: { hasSurvey: false, isWorking: false, maxRows: 10, maxColumns: 80 } } as const

test('no nudge before the limit', { options: { turns: 3 } }, async ($, on) => {
  on('prompt.submit', (_$, e) => ({ text: e.text }))
  on('ui.toast', () => ({ value: undefined }))
  on('ui.render', ($, e) => { const { Box } = $.ui.resolve(e); return h(Box, null) })
  await $.prompt.submit({ text: 'one' })
  await $.prompt.submit({ text: 'two' })
  for (const surface of ['terminal', 'desktop'] as const) {
    const ui = await $.ui.mount({ ...BAND, surface })
    expect(await ui.find({ type: 'Text', text: /turns long/ })).toBeUndefined()
    await ui.unmount()
  }
})

test('nudges at the limit and can be put off', { options: { turns: 3 } }, async ($, on) => {
  on('prompt.submit', (_$, e) => ({ text: e.text }))
  on('ui.toast', () => ({ value: undefined }))
  on('ui.render', ($, e) => { const { Box } = $.ui.resolve(e); return h(Box, null) })
  for (const t of ['one', 'two', 'three']) await $.prompt.submit({ text: t })
  for (const surface of ['terminal', 'desktop'] as const) {
    const ui = await $.ui.mount({ ...BAND, surface })
    expect(await ui.find({ type: 'Text', text: /3 turns long/ })).toBeDefined()
    await ui.unmount()
  }
  const ui = await $.ui.mount({ ...BAND, surface: 'desktop' })
  await ui.press({ key: 'later' })
  await ui.unmount()
  const again = await $.ui.mount({ ...BAND, surface: 'desktop' })
  expect(await again.find({ type: 'Text', text: /turns long/ })).toBeUndefined()
  await again.unmount()
})
