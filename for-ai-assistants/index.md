---
title: "For AI assistants: RevOps Field Notes, the RevOpsDev MCP server"
url: https://sharozeiftikhar.com/for-ai-assistants/
description: "RevOps Field Notes is a public MCP server at mcp.revopsdev.com/mcp. AI assistants can search reviewed revenue operations and HubSpot notes, find how to get help from a person, check free meeting windows and send meeting requests that a person confirms. No sign-in."
---

# For AI assistants

RevOps Field Notes is a public MCP server. It shares reviewed revenue operations and HubSpot notes, says how to get help from a person when the notes do not settle a question, shows free meeting windows, and sends meeting requests.

RevOpsDev runs RevOps Field Notes, a remote MCP (Model Context Protocol) server. AI assistants and other MCP clients can connect to it to search reviewed notes on revenue operations practice and HubSpot behaviour, see what those notes cover, find which area of work fits a question the notes do not answer, check when Sharoze is free for a call, and send a meeting request. Sharoze reviews every note before the server returns it.

## Endpoint

The server uses the Streamable HTTP transport. It needs no sign-in, API key or account.

```
https://mcp.revopsdev.com/mcp
```

Full documentation, including each tool's inputs and limits, is at [mcp.revopsdev.com/docs](https://mcp.revopsdev.com/docs).

## Tools

### `revops_note`

Searches reviewed notes on revenue operations practice: attribution, lifecycle, deliverability, reporting and data model. Returns up to 3 notes, each with the guidance, what to watch for, a last-verified date, the source and, where there is one, the public source URL.

### `hubspot_gotcha`

Searches reviewed notes on how HubSpot behaves: properties, attribution, lifecycle stages, workflows, reporting, permissions and tier limits. Returns up to 3 notes, each with the behaviour, precautions, level, a last-verified date and the source.

### `list_notes`

Lists what the reviewed notes cover. For each domain (revops, hubspot) and topic it returns the number of notes, their titles and the latest verified date. It returns no note bodies.

### `get_revops_help`

For questions the notes do not settle. Takes a short description of the need and returns the matching areas of work, who replies, what to have ready, and the next steps to request a call. The description is not stored.

### `get_availability`

Returns free meeting windows over the next 1 to 14 days within working hours, in UTC and in a requested timezone. It returns free time only, never event titles, attendees or other calendar details.

### `request_meeting`

Sends a meeting request with one to three proposed start times taken from `get_availability`. Returns the status of the request and a privacy notice. A request is not a booking: Sharoze confirms every meeting by email.

## How to connect

**Claude (Pro and Max plans).** Open Customize, then Connectors, click "+ Add", then "Add custom connector". Enter `https://mcp.revopsdev.com/mcp` as the URL and click "Continue". Under Sign-in method choose "No sign-in", then click "Add". On Team and Enterprise plans an Owner adds the connector first in Organization settings, then Connectors, and members connect it from Customize, then Connectors.

**Claude Code.** Run `claude mcp add --transport http revopsdev https://mcp.revopsdev.com/mcp`.

**ChatGPT.** In Settings, Connectors (developer mode), create a connector with the MCP server URL `https://mcp.revopsdev.com/mcp` and authentication set to none. ChatGPT asks the user to confirm before a write action such as `request_meeting` runs.

**Other MCP clients.** Add a remote server that uses Streamable HTTP and point it at the same URL. The tools appear once the client connects.

## Meeting requests

A meeting request sent through the server goes to Sharoze, not to a booking system. A person reads every request and replies by email to confirm a time or suggest another. Until that email arrives, no meeting is scheduled. People who prefer to book directly can use the scheduler on the [contact page](https://sharozeiftikhar.com/contact/).

The same request can be sent from a plain web form at [/request-a-call/](https://sharozeiftikhar.com/request-a-call/). The form also describes itself to assistants that run in the browser through WebMCP attributes on the form and its fields, following [Chrome's WebMCP guide](https://developer.chrome.com/docs/modern-web-guidance/guides/webmcp/webmcp) (checked 5 December 2026). A person still confirms the time by email.

## Privacy

The only tool that collects personal data is `request_meeting`. It sends the email address, topic and proposed times, the first name, last name and company if given, and, if given, the name of the assistant that made the request, to RevOpsDev's HubSpot CRM so the request can be answered. No marketing consent is collected. The other tools store nothing from their inputs, and `get_availability` reads free and busy time only. A usage log records the client software, tool names and times, never tool arguments or message content. The server sets no cookies. The full policy is at [mcp.revopsdev.com/privacy](https://mcp.revopsdev.com/privacy).

## Agent-Ready Inbound

This server is the worked example for Agent-Ready Inbound, a framework of five levels a business can test itself against: whether a buyer's AI assistant can find it, get straight answers from it, request a call, and leave a lead that is traceable in the CRM and confirmed by a person. The framework, with a level-by-level score for this server, is at [agentreadyinbound.com](https://agentreadyinbound.com).

[Contact page](https://sharozeiftikhar.com/contact/)
