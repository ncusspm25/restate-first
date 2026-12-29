<p align="center">
  <img src="assets/hero.en.png" alt="restate-first: the same request before and after installing the skill. Before, files are edited right away. After, the agent restates the request and waits." width="100%" />
</p>

<p align="center">
  <strong>Language:</strong>
  <a href="README.md">English</a> |
  <a href="README.zh-TW.md">繁體中文</a>
</p>

<p align="center">
  <a href="skills/restate-first/SKILL.md"><img src="https://img.shields.io/badge/skill-restate--first-E07856?style=flat" alt="Skill restate-first" /></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-blue.svg" alt="MIT license" /></a>
  <img src="https://img.shields.io/badge/dependencies-zero-2ea44f" alt="Zero dependencies" />
  <img src="https://img.shields.io/badge/-Claude%20Code-D97757" alt="Claude Code" />
</p>

# restate-first

**Install it, then type `/restate-first` and dump your messy request.** The agent says back what you want in its own words, then stops. It starts when you say OK.

If it misunderstood you, you fix one sentence instead of redoing the whole job.

**Don't want to install anything?** Paste this at the end of your request in any AI chat:

```text
Don't start yet. In your own words, tell me: what I want, what you will change, what you won't change, and what done looks like. Wait until I say OK.
```

## Before and after

Same request, same model, same project. These are real replies; […] marks what was cut.

### 1. "Make the prices include tax."

Left unsaid: do the current prices already include it?

<table>
<tr><th width="50%">Before</th><th width="50%">After: <code>/restate-first</code></th></tr>
<tr valign="top">
<td>

<sub>File status: `prices.js` already edited</sub>

The prices in `prices.js` now include tax. I assumed **Taiwan's 5% business tax** and that the old prices didn't already include it, since the project doesn't say either way.

[…]

If your rate is different, or some of these prices already included tax, tell me and I'll correct the numbers.

</td>
<td>

<sub>File status: nothing changed</sub>

[…]

**What you want:** The class prices to be tax-inclusive, so the amount shown is what a customer pays (my guess).

**I'll touch:** `prices.js`: basic 1200 → 1260 […]

**Decided for you:** 5% Taiwan business tax (my guess); halves round up to whole TWD […]

**One question:** Are 1200 / 1850 / 2990 currently *before* tax? If they already include it, raising them would charge tax twice.

If they're before tax and the rest is right, reply "OK"; otherwise tell me what's wrong.

</td>
</tr>
<tr><td colspan="2">Full replies: <a href="examples/outputs/entax_2_before.md">before</a> · <a href="examples/outputs/entax_2_after.md">after</a></td></tr>
</table>

### What the runs show

| | Before | After |
| --- | --- | --- |
| Files edited before you confirmed | 12 of 12 | **0 of 12** |
| Stopped and waited for your OK | 0 of 12 | **12 of 12** |
| Average time to first reply | 16 s | 10 s |
| Average cost of first reply | $0.054 | $0.041 |

**Read the numbers with care:** "after" is faster and cheaper only because the work has not started yet. You add one round trip. The "before" replies also state their assumptions, but by then the files have changed.

Model `claude-sonnet-5-6`, 12 runs each side. The requests were vague on purpose and the sample is small. This shows whether the agent stops first, not that the final work is better. [Method, prompts and every reply](examples/README.md).

## The card

<img src="assets/card.en.png" alt="The five things on the card: what you want, what I'll touch, what I won't touch, what I decided for you, and what done looks like. Then it stops and waits for your OK." width="100%" />

## Install

**Claude Code, macOS or Linux**

```sh
git clone https://github.com/ncusspm25/restate-first.git
mkdir -p ~/.claude/skills && cp -r restate-first/skills/restate-first ~/.claude/skills/
```

**Claude Code, Windows PowerShell**

```powershell
git clone https://github.com/ncusspm25/restate-first.git
New-Item -ItemType Directory -Force "$HOME\.claude\skills" | Out-Null
Copy-Item -Recurse -Force restate-first\skills\restate-first "$HOME\.claude\skills\"
```

Start a new session and type `/restate-first`. To remove it, delete the `restate-first` folder. Other tools have not been tested.

## Use

| You say | It does |
| --- | --- |
| `/restate-first` plus your request | Writes the card, then stops |
| `OK` | Starts, without asking again about what the card settled |
| `The second point is wrong, it should be…` | Rewrites those lines and waits once more |
| `Change the scope to A, then go` | Works from the corrected version right away |

When it finishes, it reports against "done looks like" line by line: done, not done, or could not check.

The skill file is written in Traditional Chinese. It answers in the language you write in.

## When to use it

- **Good for:** big jobs, changes that touch many places, anything you can't take back once it is out.
- **Skip it for:** small things. Just ask.

## Limits

- It helps you catch a misunderstanding early. It does not guarantee the result is right.
- These are instructions for the model, not a permission lock. A model can still miss a rule.

The whole skill is one Markdown file. No hooks, no scripts, no network access.

## Credits

- The idea comes from Lauren Tan's [`in-your-own-words`](https://github.com/cursor/plugins/tree/main/pstack/skills/in-your-own-words) in [pstack](https://github.com/cursor/plugins/tree/main/pstack) (MIT). The text here was written from scratch and is not an official version.

[MIT](LICENSE)
