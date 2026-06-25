---
title: CLI reference
description: Every vigie command — daemon control, the dashboard, and sessions.
group: Reference
order: 6
---

## Daemon

Start the daemon in the background:

```bash
vigie daemon start
```

Start the daemon in the foreground (logs to stdout, useful for debugging):

```bash
vigie daemon start --fg
```

Stop the daemon:

```bash
vigie daemon stop
```

Check daemon status:

```bash
vigie daemon status
```

## Dashboard

Open the dashboard in your default browser (localhost:19191):

```bash
vigie open
```

## Agents & sessions

Run Claude Code interactively:

```bash
vigie claude
```

Run Claude Code with a one-shot prompt:

```bash
vigie claude -p "Your prompt here"
```

List all sessions (active and historical):

```bash
vigie session list
```

Attach to an active session (watch output in the terminal):

```bash
vigie session attach --id <session-id>
```

Resume a paused or ended session:

```bash
vigie session resume --id <session-id>
```

## Where to next

- [Configuration](/docs/configuration/) — local port, BYOA agents
- [How it works](/docs/how-it-works/) — the daemon architecture
