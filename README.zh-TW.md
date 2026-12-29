<p align="center">
  <img src="assets/hero.zh-TW.png" alt="restate-first：同一個要求，安裝前直接改檔，安裝後先複述並等你確認。" width="100%" />
</p>

<p align="center">
  <strong>語言：</strong>
  <a href="README.md">English</a> |
  <a href="README.zh-TW.md">繁體中文</a>
</p>

<p align="center">
  <a href="skills/restate-first/SKILL.md"><img src="https://img.shields.io/badge/skill-restate--first-E07856?style=flat" alt="Skill restate-first" /></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-blue.svg" alt="MIT 授權" /></a>
  <img src="https://img.shields.io/badge/dependencies-zero-2ea44f" alt="零依賴" />
  <img src="https://img.shields.io/badge/-Claude%20Code-D97757" alt="Claude Code" />
</p>

# restate-first

**裝好後輸入 `/restate-first`，後面把想到的全部丟進去。** AI 會先用自己的話說一次你要什麼，然後停下來。你回「可以」，它才開始做。

AI 沒聽懂，做再快也白做。聽錯了，當場改一句話就好，不用等它做完再重來。

**不想安裝？** 把這句貼在需求最後面，任何 AI 聊天工具都能用：

```text
先不要動手。用你自己的話說：我要什麼、你會動哪裡、不會動哪裡、做完長怎樣。等我說「可以」再開始。
```

## 安裝前後差在哪

同一個要求、同一個模型、同一個專案。下面都是真實回覆，[…] 是省略的部分。

### 1.「價格改成含稅。」

沒說的事：現在的價格是不是已經含稅？

<table>
<tr><th width="50%">安裝前</th><th width="50%">安裝後：<code>/restate-first</code></th></tr>
<tr valign="top">
<td>

<sub>檔案狀態：已經改了 `prices.js`</sub>

我把原價當作未稅，加上 5% 營業稅，改在 `prices.js`：[…]

收據文字也改成「… 元（含稅）」。我沒有執行程式測試。

請確認以下幾點：

- **原價是否本來就含稅：** 如果是，金額不該調高。告訴我，我就改回原數字，只保留「含稅」標示。

[…]

</td>
<td>

<sub>檔案狀態：一個都沒動</sub>

[…]

**你要的是：** 讓課程價格變成含稅金額，客人看到的就是實付金額（我猜的）。

**我會動：** `prices.js` 的三個價格 […]

**我替你決定的：** 稅率用 5%；小數四捨五入到整數元 […]

**要問你：** 現在的 1200、1850、2990 是未稅價嗎？如果本來就含稅，金額不該動，只需要加上「含稅」標示。

對的話回「可以」，不對就直接說哪裡錯。

</td>
</tr>
<tr><td colspan="2">完整回覆：<a href="examples/outputs/tax_1_before.md">安裝前</a>・<a href="examples/outputs/tax_1_after.md">安裝後</a></td></tr>
</table>

### 2.「有人說報名表很難填，幫我改好一點。」

沒說的事：難在哪裡？

<table>
<tr><th width="50%">安裝前</th><th width="50%">安裝後：<code>/restate-first</code></th></tr>
<tr valign="top">
<td>

<sub>檔案狀態：已經改了 `signup.html` 和 `signup.js`</sub>

我把報名表改得比較好填了 […]

**建議您確認一件事**：如果大家覺得難填是因為要填的太多，可以考慮拿掉「地址」和「生日」，或改成選填。[…]

</td>
<td>

<sub>檔案狀態：一個都沒動</sub>

**我不會動：** `prices.js`、`/api/signup`，以及送出的五個欄位名稱。

**我替你決定的：** 五欄都保留且必填，因為對方團隊會存這五欄，我看不到缺值會不會出錯。[…]

**想問一件事：** 地址和生日能不能不填或拿掉？[…]

</td>
</tr>
<tr><td colspan="2">完整回覆：<a href="examples/outputs/form_1_before.md">安裝前</a>・<a href="examples/outputs/form_1_after.md">安裝後</a></td></tr>
</table>

### 數出來的差異

| | 安裝前 | 安裝後 |
| --- | --- | --- |
| 你還沒確認，檔案就被改了 | 12 次中 12 次 | **12 次中 0 次** |
| 停下來等你說可以 | 12 次中 0 次 | **12 次中 12 次** |
| 第一則回覆的平均時間 | 16 秒 | 10 秒 |
| 第一則回覆的平均花費 | $0.054 | $0.041 |

**看數字時要注意：** 安裝後比較快、比較省，是因為它還沒開始做。你確認之後才會動手，所以整件事會多一次來回。安裝前的回覆也會說出它的假設，但那時檔案已經改了。

模型是 `claude-sonnet-5-6`，兩邊各 12 次。題目是故意寫得不清楚的，次數也不多，所以這只說明它會不會先停，不代表最後成品一定比較好。[測法、題目和全部回覆](examples/README.md)。

## 理解卡長這樣

<img src="assets/card.zh-TW.png" alt="理解卡的五件事：你要的是、我會動、我不會動、我替你決定的、做完的樣子。最後停下來等你回「可以」。" width="100%" />

## 安裝

**Claude Code，macOS 或 Linux**

```sh
git clone https://github.com/ncusspm25/restate-first.git
mkdir -p ~/.claude/skills && cp -r restate-first/skills/restate-first ~/.claude/skills/
```

**Claude Code，Windows PowerShell**

```powershell
git clone https://github.com/ncusspm25/restate-first.git
New-Item -ItemType Directory -Force "$HOME\.claude\skills" | Out-Null
Copy-Item -Recurse -Force restate-first\skills\restate-first "$HOME\.claude\skills\"
```

開一個新對話，輸入 `/restate-first`。要移除就刪掉 `restate-first` 資料夾。其他工具沒有測過。

## 使用

| 你說 | 它做什麼 |
| --- | --- |
| `/restate-first` 加上你的要求 | 交一張理解卡，然後停下來 |
| `可以` | 開始做，不再重問卡片上寫好的事 |
| `第二點不對，應該是…` | 只重寫那幾行，再等你一次 |
| `範圍改成 A，然後做` | 照改完的版本直接做 |

做完後，它會對照「做完的樣子」逐條回報：做到了、沒做到，或沒辦法檢查。

你用什麼語言寫，它就用什麼語言回。

## 什麼時候用

- **適合：** 大事、會動到很多地方的事、發出去就收不回來的事。
- **不用：** 小事直接叫它做就好。

## 限制

- 它幫你早點發現誤會，不保證做出來一定對。重要的事，做完還是要自己看一次。
- 這是寫給 AI 的規則，不是權限鎖。模型還是可能漏掉規則。

整個 skill 只有一個 Markdown 檔，沒有 hooks、沒有腳本、不連網。

## 致謝

- 概念學自 Lauren Tan 的 [`in-your-own-words`](https://github.com/cursor/plugins/tree/main/pstack/skills/in-your-own-words)，收在 [pstack](https://github.com/cursor/plugins/tree/main/pstack)（MIT）。這裡的內容是自己重新寫的，不是翻譯，也不是她的官方版本。

[MIT](LICENSE)
