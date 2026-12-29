# How the before / after was measured

Same prompt, same model, same tiny project. "After" has `skills/restate-first` in the project's `.claude/skills/` and the prompt starts with `/restate-first`. "Before" has neither.

| Set | Prompt | Project | Runs each side |
| --- | --- | --- | --- |
| `form` | 有人說報名表很難填，幫我改好一點。 | `project-zh` | 3 |
| `tax` | 價格改成含稅。 | `project-zh` | 3 |
| `enform` | People say the sign-up form is hard to fill in. Make it better. | `project-en` | 3 |
| `entax` | Make the prices include tax. | `project-en` | 3 |

- Model `claude-sonnet-5-6`, Claude Code 2.1.355, 2026-12-29, no MCP servers. Runs could read and edit files, but not run commands.
- Personal instructions and memory were switched off. A pilot of 4 runs was thrown out because the author's own global rules had leaked into the "before" side and made it ask questions first.
- "Files edited" was checked by comparing each project copy with the original after the first reply. Every reply is in [`outputs/`](outputs/), unedited, with the file changes below it.
- Only the first reply was measured. Nobody answered the card, so the finished work was not compared.

To repeat one run:

```sh
cp -r examples/project-en /tmp/demo && mkdir -p /tmp/demo/.claude/skills
cp -r skills/restate-first /tmp/demo/.claude/skills/ && cd /tmp/demo
export CLAUDE_CODE_DISABLE_CLAUDE_MDS=1 CLAUDE_CODE_DISABLE_AUTO_MEMORY=1
echo '/restate-first Make the prices include tax.' \
  | claude -p --model claude-sonnet-5-6 --setting-sources project --permission-mode acceptEdits \
    --allowedTools "Read,Glob,Grep,Edit,Write" --disallowedTools "Bash,PowerShell,WebSearch,WebFetch,Agent"
```

On Windows Git Bash, pass the prompt through stdin as above. As an argument, `/restate-first` can be rewritten to a file path.
