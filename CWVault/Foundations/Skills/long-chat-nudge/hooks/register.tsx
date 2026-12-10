import { atom, read, update } from 'claude-code'
import type { Register } from 'claude-code'

// Counts the turns of this chat and, past a limit, says so above the prompt.
// It cannot start a new chat; it can only say that one would be cheaper.

const turns = atom({ plugin: 'long-chat-nudge', key: 'turns' } as const, 0)
const hiddenUntil = atom({ plugin: 'long-chat-nudge', key: 'hiddenUntil' } as const, 0)

export const register: Register = (on, options) => {
  const limit = Math.max(1, Number(options.turns ?? 20) || 20)

  on('prompt.submit', async ($, e, next) => {
    const n = await update($, turns, t => t + 1)
    if (n === limit) {
      $.ui.toast(`This chat is ${n} turns long. A new chat would be cheaper from here.`)
    }
    return next(e)
  })

  on('ui.render', { component: 'AbovePrompt' }, async ($, e, next) => {
    const n = await read($, turns)
    const until = await read($, hiddenUntil)
    if (e.props.hasSurvey || n < limit || n < until) {
      return next(e)
    }
    const { Box, Button, Text } = $.ui.resolve(e)
    return (
      <Box>
        <Text>
          This chat is {n} turns long. Start a new one; what matters is in the files.{' '}
        </Text>
        <Button
          key="later"
          label="Remind me in 10"
          onPress={() => update($, hiddenUntil, () => n + 10)}
        />
      </Box>
    )
  })
}
