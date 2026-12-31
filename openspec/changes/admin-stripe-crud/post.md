---
title: "Admin Stripe CRUD: Every Write Behind A Gate And A Typed Confirm"
description: "Designing full Stripe CRUD for Admin — forms, change previews, typed destructive confirms, gates off by default, and honest copy where the Stripe API simply cannot delete."
date: 2026-12-30
draft: true
---

I held the Admin Stripe deploy on purpose. Read-only was live, but
half a money tool is worse than none: I want create, edit, archive,
refund, cancel and delete designed before any of it touches
production, and I want to re-approve the whole thing at Storybook
and preview first.

So the design now covers every subsection: row actions, one form at
a time, a change-preview that shows field-by-field before and after,
and a confirm step. Destructive and money actions make me type the
verb — DELETE, REFUND, VOID — and refunds and payouts make me type
the exact amount too. Write gates default off in settings; until I
flip them, every write button is disabled and the page says why.

Where Stripe's API cannot do something, the UI says so plainly
instead of hiding it: prices, payment links and promotion codes
cannot be deleted, only archived or deactivated. Charges cannot be
created anymore. Payouts cannot be reversed outside Connect.
Webhook secrets and checkout URLs are shown exactly once and never
stored.

In Storybook all of it is simulated against sample data. Nothing
here has touched live Stripe, and production stays held until I
have clicked through the preview myself.
