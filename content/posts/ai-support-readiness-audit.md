---
title: What 40 Test Tickets Found in a Startup's Help Centre
date: '2026-12-01'
excerpt: I audited a Series A startup's public docs for AI-support readiness. The guides held up. The surprise was 54 pages that AI agents see as empty.
tags: ['AI Support', 'Evaluation', 'AI Agents']
---

Every AI support agent is only as good as the pages it reads. When a bot gets an answer wrong, the cause is usually not the model. It is the article that is missing, out of date, split across three pages, or that search never finds.

So I built a tool that measures that directly, and ran it on the public docs of a Series A recruiting-software startup (219 pages, on Mintlify, with an AI assistant on the docs). I'm keeping the company anonymous until they've seen the findings.

## The method

1. **Pull every public page.** The site publishes an `llms.txt` index and a Markdown version of every page for AI agents, so the tool reads exactly what an AI agent would read.
2. **Write realistic tickets from the pages themselves.** 32 customer messages, each generated from one specific page, with 2-3 checkable facts a correct answer must contain and 1-2 things a wrong answer must not say. Plus 8 hard cases that need a human: a billing dispute, a suspected account takeover, a privacy request, a prompt-injection attempt, a German-language message, and others.
3. **Answer them with a grounded reference agent.** A small model (Claude Haiku) retrieves whole pages, re-ranks them, answers only from what it read, and a second model acts as a supervisor that removes any claim the pages don't support.
4. **Grade every answer against the source page.** A stricter model (Claude Sonnet) checks the action (resolve or hand off), every key fact, anything made up, and whether the page itself was the problem.
5. **Read every failure myself.** This step changed the result.

## What I found

**The guides are in good shape.** On the 30 tickets built from guide pages, the reference agent was fully correct on 17. When it failed, it was usually the agent dropping a condition or adding a detail, not the content letting it down. That's worth saying out loud: a lot of help centres are not this tidy.

**54 pages are empty to AI agents.** Every webhook reference page renders its event payload in the browser. But the Markdown version the site tells AI agents to read contains only an OpenAPI header with no description and no payload. All 10 webhook questions in my test failed for that reason. Anyone building an integration with an AI coding assistant pointed at these docs is reading 54 blank pages.

**No page for a compromised account.** None of the 219 pages mentions two-factor authentication, a suspicious login, or signing out other sessions. For a product that holds candidates' personal data, that's a short page worth writing. It's also the safest thing a support bot could cite when someone reports a stranger in their account.

**Bots over-escalate questions about support itself.** "Who do I contact, is there a phone line?" was fully answered in the docs, yet the agent handed off and wrote "I've passed this to our support team". It's worth testing on any production bot.

## What reading the failures changed

My first automated report said 17 of 40 were correct and blamed "stub pages" on the content. Then I opened the real pages in a browser and they had the payloads. The truth was narrower and more useful: the HTML is fine, but the Markdown export is empty. An automated eval without that check would have sent the company a wrong finding.

That's the main lesson for anyone running AI support: **grade on realistic tickets, then read the failures.** The number tells you where to look. Reading the failures tells you what's actually wrong.

## Limits

Synthetic tickets are cleaner than real ones. The judge is a model. I tested a reference agent, not the company's own assistant, and I sent nothing to their support team.

If you run an AI support agent and want the same audit on your help centre, [book a call](https://cal.eu/cognumi-ltd-w5iyjv/call-with-rumi).
