---
title: "A team of Claude Code agents, and how other models helped me harden it"
date: 2026-12-04
summary: "How I split Claude Code into a small team of role-based agents with guardrails, what broke when I used it, and how a cross-review by two other AI models found the holes I had missed."
tags: ["ai", "claude-code", "agents"]
---

Most of my coding at work now happens with Claude Code, an AI assistant that runs in the terminal and can read, edit and test code. For a while I ran several sessions side by side by hand: one for the backend, one for the frontend, one to review the result. It worked, but I was the glue. I copied context between sessions, remembered who was allowed to touch what, and checked every claim myself.

So I turned that habit into a team. This post is about how the team is built, what went wrong when I used it, and how I used two other AI models to find the holes I could not see myself. The result is public, rewritten so it works for any full-stack project: [claude-code-team-agents](https://github.com/dimitrageorgakaki/claude-code-team-agents).

## The team

Claude Code lets you define subagents: separate assistants with their own instructions, tools and model, which the main session can hand work to. I wrote seven of them, each with one job.

- An **architect** reads a plan before any code exists and checks it against the project's rules.
- Three **writers** (backend, frontend, devops) each own their own folders and may edit nothing else.
- A **QA** agent writes and runs tests and reports the real output.
- A **reviewer** and a **security reviewer** read the finished change with fresh eyes and edit nothing.

The main session becomes the orchestrator. It plans the work with me, sends each piece to the right agent in the right order (whoever owns an API goes before whoever uses it), commits the result, and routes every finding back to the agent that owns the code. A single script switches the team on and off, because many tasks are small enough for one session, and then the team is only overhead.

## Guardrails, not good intentions

Telling an agent "never push" in its instructions is a request, not a rule. So every agent carries hooks: small scripts that Claude Code runs before or after each tool call.

- A **command guard** checks every shell command before it runs. The reviewers may only read. The writers may build and test, but may not commit, push, deploy or write to the cloud. Only the orchestrator commits.
- A **format check** runs after each edit, on that one file only, so a formatting slip reaches the agent at once instead of failing in CI an hour later.
- A **usage log** records how many tokens each agent used, so I can see what the team actually costs.

The guard is a pattern match, not a sandbox. It stops accidents, not a determined adversary, and I say so in the files themselves.

## Point at the rules, don't copy them

The first versions of the agents repeated the project's rules in their own instructions. That felt thorough, and it was a mistake. The project's guides kept changing, the copies did not, and the agents started enforcing rules that no longer existed.

Now the agents only point at the guides: "open the root guide and the guide of every module you touch, and judge against those". Every review has to start with a line naming the guides the agent actually opened, because early reviewers skipped them and judged from general taste instead. A small check script confirms that every section the agents point at still exists, so renaming a heading cannot silently orphan a rule.

## What broke

**The guards that never ran.** One day the agents simply did not appear in a new session. All eight agent files had one line indented by four spaces instead of two. Claude Code skips an agent file it cannot read, and it does so without a warning. Worse, the hook scripts had lost their permission to run, so even the agents that loaded were unguarded. The usage log made this visible later: its very first entry comes after the fix, which means the hooks had never fired before. The lesson is simple and a little uncomfortable: a guardrail that fails silently is not a guardrail. Check that it actually fires.

**Workers that stopped.** Sometimes a writer found that the plan it had been given was wrong, and stopped to report it instead of forcing the code through. That is exactly what I want. The architect caught real problems too, before any code existed, such as a plan that gave the wrong role access to a feature.

**Doing more than was asked.** My most common mistake was not a bug. It was building more than the task needed: an extra table, a safety check nobody had asked for, an endpoint for a future that might never come. So I wrote a design-check skill: seven questions a plan has to answer before coding starts. Was each item actually asked for? What existing thing could be extended instead? Who decided each business rule? What failure does each extra guarantee prevent?

## Cross-review: other models check the team

I can't review my own blind spots, and neither can Claude reviewing its own work. So I adapted a cross-review command from [SFLOW.BE](https://sflow.be/insights/posts/multi-model-cross-review). Two models from other companies review a piece of work, one after the other. The second is told to find what the first one missed. Claude then checks every claim against the real code before accepting it. The structure and the prompts are theirs. My changes:

- **OpenRouter instead of local tools.** The reviewers are reached through one API. Since they cannot open files, the command pastes in the code each review depends on.
- **Free models only, enforced in code.** My first version only asked Claude not to use paid models. Now a price check refuses them, unless I explicitly allow paid ones.
- **Always two different models.** I asked: can we guarantee that the two reviewers are different models? Each reviewer now gets its own pool of models, from different companies, and an answer from a model outside its pool is rejected.

## Three reviews, at zero cost

I ran the cross-review three times on the team itself: on the architect, on six of the agents, and on the orchestrator's playbook. All six reviews used free models.

They found real problems:

- the architect was never actually given the plan it was supposed to check;
- the QA agent would have built the end-to-end tests the wrong way, and reported the resulting failures as product bugs;
- the writers had no command guard at all, and the guard itself missed several ways to write files;
- the agents repeated rules that had already gone stale.

The best catch came in the third review. In the previous round I had stopped the writers from committing, which was the right call. But the reviewer read the committed changes, and nobody committed anymore before the review. So the reviewer was reviewing an empty change and reporting it clean. My fix for one problem had quietly created a false pass, and the second model found it.

Not every finding was real. In the third review, the first model's three most serious findings were all wrong, and in the second review I rejected several more after testing them. A claim that a file pattern missed nested folders, for example, was simply untrue. This is the part I would underline: **the models are a source of hypotheses, not a verdict.** The value comes from the step where every claim is checked against the code. Without it, I would have "fixed" things that were not broken.

## The numbers

Over a month of use, the usage log recorded 68 agent runs: 1,870 API calls, 1.45 million output tokens and 224.5 million cached input tokens. Caching dominates. The agents re-read the same guides again and again, and caching is what makes that affordable. Each cross-review reviewer read about 16,000–23,000 tokens and wrote 17,000–31,000.

## What I took away

- **Roles need limits that are enforced, not just written down.** Instructions are requests; hooks are rules.
- **Point at the source of truth.** Every copied rule is a future contradiction.
- **Silent failure is the worst failure.** Test that your guardrails actually fire.
- **Use other models as reviewers, and verify everything they say.** Agreement between models is a signal; a confident claim from one is a hypothesis.
- **A fix can create the next bug.** Re-review after changes, not only before.

## Try it

The [repository](https://github.com/dimitrageorgakaki/claude-code-team-agents) holds the agents, the hooks, the playbook, the design check and the cross-review command. Everything specific to a project lives in one file you fill in: who owns which folders, which tests to run, which rules reviewers check against.

I am interested in how AI systems fail and how to make them safer, and this project taught me more about that than I expected. Most of the work was not making the agents smarter. It was making sure they stayed inside their lanes, and finding out when they did not.
