# restate-first｜先複述，再動手

AI 沒聽懂，做再快也白做。

這個 skill 讓 AI 在動手前，先用自己的話說一次你要什麼。你回「可以」，它才開始做。

[English](#english)

## 不想安裝？直接複製這句

貼在你的需求最後面，任何 AI 聊天工具都能用：

```text
先不要動手。用你自己的話說：我要什麼、你會動哪裡、不會動哪裡、做完長怎樣。等我說「可以」再開始。
```

## 安裝

只有一個檔案：[`skills/restate-first/SKILL.md`](skills/restate-first/SKILL.md)。裝之前可以先打開看完。

先下載：

```bash
git clone https://github.com/ncusspm25/restate-first.git
cd restate-first
```

再把 `skills/restate-first` 整個資料夾，複製到你的工具讀取 skill 的位置。

Claude Code（macOS、Linux、Git Bash）：

```bash
mkdir -p ~/.claude/skills
cp -r skills/restate-first ~/.claude/skills/
```

Claude Code（Windows PowerShell）：

```powershell
New-Item -ItemType Directory -Force "$HOME\.claude\skills" | Out-Null
Copy-Item -Recurse skills\restate-first "$HOME\.claude\skills\"
```

## 怎麼用

輸入 `/restate-first`，後面把想到的全部丟進去，不用整理。也可以直接說「先複述」。

AI 會先交一張理解卡，然後停下來等你。下面是示意，不是實際紀錄：

> **你要的是：** 把報名表的電話改成選填，因為有人卡在這一格（我猜的）。
> **我會動：** `signup.html` 的電話欄位和它的檢查規則。
> **我不會動：** 其他欄位、版面、已經收到的資料。
> **我替你決定的：** 有填電話時，還是會檢查格式。
> **做完的樣子：** 電話留空可以送出；填錯格式會提醒。
>
> 對的話回「可以」，不對就直接說哪裡錯。

## 什麼時候用

- **適合：** 大事、會動到很多地方的事、發出去就收不回來的事。
- **不用：** 小事直接叫它做就好。

它只能幫你早點發現誤會，不能保證做出來一定對。重要的事，做完還是要自己看一次。

## 概念來源

概念學自 Lauren Tan 的 [`in-your-own-words`](https://github.com/cursor/plugins/tree/main/pstack/skills/in-your-own-words)，收在 [pstack](https://github.com/cursor/plugins/tree/main/pstack)（MIT 授權）。

這裡的中文內容是自己重新寫的，不是原文翻譯，也不是她的官方版本。

## English

**Make the AI prove it understood you before it touches anything.**

Type `/restate-first` and dump your messy request. The agent replies with a short card: what you want, what it will change, what it will not change, what it decided for you, and what done looks like. Then it stops until you confirm.

To install, copy `skills/restate-first` into your agent's skills folder (for Claude Code, `~/.claude/skills/`). The skill is written in Traditional Chinese and tells the agent to answer in your language.

The idea comes from Lauren Tan's [`in-your-own-words`](https://github.com/cursor/plugins/tree/main/pstack/skills/in-your-own-words) in pstack. The text here was written from scratch and is not affiliated with that project.

## License

[MIT](LICENSE)
