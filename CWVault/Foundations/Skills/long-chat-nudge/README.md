# long-chat-nudge

Counts the turns of a chat. At the twentieth (or the number you set), a toast says so, and a band above the prompt stays: "This chat is N turns long. Start a new one; what matters is in the files." A button puts it off for ten turns. It cannot start a new chat for you.

## Install

From a terminal session of Claude Code, with this folder's path:

```
/plugin install long-chat-nudge --marketplace /Users/michaelchabin/_CW/CWVault/Foundations/Skills/long-chat-nudge
```

Answer `y` to add the marketplace, choose the user scope, and set the number of turns (20 by default). It then loads in every later session on this computer.

## Check

```
claude plugin validate .
claude plugin test .
```
