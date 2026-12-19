<h1 align="center">Consilium</h1>
<p align="center"><em>Management decisions at Maison Lumen · A Hospitality OS prototype</em></p>

<p align="center">
  <img src="https://img.shields.io/badge/Status-Interactive_prototype-8b5cf6?style=flat" alt="Interactive prototype" />
  <img src="https://img.shields.io/badge/Data-Simulated-6366f1?style=flat" alt="Simulated data" />
  <img src="https://img.shields.io/badge/Demo-French-2563eb?style=flat" alt="Demo in French" />
</p>

<p align="center"><strong>Consilium helps hotel managers prioritize renovations and service improvements within their budget and operational constraints.</strong></p>

<p align="center">It brings public guest reviews together with internal maintenance tickets and staff reports so managers can weigh guest impact against cost, room availability and staffing needs.</p>

<p align="center">
  <a href="https://maison-lumen-arbitrages.wiseball2048.chatgpt.site/"><strong>Explore Maison Lumen ↗</strong></a> ·
  <a href="https://github.com/IvandeMurard/Hospitality-Multi-agent-Architecture">The Mesh</a> ·
  <a href="https://github.com/IvandeMurard/Hospitality-Multi-agent-Architecture/blob/HEAD/VISION.md">Architecture vision</a> ·
  <a href="https://ivandemurard.com/">Portfolio</a>
</p>

---

## Where Consilium fits in the Hospitality OS

**Maison Lumen** is a fictional hotel where I explore how teams make decisions together. **The Mesh** is the five-agent architecture behind that vision. **Consilium** is a separate prototype for the manager who has to decide what to do when teams bring competing evidence to the table.

Take a busy Sunday at Maison Lumen. The breakfast team prepared enough food, yet guests are waiting. Before committing to another shift every weekend, the director needs to know what happened during the busiest fifteen minutes.

| Question at Maison Lumen | Role in the proposed workflow |
| --- | --- |
| How many guests did we expect? | **Aetherix** forecasts demand for the service. |
| What did guests report, and what did the team try? | **Anima** provides guest context. **Peritia** supplies the hotel's service procedures. |
| Could a nearby event have changed arrival patterns? | **Tacet** flags local conditions worth checking. |
| Which signals should reach the director together? | The **Orchestrator** would bring the four specialist perspectives together for review. |
| Should we add a full shift or test faster table clearing during the peak? | The **director** uses **Consilium** to compare options and choose what to test. |

The most useful record may be the reason the director changed course. If the team tries faster clearing, the next review should compare waiting times at similar demand and check whether guests actually waited less.

### What works today

| Capability | Status | Evidence and limits |
| --- | --- | --- |
| Compare options at Maison Lumen | **Built · public prototype** | The [demo](https://maison-lumen-arbitrages.wiseball2048.chatgpt.site/) uses simulated data and stores choices in the browser. |
| Link a recommendation, a manager’s response and an outcome | **Built in Aetherix** | The [Decision Ledger](https://github.com/IvandeMurard/Hospitality-Multi-agent-Architecture/blob/HEAD/COGNITION.md) belongs to Aetherix. Consilium does not write to it. |
| Bring the hotel’s signals into Consilium and review outcomes across teams | **Design** | The Sunday walkthrough illustrates a proposed handoff. The prototypes run separately. See [individual agent status](https://github.com/IvandeMurard/Hospitality-Multi-agent-Architecture#whats-built-vs-whats-vision). |
| Improve real hotel decisions | **Research** | No field results yet. A manager may do just as well with a spreadsheet and an assistant. |

## Try a decision in two minutes

**Should we close rooms for repairs this week or wait for a quieter period?** At Maison Lumen, the hotel director has guest complaints, maintenance tickets and a contractor’s quote. The missing piece is what each option would cost the hotel, and what could change the decision.

1. **Start with air conditioning.** Look for evidence that two reports refer to the same incident. What would you ask maintenance to confirm?
2. **Compare the options.** Separate the contractor’s price from the room sales at risk. Would a different occupancy forecast change your preferred date?
3. **Switch to breakfast.** Would you add staff for the entire service? Look for the time window when tables stop turning over fast enough.

## A decision I made while building Consilium

I separated rooms closed from bookings displaced. Treating every closed room as a lost sale biases the decision against doing maintenance, even when the hotel has spare capacity.

Imagine ten rooms of the same type. One is already unavailable. Two more would close for repairs. Assume no upgrades or transfers.

| Demand for one night | Sales without work | Sales with work | Sales at risk |
| ---: | ---: | ---: | ---: |
| 7 | 7 | 7 | 0 |
| 8 | 8 | 7 | 1 |
| 12 | 9 | 7 | 2 |

Run `node capacity.mjs` to reproduce this [standalone example](capacity.mjs) and check how it handles missing demand and impossible closures. The example uses its own fictional inventory.

## Where the system stops

I designed the prototype around a manager’s judgment. Rules handle calculations. A manager checks uncertain evidence, weighs disruption to guests and decides whether to act. The public demo keeps choices in the browser. It has no live PMS sync and cannot approve spending or change inventory.

**Next evaluation** — Can a hotel manager justify a choice and revise it after new evidence arrives? I plan to compare the prototype with a spreadsheet and a general-purpose assistant using equivalent evidence. I will track time, missed constraints and whether another person can reconstruct the decision. Field adoption, savings and comparative performance remain unverified.

---

**Ivan de Murard** · Product design, prototyping and evaluation · [Portfolio](https://ivandemurard.com/)

This repository contains the product case study and an executable calculation example. The interactive application is hosted separately.
