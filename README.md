# Graduation fit

[Open the prototype](https://vinuboi321.github.io/graduation-fit/) or open index.html in a browser. No install, sign-in or build step.

## Why the card?

When I search for internships, I can spend time reading a role before finding out that my graduation date rules me out. Handshake already has a graduation date filter. I want to see the actual cutoff while scanning, especially when a posting leaves the date out. Organizing saved jobs would help later, but this decision comes before I even save one.

Try changing May 2029 to May 2028. Orbit Foundry now matches, Meridian Pay falls outside its window and Kiteframe stays unknown. Filter, sort or bookmark jobs to compare them.

## Working with AI

I chose the graduation-date problem based on my internship search. OpenAI Codex suggested options, inspected the search layout, implemented the interface, drafted the copy and helped test and publish it. The rules for the agent were to keep the demo independent, use invented data, check the existing product before adding a feature and verify behavior before submission.

I kept the agent’s suggestion to show a separate “Date not listed” state. Treating a blank field as a rejection would hide opportunities, while treating it as a match would imply a promise the employer never made.

## Implementation and assumptions

A single function compares zero-padded YYYY-MM strings for the cards, filters, sort order and detail panel. This avoids timezone shifts and keeps a May cutoff inclusive through May. A real integration would need structured employer dates. Missing bounds mean unknown. The selected month is a demo preference, not a profile lookup. No other qualifications are evaluated.

The sample listings and employers are fictional. Filtering runs locally, so there is no network loading state. Saved jobs reset on reload. The sidebar provides visual context, and application preview sends nothing.

## How to evaluate it

Give students the same mix of listings with and without the badges. Compare time to shortlist three date-compatible roles, count out-of-window saves and check whether students mistakenly discard listings with missing dates.
