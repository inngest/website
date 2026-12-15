# Inngest Cloud Pricing

> Source: https://www.inngest.com/pricing
> Inngest is an open source SDK for orchestrating event-driven apps and agents. Start locally, and move to Cloud when you are ready for production. Zero infrastructure required.

Inngest Cloud is usage-based. Every paid plan has a monthly commitment. Metered usage draws that commitment down. You always pay at least the commitment. Anything above it is billed at the plan's rates. Add-ons are billed separately and do not draw the commitment down.

A plain-language version of this page is at https://www.inngest.com/pricing.

---

## What usage is

Usage is two meters:

1. **Executions.** A function run, and each step inside that run.
2. **Sandbox compute.** vCPU and memory for the time a sandbox is running.

Events and outcome-based scores are not usage meters. They are free within the ratios below. Seats, extra concurrency, workers, span data, Datadog, and HIPAA are add-ons. They are not drawn from the monthly commitment.

Only runs and the steps within them count toward executions. If there are zero runs, there are zero executions, no matter how many steps a typical run would have.

---

## How executions are billed

An execution is one function run or one step inside that run.

```
executions = runs × (steps + 1)
```

A run with 5 `step.run()` calls is 6 executions: 1 for the run and 5 for the steps. Count steps, not just runs, when you estimate a bill.

The monthly commitment is a minimum spend. Execution dollars and sandbox compute dollars are added together, then compared with the commitment. You pay the larger of those two numbers, then add-ons on top.

```
usage bill = max(monthly commitment, execution dollars + sandbox compute dollars)
total bill = usage bill + add-ons
```

### Execution rates

| Plan | Monthly commitment | Execution rate |
| --- | --- | --- |
| Free | $0 | 50,000 executions / month, then execution pauses |
| Pro | $99 | $99 per million for the first 1 million, then $50 per million |
| Business | $499 | $35 per million, flat |
| Enterprise | Custom | From $25 per million, down to $15 per million |

Pro and Business do not get a further discount as volume grows. The lower rate is the reason to move up a plan. Enterprise is where executions discount from $25 per million down to $15 per million. The breakpoints between $25 and $15 are not published. Contact sales.

On Pro, the first million executions is priced at $99 per million, which is the same as the $99 commitment. The "$50/M executions from 1M+" line on the Pro card is the rate for every execution after that first million.

On Business, executions are a flat $35 per million. If you spend the commitment only on executions and use no sandbox compute, $499 covers about 14.3 million executions. Above that, you pay $35 per million.

### When Business costs less than Pro

With no sandbox compute, Pro and Business cost the same at 9 million executions:

- Pro: $99 for the first million, plus 8 million × $50 per million = $499
- Business: the $499 commitment, at $35 per million

Above 9 million executions, Business is cheaper on rate alone, and stays at $499 until usage passes about 14.3 million executions. Sandbox compute spent from the commitment moves that crossover earlier, because some of the commitment is no longer available for executions.

A higher plan can also be the right one when executions are still small. Concurrency, seats, and workers can require Pro, Business, or Enterprise on their own.

### A short example

200,000 runs a month, 4 steps in a typical run:

```
200,000 × (4 + 1) = 1,000,000 executions
```

With no sandbox hours, that fits on Pro inside the $99 commitment. It is past Free, which stops at 50,000 executions.

---

## Sandbox compute

Sandboxes are not on the Free plan. Pro and Business use the same rates. The dollars are spent from the monthly commitment. Enterprise uses the same rates, with volume discounts. Those discount breakpoints are not published.

Billed per second. Hourly rates are for reference.

| Resource | Per second | Per hour |
| --- | --- | --- |
| 1 vCPU | $0.000011 | $0.0396 |
| 1 GB memory | $0.000003 | $0.0108 |

vCPUs are available in powers of two: 1, 2, 4, 8, or 16. Each vCPU can be paired with 1, 2, 4, or 8 GB of RAM. A 2 vCPU machine can have 2, 4, 8, or 16 GB.

One hour of a 2 vCPU / 4 GB sandbox:

```
3,600 × (2 × $0.000011 + 4 × $0.000003) = $0.1224
```

| | Free | Pro | Business | Enterprise |
| --- | --- | --- | --- | --- |
| Sandbox compute | Not included | $0.000011 / vCPU-sec, $0.000003 / GB-sec | Same as Pro | Same rates, volume discounts available |
| Max sandbox duration | Not included | 24 hours | 24 hours | Custom |
| Concurrent sandboxes | Not included | 100 | 1,000 | Custom |

---

## Plans

### Free — $0/month

Start free and prove it before production. No credit card required.

- 50,000 executions / month. Execution pauses at 50,000 for the month.
- 5 seats
- 5 concurrent steps
- 3 workers
- No sandboxes
- 50 realtime connections
- 24 hour trace history
- 2 key queues
- Free outcome-based scoring
- 500 MB span data included

### Pro — starting at $99/month

Everything you need for your first production project.

- $99 monthly commitment
- $99 per million executions for the first 1 million, then $50 per million
- 15 seats, then $10 per seat
- 100 concurrent steps, then $25 per 25, up to 1,000
- 20 workers, then $10 each
- 1,000 realtime connections
- 7 day trace history
- 100 concurrent sandboxes, 24 hour max duration
- 8 key queues
- 5 GB span data included, then an add-on
- Free outcome-based scoring
- Add-ons: concurrency, workers, seats, spans

Datadog and HIPAA are not add-ons on Pro.

### Business — starting at $499/month

For growing teams that want greater cost efficiency.

- $499 monthly commitment
- $35 per million executions, flat
- 30 seats, then $10 per seat
- 500 concurrent steps, then $25 per 25, up to 1,000
- 100 workers, then $10 each
- 5,000 realtime connections
- 14 day trace history
- 1,000 concurrent sandboxes, 24 hour max duration
- 16 key queues
- 25 GB span data included, then an add-on
- Free outcome-based scoring
- Add-ons: concurrency, workers, seats, spans, HIPAA
- Datadog / advanced observability: $300

### Enterprise — custom

Additional security and support, with the greatest savings. Contact us.

- Custom monthly commitment
- Executions from $25 per million, down to $15 per million
- Sandbox compute at the same rates, with volume discounts
- Custom seats, concurrent steps, workers, realtime connections, and sandboxes
- 90 day trace history
- Custom key queues
- Datadog and advanced observability included
- SAML, RBAC, and audit trails
- HIPAA included
- Dedicated Slack channel
- Dedicated account management

Enterprise does not sell the self-serve add-ons as a separate menu. Seats, concurrency, workers, span data, and sandbox limits are custom.

---

## Add-ons

Add-ons are billed on top of the usage bill. They do not draw down the monthly commitment.

| Add-on | Free | Pro | Business | Enterprise |
| --- | --- | --- | --- | --- |
| Seats | 5 included | 15 included, then $10/seat | 30 included, then $10/seat | Custom |
| Extra concurrency | Not available | $25 per 25 steps above 100, up to 1,000 | $25 per 25 steps above 500, up to 1,000 | Custom |
| Workers | 3 included | 20 included, then $10 each | 100 included, then $10 each | Custom |
| Span data | 500 MB included | 5 GB included, then add-on | 25 GB included, then add-on | Custom |
| Datadog / advanced observability | Not available | Not available | $300 | Included |
| HIPAA | Not available | Not available | Add-on | Included |

The price of span data past the included amount is not published. HIPAA on Enterprise is the included compliance item. Its description on the pricing page is "BAAs for healthcare compliance." There is no separate BAA add-on.

---

## Events, scores, and other limits

Events are free, up to 10 per execution, on every plan. Outcome-based scores are free, up to 10 per run, on every plan. What happens past those ratios is not published. There is no overage price on this page.

### Events

| | Free | Pro | Business | Enterprise |
| --- | --- | --- | --- | --- |
| Events | Free, up to 10 per execution | Free, up to 10 per execution | Free, up to 10 per execution | Free, up to 10 per execution |
| Queue depth | 100k | 1 million | 10 million | Custom |
| Event size | 256 KiB | 3 MiB | 3 MiB | Custom |
| Batch capacity | 5 | 100 | 500 | Custom |
| Batch timeout | 30 seconds | 5 minutes | 5 minutes | Custom |

### Realtime

| | Free | Pro | Business | Enterprise |
| --- | --- | --- | --- | --- |
| Connections | 50 | 1,000 | 5,000 | Custom |
| Messages | 250k per day | 1 million per day | 5 million per day | Custom |

### Observability

| | Free | Pro | Business | Enterprise |
| --- | --- | --- | --- | --- |
| Metrics granularity | 30 minutes | 15 minutes | 1 minute | 1 minute |
| Trace and log history | 24 hours | 7 days | 14 days | 90 days |
| Trace and log exports | No | No | No | Yes |
| Outcome-based scoring | Free, up to 10 per run | Free, up to 10 per run | Free, up to 10 per run | Free, up to 10 per run |

### Platform limits

| | Free | Pro | Business | Enterprise |
| --- | --- | --- | --- | --- |
| Concurrent steps | 5 | 100 included, up to 1,000 | 500 included, up to 1,000 | Custom |
| Key queues | 2 | 8 | 16 | Custom |
| Maximum run length | 30 days | 90 days | 366 days | Custom |
| Serverless workers | Unlimited | Unlimited | Unlimited | Unlimited |
| SAML, RBAC, audit trails | No | No | No | Yes |
| Dedicated Slack channel | No | No | No | Yes |

Key queues are separate scheduling per concurrency key, so one key's backlog does not block the others.

---

## Open source

Inngest is open source and can be self-hosted. The Cloud product adds managed infrastructure, observability, and reliability. The core engine can run on your own infrastructure.

---

## Questions the pricing page answers

**What counts as one execution?** A function run, plus each step inside that run. Five `step.run()` calls are 6 executions.

**What happens past the commitment?** You still pay at least the commitment. Usage past it is billed at the plan's execution rate and sandbox rate. On Free, execution pauses at 50,000 for the month.

**What is most likely to force a higher plan?** Executions, and concurrency. A team can need Business or Enterprise for concurrent steps even when execution volume is still small. Pro and Business stop at 1,000 concurrent steps. Seats and workers work the same way.

**Can the bill change month to month?** Yes. The commitment is the minimum. Executions and sandbox compute above it, plus add-ons, change the total.

**Can I switch plans later?** Yes. Free can move to Pro or Business at any time. Enterprise is for custom scale, SAML, or dedicated support. Plan changes take effect immediately and prorate the current billing cycle.

Billing questions: support@inngest.com, or a support ticket from the dashboard. Sales: https://www.inngest.com/contact
