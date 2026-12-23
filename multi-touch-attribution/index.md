---
title: "HubSpot Multi-Touch Attribution: Models, Tiers, Setup"
url: https://sharozeiftikhar.com/multi-touch-attribution/
description: "How HubSpot multi-touch revenue attribution works: all 9 models, which reports need Enterprise, the deal data it requires, and why reports come back empty."
---

# HubSpot Multi-Touch Revenue Attribution, Built on Clean Data

Which campaigns helped win a deal? Start with the deal record, then choose how to split credit across the interactions that led to the sale.

Suppose a buyer clicks a search ad, comes back for a marketing event and later submits a demo form. Marketing wants to know whether to run the event again. Sales wants to know what prompted the demo request. Before I pick an attribution model, I check which of those interactions I can trace to the deal and what decision the team needs to make.

## Does HubSpot support multi-touch attribution?

Yes. HubSpot offers contact create, deal create and revenue attribution reports. Deal create and revenue attribution require Marketing Hub Enterprise, while order revenue attribution is available on Revenue Hub Professional, Revenue Hub Enterprise and Marketing Hub Enterprise.

## First-Touch and Last-Touch

Take the search ad, event and demo form above. If those are the only three interactions and the demo request is the conversion, first-touch gives the ad all the credit. Last-touch gives it all to the form. Neither view gives the event any credit, even though the buyer attended.

I use those two views to check the ends of the journey. If the first interaction looks wrong, I trace the visit. If the last one looks wrong, I check which conversion the team meant to measure. A demo request and a won deal are two different points in the same sale.

## The nine attribution models in HubSpot

I start with linear for a B2B team because anyone in the room can check the split against a list of interactions.

ModelHow credit splitsWhen to use it LinearEqual credit for every interaction.Compare all touches without favouring a milestone. First interaction100% to the first interaction.Find where buyers first came in. Last interaction100% to the last interaction.Check what happened immediately before conversion. U-shaped40% to the first interaction, 40% to lead creation and 20% to the rest.Give discovery and lead creation equal weight. W-shaped30% each to the first interaction, contact creation and deal creation. The rest share 10%.Compare those three milestones in deal create or revenue reports only. Time decayCredit halves for every seven days further back from conversion.Give recent activity more weight. Full path22.5% each to the first interaction, lead creation, deal creation and last interaction. The rest share 10%.Follow the journey through close in revenue reports only. J-shaped20% to the first interaction, 60% to conversion and 20% to the rest.Emphasise conversion while keeping discovery visible. Inverse J60% to the first interaction, 20% to conversion and 20% to the rest.Emphasise discovery while keeping conversion visible.

In the three-interaction example, linear gives a third to each touch. J-shaped gives the ad 20%, the event 20% and the demo form 60%. Inverse J gives the ad 60% and the form 20%. The event gets the same share under both J models. That difference matters if the argument in your budget meeting is about paid search.

Before comparing models, I write down the question beside the report. If we want to know which channels introduce buyers who eventually sign, I look at first interaction alongside linear. If we want to know what happens between lead creation and a sale, I compare linear with full path on the same won deals.

## Interaction types HubSpot counts

HubSpot counts ad clicks, marketing events, logged calls, CTA clicks, form submissions, social post clicks, SMS and WhatsApp interactions. Page views need the tracking code. Marketing email clicks count only for the contact's primary email address.

## Why HubSpot revenue attribution shows nothing (or numbers you don't trust)

Start with a closed-won deal that sales expected to see in the report. I ask the rep to bring one they remember well enough to walk me through the calls, the people involved and the close. Then I check the following in order.

**Deal status and fields.** The deal must be closed-won and have at least one associated contact. Check that Amount, Create date and Close date are all populated. If the rep can tell you the value but Amount is blank, you have found a gap to fix before comparing models.

**Sales activities.** A sales activity counts only when associated with both the contact and the deal. Pick a call the rep remembers. If you find it on the contact, check the deal association too. That second check can explain why the rep sees the call and the report gives it no credit.

**Creation dates.** W-shaped and full path return a null result when the deal's Create date is earlier than the create dates of its associated contacts. Compare the dates side by side. For example, if a deal was created on Monday and its only contact was created on Wednesday, check that sequence before trying to explain the missing credit.

Here is how I would check that Monday deal. I would ask sales for the original deal record and marketing for the first submission from the buyer. If the buyer submitted a form the previous Friday, I would trace what happened between Friday and Wednesday. If the first conversation really was on Wednesday, I would ask why sales opened the deal two days earlier. Those are different problems. One calls for a look at how contacts enter the CRM. The other calls for an agreement about when the team opens a deal. Changing the dates to make the report work would hide the distinction.

**Interaction volume.** HubSpot caps sampling at 100,000 interactions per deal. For a deal above that limit, take sampling into account when comparing the report with a complete activity history.

**Traffic source.** If the deal appears but the channel looks wrong, look at the contact. A website form submitted without the tracking cookie can leave a lead in Offline sources. My guide to [HubSpot original source](https://sharozeiftikhar.com/hubspot-source-attribution-fix/) shows how I check the cookie and drill-downs before editing anything.

## The Data Model Underneath

Once I find a missing association or date, I trace it back to the step that created the record. Did the team import deals before contacts? Does the rep log a call against the contact and move on? I check a second deal from the same process to see whether the problem repeats.

That is where I spend most of the implementation time. I fix how the team captures activities and connects records, then follow a fresh deal through the same steps. I only correct historical dates when the original records support the change.

## Reporting Leadership Trusts

I put two views side by side and label the question each answers. For an event budget review, I show the deals where the event was the first interaction alongside those where it shared credit with other touches. Then we open a deal together and check the split. In [HubSpot training for teams](https://sharozeiftikhar.com/hubspot-training/), the person who owns the report practises that check in your portal.

## How It Works

1. 1

### Audit

1. We trace how touches, sources, and associations are captured today, and find where the journey data breaks before attribution ever runs.
2. 2

### Model

2. We choose the attribution models that match your sales motion and the questions you actually need answered, rather than defaulting to one and calling it the truth.
3. 3

### Build

3. We fix the data model, implement the capture logic and properties, and build the dashboards, then document what each report measures and why.

## Frequently Asked Questions

### Which attribution model should we use?

Choose the model that answers the decision in front of you. I use first interaction to look at discovery, last interaction to check the final touch before conversion and linear to see which campaigns helped along the way.

### Why does HubSpot attribution show numbers we do not trust?

Check one deal against the report. Look for missing contact associations, calls linked to only one record and contacts created after the deal. If the channel looks wrong, trace the first visit and the form submission.

### Do we need Marketing Hub Enterprise for this?

Yes for deal create and revenue attribution reports. Order revenue attribution is a separate report available on Revenue Hub Professional, Revenue Hub Enterprise and Marketing Hub Enterprise.

### Which HubSpot attribution model should a B2B team start with?

I start with linear. Pick a won deal, list the interactions and divide the credit evenly. Once sales and marketing agree on what happened, compare that split with W-shaped for deal creation or full path for revenue.

[Fix your attribution](https://sharozeiftikhar.com/contact/)

[RevOps Architecture →](https://sharozeiftikhar.com/revops-architecture/) [HubSpot Source Attribution Fix →](https://sharozeiftikhar.com/hubspot-source-attribution-fix/) [About Sharoze →](https://sharozeiftikhar.com/about/)

Last updated: December 18, 2026
