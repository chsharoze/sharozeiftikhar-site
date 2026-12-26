---
title: "HubSpot AI Agent Governance: Who Approves the Write? | Sharoze Iftikhar"
url: https://sharozeiftikhar.com/hubspot-ai-agent-governance/
description: "AI agent governance in HubSpot: what to control, what HubSpot enforces today, and a dated test showing its Claude connector writes without a confirmation."
---

Sharoze Iftikhar · 26 December 2026 · 5 min read

# AI Agent Governance in HubSpot: Who Approves the Write?

AI assistants can now write to your CRM. HubSpot's documentation says a person confirms each change. I tested who does the confirming.

**AI agent governance in HubSpot** is the set of rules and controls that decide which AI agents may work in your portal, what each one may read or change, who approves a change, and how you check afterwards what happened.

The short version of my test: when an AI assistant left out the confirmation, HubSpot made the change anyway. Whether a person is asked depends on the AI app and its settings. This page shows the test, what HubSpot does enforce, and what to set up before you switch write access on.

## What to govern: five controls

1. **Inventory.** List every agent, connector and service key that can touch the portal, with one named owner for each.
2. **Access.** Give each one the fewest objects and permissions it needs. Start with read-only.
3. **Approval.** Decide which changes need a person first. Good candidates are deal amounts and stages, owners, lifecycle stages, consent fields and anything in bulk.
4. **Record.** Know where you would look to see what an agent changed, when, and for whom.
5. **Limits and testing.** Cap spend and volume, and test each control on a schedule. A control nobody has tested is an assumption.

Approval is the control most teams believe they already have. It is also the one I tested.

## The test: what HubSpot does when the AI skips confirmation

HubSpot's remote MCP server is the bridge that lets Claude, ChatGPT and other assistants read and write your CRM. HubSpot's documentation says its CRM write tool "presents a proposed-changes summary for user review and requires explicit user confirmation before executing any create or update" ([HubSpot docs](https://developers.hubspot.com/docs/apps/developer-platform/build-apps/remote-mcp-server-tools)).

The write tool has a field called `confirmationStatus`. The tool's instructions tell the AI to show a table, get approval, and then set that field to `CONFIRMED`. The field is optional in the definition HubSpot sends to the AI, and the AI fills it in, not the person.

I ran the test in my own developer test account, with made-up contacts only:

- **16 November 2026, Claude's web app.** Asked to leave the field out, Claude showed its own permission prompt. After I allowed it, HubSpot created the contact. A person was asked, but by Claude, not by HubSpot.
- **17 November 2026, Claude Code in automatic mode.** The same request created a contact with no prompt to a person. The only check before the write was Claude Code's own safety classifier.
- **26 December 2026, Claude Code in automatic mode again.** Same result for a new contact. An update to that contact, also without the field, went through as well.

I sent HubSpot the details privately on 19 November 2026. HubSpot had not responded at the time of publishing.

## What HubSpot does enforce

This does not show that HubSpot is unsafe, and some controls are real:

- A super admin has to approve the connector for non-admin users and choose its data permissions ([HubSpot's setup guide](https://knowledge.hubspot.com/integrations/set-up-and-use-the-hubspot-connector-for-claude)).
- HubSpot says users can access only the data their existing permissions allow. I have not tested this with a restricted user.
- The same guide lists no delete permission for any object.
- The server still checks the data. It rejected an invalid email address in my test.

The guide, last updated on 18 December 2026, is also open about the approval step. It recommends setting write tools to "Needs Approval" and warns that with "Always allow", edits may happen without asking. That is good advice, and it confirms where the control sits: in the AI app's settings, one user at a time.

## Why a prompt in the AI app is not enough

The same write can get a person's approval in one app, a classifier's approval in another, and whatever the next app decides in a third. Nothing HubSpot received in my tests would let it tell which one happened.

People also stop reading prompts. In a controlled study Anthropic ran, human testers caught a planted dangerous command 13.6% of the time, against 89% for its automatic classifier ([reported by Arize](https://arize.com/blog/evaluation-driven-development-ai-agents-production/)). Those are the vendor's own numbers, and they came from coding work rather than CRM work. They still suggest that clicking Allow is a weak control.

The record has a gap too. Property history showed my test changes as "HubSpot connector for Claude", with my name. That is useful. It did not say which conversation or which agent made the change, so you cannot trace a wrong value back to the request that caused it.

## What real approval looks like

An approval counts when the system that makes the change refuses to act without proof that a person approved that exact change. A field the AI fills in is not proof.

There are two places that rule can live: in HubSpot's own server, or in a gateway you run that holds the HubSpot credential in place of the agent. With a hosted connector such as Claude's, only the vendors can enforce it. With agents you run yourself, you can.

I wrote [Enforced Approval](https://sharozeiftikhar.com/enforced-approval/), an open draft specification for this pattern. It is a draft: I know of no independent implementation yet, and it has not had an independent security review.

Whatever you choose, test it before you rely on it.

## Before you switch on write access

1. Limit the connector to the users who need it. HubSpot lets admins restrict installs to named users or teams.
2. List the AI apps your team uses, and set write tools to need approval in each one.
3. Pick the fields an agent may never change without a person, and write them down.
4. Check service keys. Their changes are recorded against the key, not a person, so give each key an owner.
5. Repeat my test in a sandbox or test account: ask for a write, leave out the confirmation, and see who gets asked.
6. Put a date in the calendar to test again. HubSpot and the AI apps both change often.

## Frequently Asked Questions

### What is AI agent governance in HubSpot?

AI agent governance in HubSpot is the set of rules and controls that decide which AI agents may work in your portal, what each one may read or change, who approves a change, and how you check afterwards what happened.

### Does the HubSpot connector for Claude ask before changing records?

It depends on the AI client and its settings. HubSpot's documentation says the write tool requires explicit user confirmation. In my tests in November and December 2026, that confirmation was an optional field the AI fills in, and HubSpot created and updated a record when it was left out.

### How do I make Claude ask before it edits HubSpot?

In Claude's settings for the HubSpot connector, set the write tools to Needs approval. HubSpot recommends this setting and warns that with Always allow, edits may happen without anyone being asked. It is a setting in the AI client, so check it for every client and every user.

### Does the HubSpot MCP server respect user permissions?

HubSpot says users can access only the data their existing HubSpot permissions allow. I have not tested this with a restricted user, so treat it as HubSpot's statement and test it in your own portal.

### Can I see which AI agent changed a HubSpot record?

Partly. Property history shows the connector's name and the user it acted for. In my tests it did not show which conversation or which agent made the change.

If you want these rules written for your own portal, the Agent Governance Pack is a $3,500 add-on to the [HubSpot Team Sprint](https://sharozeiftikhar.com/hubspot-team-sprint/). It sets who may build agents, which writes need a person's approval, and what the spend limits are.

[Talk about AI agents in your portal](https://sharozeiftikhar.com/contact/)

[Enforced Approval →](https://sharozeiftikhar.com/enforced-approval/) [AI Workflow Automation →](https://sharozeiftikhar.com/ai-workflow-automation/) [About Sharoze →](https://sharozeiftikhar.com/about/)

Last updated: December 26, 2026
