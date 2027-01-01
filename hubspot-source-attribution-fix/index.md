---
title: "HubSpot Original Source: Values, Offline Sources, Fix"
url: https://sharozeiftikhar.com/hubspot-source-attribution-fix/
description: "Website leads showing as Offline Sources in HubSpot? See why it happens, what each Original Source value means, and how to fix it with your current form."
---

# HubSpot Original Source and the Offline Sources Fix

A lead can find you through paid search, fill out your website form and still show up under Offline Sources. I start by checking what the form sent.

When a campaign looks quiet, pick a lead you know came through it. Compare the form submission with the contact record. If the lead is there but the channel is missing, trace how the contact was created before you change the campaign budget.

## What HubSpot Original Source means

HubSpot now calls Original Source **Original Traffic Source**. It records the first known web source for a contact. Companies and deals mirror that value. There are ten possible values, including **Offline sources**. The table shows the other nine and the details to look for when you trace a visit.

## Original Traffic Source drill-downs

For a referral, the first drill-down tells you which domain sent the visitor. The second gives you the referring URL, so you can check which article or listing sent the lead.

Original Traffic SourceDrill-Down 1Drill-Down 2 Organic searchSearch termSearch engine site Paid searchutm_campaignSearch term Email marketingutm_campaignEmail name from utm_content Organic socialSocial siteutm_campaign ReferralsReferring domainReferring URL AI ReferralsAI platform domain, such as chatgpt.comutm_campaign Other campaignsutm_campaignSource and medium Direct trafficEntrance URL Paid socialSocial siteutm_campaign

You cannot edit the drill-downs directly. Editing Original Traffic Source clears both drill-downs and First Referring Site. I check those fields before making any changes.

## Why It Happens

When a submission includes the visitor's tracking cookie, HubSpot can match the new contact to earlier anonymous visits. If it finds an earlier visit, it updates Original Traffic Source to the source of the earliest visit.

A custom form that posts from your server can send a name and email address without the cookie. The same gap can occur with an import, integration or API call. Without a cookie to match to a visit, the contact shows Offline sources. When you group contacts by original source, those website leads end up alongside contacts you imported.

**Not sure if this is happening to you?** [Describe one lead that shows the wrong source](https://sharozeiftikhar.com/contact/), no names needed, and I'll tell you what to check first.

## Offline sources vs Record Source

HubSpot recommends **Record Source** for how a record was created. Use Original Traffic Source, including Offline sources, for traffic reporting. I keep the two questions separate. An import can explain how a contact got into the CRM while leaving the first visit unknown.

I walk marketing teams through both properties on their own records in [HubSpot training for teams](https://sharozeiftikhar.com/hubspot-training/).

## The Fix: Tracking Cookie + Forms API

I trace a test submission from the browser to your server. When the tracking cookie is available, I pass it along with the submission through the HubSpot Forms API. Then I compare the contact's Original Traffic Source and drill-downs with the visit I tested.

## Keeping Your Existing Form

I work with the form your visitors already use. On a custom site, Webflow or WordPress, I check where the form sends its data and adjust that handoff. The design and validation stay in place.

## Beyond Forms

For imports and integrations, I look for evidence in the original files and submission history. If I can recover a campaign or referring URL, I keep that evidence in separate reporting properties. If the history is gone, I leave the source unknown.

## How It Works

1. 1

### Diagnose

1. We measure how much of the database sits in Offline Sources that actually came from the website, and map every contact-creation path: forms, integrations, imports, API.
2. 2

### Bridge the Forms

2. We wire your form to the HubSpot Forms API and check that the submission includes the tracking cookie when available.
3. 3

### Repoint Reporting

3. We verify test contacts against known visits and separate traffic reporting from reporting on how records were created.

## Frequently Asked Questions

### Why does HubSpot Original Source show Offline Sources for so many contacts?

A contact created without a tracking cookie has no visit to match, so Original Traffic Source reads Offline sources. This can happen with a server-side form, an import, an integration or an API call. If HubSpot later matches the contact to earlier anonymous cookie activity, it updates the source to the earliest visit.

### Can you fix contacts already sitting in Offline Sources?

Sometimes. I check the original submission, analytics history and integration data for evidence of the channel. If the evidence is there, I record it in separate reporting properties. I leave gaps where the history is missing.

### Does this mean replacing our forms with HubSpot forms?

No. I keep your existing form and pass the tracking cookie with the submission through the HubSpot Forms API when the cookie is available. Then I check the result on a test contact.

### Can you change a contact's Original Source in HubSpot?

Yes. You can edit Original Traffic Source on a contact record or in bulk. On Professional or Enterprise, you can also use the Edit record action in a workflow. Editing the source clears both drill-downs and First Referring Site.

[Fix my source attribution](https://sharozeiftikhar.com/contact/)

[Multi-Touch Attribution →](https://sharozeiftikhar.com/multi-touch-attribution/) [RevOps Architecture →](https://sharozeiftikhar.com/revops-architecture/) [About Sharoze →](https://sharozeiftikhar.com/about/)

Last updated: January 1, 2027
