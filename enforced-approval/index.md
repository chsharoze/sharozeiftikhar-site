---
title: "Enforced Approval Spec: Agent Writes | Sharoze Iftikhar"
url: https://sharozeiftikhar.com/enforced-approval/
description: "An open specification for server-side approval of exact AI agent changes. Read the Draft 0.4 mechanism, limits and citation."
---

# Enforced Approval

An open specification for server-side approval of exact agent actions.

[Read the specification](https://github.com/chsharoze/enforced-approval/blob/v0.4.0/core.md)

Sharoze Iftikhar · Draft 0.4 · 30 December 2026

Enforced Approval defines rules for servers that write to a system of record on behalf of an AI agent. A guarded write needs approval for the exact change, from a person, a grant or a policy. The server checks it even when the client does not ask anyone. [Read the Draft 0.4 specification](https://github.com/chsharoze/enforced-approval/blob/v0.4.0/core.md).

## The problem

Many write tools tell the model to show a change and ask for approval. They also accept an argument, filled in by the model, saying approval happened. The server cannot distinguish an approved call from an unapproved one: the party proposing the change also reports the approval.

A headless agent (one running with no person watching), a mistake or a prompt injection (instructions hidden in content the agent reads) can set that argument. An approval can be reused for a later, different change. Afterwards, there may be no record showing who approved what. Asking the model to confirm leaves these gaps at the point where the server makes the write.

## How it works

1. **Hash the exact change.** The server builds a change object from the request, server, account and principal, the identity derived from the agent's credential. It computes a hash, leaving out fields that only claim approval happened.
2. **Refuse without approval.** A guarded write with no approval for that hash does not run. The server returns a refusal explaining what is needed.
3. **Obtain approval through a profile.** In the server-issued profile, a person signs in on the server's page, sees the change and approves or denies it; the client retries the same request without carrying a receipt. In the experimental signed-receipts profile, an organization-registered issuer signs a receipt that the client carries on its request.
4. **Use it once.** An approval authorizes at most one execution and has an expiry. It cannot authorize a later, different change.
5. **Bound future changes with grants.** On the approval page, the server fixes the grant's principal, account, operation and fields, for the shown records or, if an administrator enables it, any record the person may change. The person sets only a record limit and an expiry.
6. **Record the decision and outcome.** The server writes a hash-chained record of each refusal, approval consumption and outcome, identifying the approver. Without an external anchor, the chain cannot detect rewriting by its own writer or removal of its newest records.

## What is in the release

The release includes the core specification, the server-issued approval profile, the experimental signed-receipts profile, numbered conformance tests, test vectors and a sandbox server. Each conformance test names the requirement it checks. The core covers the change hash, verification, refusals, consumption and audit; the profiles explain how approval is obtained.

**The sandbox is a test harness, not a product.** Its sign-in accepts a typed test name, its data is synthetic and its key is public test material. Do not put it in front of a real system or real data.

## Status and licence

Draft 0.4, version 0.4.0, was released on 30 December 2026 and replaces Draft 0.3, which stays published as released. Where the system of record cannot make a write conditional on the state that was approved, a covered operation, as the specification defines it, is now refused unless an administrator allows it. A write whose outcome is unknown is never sent again. The checks, the approval page and the write take the records, the fields and the kind of write from the same arguments. No change hash changed.

It is open for review. The final Draft 0.4 text has not been run live in any client, so treat it as untested there. There has been no independent server implementation and no human security review. Signed receipts have only been exercised by the sandbox's conformance tests.

If you use the Draft 0.2 or Draft 0.3 sandbox, or built an issuer from the Draft 0.3 profile, read the [security notice](https://github.com/chsharoze/enforced-approval/blob/v0.4.0/SECURITY.md) and move to Draft 0.4. In those sandboxes, the approval page could describe one change while the write made another.

The specification text and code in version 0.4.0 are licensed under the [Apache License 2.0](https://www.apache.org/licenses/LICENSE-2.0). Draft 0.1 retains CC BY 4.0 for its specification text. To give feedback, open a repository issue and name the document and requirement or test number.

## Cite it

Use the concept DOI for the work across versions. The 0.4.0 release has its own version DOI, [10.5281/zenodo.25789099](https://doi.org/10.5281/zenodo.25789099).

Iftikhar, S. (2026). Enforced Approval: Server-side approval of exact agent actions (Version 0.4.0, Draft 0.4). Zenodo. [https://doi.org/10.5281/zenodo.24379987](https://doi.org/10.5281/zenodo.24379987)

```
@misc{iftikhar2026enforcedapproval,
  author = {Iftikhar, Sharoze},
  title = {Enforced Approval: Server-side
    approval of exact agent actions},
  year = {2026},
  version = {0.4.0},
  note = {Draft 0.4},
  publisher = {Zenodo},
  doi = {10.5281/zenodo.24379987},
  url = {https://doi.org/10.5281/zenodo.24379987}
}
```

## Links

[Specification repository](https://github.com/chsharoze/enforced-approval) · [Concept DOI (all versions)](https://doi.org/10.5281/zenodo.24379987) · [Version 0.4.0 DOI](https://doi.org/10.5281/zenodo.25789099) · [Sharoze Iftikhar on ORCID](https://orcid.org/0009-0007-6846-939X)

Last updated: December 30, 2026
