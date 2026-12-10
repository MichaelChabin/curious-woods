---
status: Agreed with Michael, 16 Nov 2026, in the "how much can you do" chat. His answers: the morning page is the one place; five events a day, spread over time with plenty of recent ones, shipwrecks among them; the three-day default is acceptable. Set up the same day: two new scheduled tasks and a wider morning page. Amended 25 Nov 2026, on Michael's word: the daily events run is leaner and has one checker per event, and an early-morning retry picks up what the checkers could not confirm.
supersedes: Routine-01.md, which is the same page without the retry.
role: How Curious Woods runs week to week, on one page. What is automatic, what Michael does, and where to look. Every chat and scheduled task that touches the routine reads this first.
---

# The routine

## The one place to look

**The Woods This Week**, the morning page (https://claude.ai/artifact/TXuUmLtAktDeRmsMvrsBAp), rewritten every weekday at 7:44. Michael reads that page and nothing else. The board, the ledgers, the desk, the inbox and the batch files are Claude's working files and feed the page.

The page carries:

- **Your move.** At most five things only Michael can do, each with Claude's recommendation.
- **Threads.** Every strand of work on one line: its state, when it was last touched, the next step, who holds it, and how close it is to finished.
- **Events.** How many were drafted this week, how many are read and ready, and whether a paste to Claude Code is due.
- **In motion**, the Monday **Voice check**, and **Good ideas without a home**, as before.

## The three-day default

Nothing waits on Michael. Every question put to him carries a recommendation and the date it was asked. If it is unanswered after three days, Claude takes the recommendation, says so on the page under *Decided by default*, and goes on. He can overrule any of them afterwards.

Two things never go by default: anything that deletes or removes work, and anything said in Michael's name to someone outside.

## Logging an idea

In any chat, Michael says **log:** and a sentence, in whatever detail he has. The chat files it the same day in `claude/Ideas-Ledger.md` (the cw-ideas skill), with a state, and it shows on the page the next morning under Threads or Good ideas without a home. On the iPad it goes to the holding pen and is merged later. His memory is not part of the system.

## Events: five a day

- **Sunday to Thursday evenings, 9:23.** The task *CW daily events* picks five events, researches them, writes them, has them checked by readers who did not write them, one checker per event, and saves `claude/Events-Daily-YYYY-MM-DD.md`. It adds a line per event to `claude/Events-Daily-Ledger.md`. It touches nothing else.
- **Monday to Friday mornings, 2:46.** The task *CW events retry* reads the night's file and tries again only the claims the checkers could not confirm. Web searches are rationed, and on 24 November the checkers ran out of them before they finished; by early morning the allowance has had time to recover. If the retry confirms or changes anything, it saves a corrected copy as a new file (`-02`), never touching the evening one, and adds a note to the ledger saying the copy replaces it. If there is nothing to retry, it writes nothing. It never adds or restores prose: it is a check, not a rewrite.
- **The spread.** Each day: two from the last 150 years (*Electricity*), one from 1450 to 1880 (*Printing*, *Machines*), one from 1200 BCE to 1450 (*Iron*, *Paper*), one from before 1200 BCE (*Farms*, *Cities*, *Writing*). So the recent past fills fastest, as its span on the mosaic deserves. One of the five is a shipwreck whenever a good one fits its slot, for the stories on lowering the sea.
- **Thursday morning, 10:12.** The task *CW weekly editor pass* reads the week's events as the editor passes of 15 November did, fixes what it can, and writes the next `claude/Editor-Pass-NN.md`, with one prompt for Claude Code at its foot.
- **Michael's one step.** Paste that prompt into Claude Code and say "commit and push" when it reports. That loads the week's events into the Time Machine. The push needs the Mac's keychain, which is why this step is his.

Deep-time events are not in the daily five yet. Their numbers need the slower four-round treatment of Prompt-Pool.md.

## Which model for what

- **Opus** for production that follows written rules: the morning page, the daily events, Claude Code builds, loading stores, routine revisions.
- **Fable** where judgement decides the result: the weekly editor pass, design conversations, a new kind of story, a hard fault nobody can find, anything where a miss would reach a child or cost a week.

The editor passes of 15 November are the evidence for the split. Events written to the rules after 1 October had no real faults; the faults were all in work done before the rules existed, and it took a reader asking a question the rules did not ask to find them.

Tokens renew on Thursday morning. The weekly editor pass runs just after, when the week's supply is fresh. If the supply runs out before Wednesday evening, the daily events are the first thing to cut back: five a day becomes three, or weekdays only.

Web searches have a shorter limit of their own, which seems to recover within hours (25 Nov). The daily run spends fewer of them now (research only what the event will use; checkers open the researchers' sources before searching), and the retry spends what is left over, at an hour when nothing else is running.

## What Michael does in a week

1. Reads the morning page, when he likes.
2. Says **log:** when an idea comes.
3. Once a week, pastes one prompt into Claude Code and says "commit and push".
4. Overrules a default if he disagrees with it.

## Still by hand, for now

- The backlog: editor passes 5 onward (the deep-time files), and the rhythm rewrite of batches 1 to 3.
- Pictures for new events (Claude Code, by Prompt-Pool's pictures insert).
- The first census of threads, which the morning page builds on its next run and Michael corrects.
