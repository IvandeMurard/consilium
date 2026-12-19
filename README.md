# Consilium · Hotel decision support

**Should we close rooms for repairs this week or wait for a quieter period?** At Maison Lumen, the hotel director has guest complaints, maintenance tickets and a contractor’s quote. The missing piece is what each option would cost the hotel, and what could change the decision.

[**Explore Maison Lumen ↗**](https://maison-lumen-arbitrages.wiseball2048.chatgpt.site/) · Interactive prototype in French · Fictional hotel, simulated data

## A two-minute walkthrough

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

## One hotel, different decisions

Maison Lumen is the setting for my [Hospitality OS research](https://github.com/IvandeMurard/Hospitality-Multi-agent-Architecture). Aetherix explores forecasting demand before service. Consilium explores what management should change when a problem keeps recurring. Connecting those workflows and carrying decisions across shifts is a design goal. The prototypes run separately.

**Ivan de Murard** · Product design, prototyping and evaluation · [Portfolio](https://ivandemurard.com/)

This repository contains the product case study and an executable calculation example. The interactive application is hosted separately.
