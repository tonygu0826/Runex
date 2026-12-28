# SEO publishing: plan before drafting

The generator first checks the **whole** article archive, not just recent titles.
An editorial brief is consumed when its ID or two distinct evidence statements
appear in a published article, including superseded articles. Historical evidence
text in `scripts/seo-editorial-briefs.mjs` must remain stable.

## Generation flow

1. Remove consumed briefs. If none remain, fail explicitly before contacting the
   model. Do not recycle a brief or change its ID to hide historical coverage.
2. Ask for a small topic plan: one supplied reader question, proposed metadata,
   grounded answer and outline. Validate lengths, evidence, unsupported claims,
   existing URLs and topic overlap before requesting prose.
3. Write only the approved plan. Recheck the full article, including copied
   prose, unsupported wording, evidence, sources, lengths and topic overlap.
   A conflicting topic requires a new plan. Wording and length errors are
   collected across metadata, headings, paragraphs, bullets and FAQs together.
   The model receives exact field paths, original text and constraints, and
   returns only replacements for those fields. Correct content stays intact;
   every repaired draft still passes the complete gate before it can be written.
4. Write a candidate only after the full gate passes and the input file has not
   changed. The existing workflow still builds before committing/publishing it.

No duplicate thresholds have been reduced. Search-intent comparison is lexical,
not a guarantee of perfect semantic novelty. Editorial review still matters.
The new optional `searchIntent` field preserves the chosen reader question for
future checks; existing articles and URLs are unchanged.

## Choosing buyer questions

For each 20 publication dates, the first automatic plan targets six 3PL
quote comparisons, five e-commerce or FBA questions, four Canadian receiving
decisions for imported goods, three transportation or cross-docking questions
and two operating procedures. Imported goods means the Canadian warehouse
handoff; this does not advertise international carriage or customs services.

Each slot also selects one Canadian service. The service page answers broad
searches about that work. The article answers one narrower buyer question.
For example, a fulfillment guide can compare first-pick and per-unit prices
using the same orders. Its link leads to the fulfillment section of the
business and its quote form selects pick and pack.

### Use the buyer's language

Keep the original search query in analytics. In headings and answers, use
the words buyers use for the job. A search for a city is not evidence of a
local facility. Distinguish the delivery address from a required transfer
or storage location and confirm availability before dispatch.

| English for customers | Plain Chinese for reports | What to check |
| --- | --- | --- |
| Cross-docking | 货物中转，按目的地分货后直接装车发走 | The next shipment is planned; little or no storage. |
| Truck-to-truck transfer | 换车转运 | Freight changes trucks. |
| Container unloading | 拆柜卸货 | Unloading alone does not imply an onward transfer. |
| Palletizing | 打托（把货码到托盘上） | Confirm whether pallets and wrapping are needed. |
| Pallet storage | 按托盘存货 | Ask how many pallets and for how long. |
| Order fulfillment / pick and pack | 订单代发 / 拣货打包 | Use 电商一件代发 for individual online orders, not wholesale cases. |
| Amazon FBA prep | 亚马逊 FBA 入仓前的验货、贴标和包装 | List only the steps the seller needs. |

For a quote or supplier comparison, write two or three questions that can
be answered from the article and its approved evidence. A missing buyer FAQ
is flagged for editorial review, not an additional generation request.

The shortlist uses the service and buyer intent together, prioritizing curated
buyer questions and independently reviewed additions. If a combination runs
out, it tries the same intent, then other commercial questions, then the
remaining service-specific pool. A backup run rotates questions within a
service. A rejected brief is excluded on a topic collision. Manual requests
can use all eligible questions. Both paths run the same validation.

The planner, writer and repair steps share the service, the buyer decision
and its supporting evidence. The planner and final check both require a
relevant title, a direct answer naming the work and a specific phrase of at
least four words. Paragraphs must cover the work and the distinguishing terms
of the question and include a practical action. These are lexical checks.
They cannot establish search demand, ranking, AI citations or semantic quality.
Use natural variants in the copy. The generated keyword field is editorial.

The article renderer uses the same reviewed question and brief ID to choose
the service page and quote option. Explicitly curated links take priority.
The existing release gate still applies. A general 3PL comparison links to
the service overview and leaves the quote selector open.

Refill prompts prefer underrepresented decisions within the 60-brief target.
The independent review must also confirm that the proposed service, buyer
question, title and answer fit together. Old automatic briefs without a
service match stay in the archive for duplicate checks and are held out of
the available reserve. The request budget and refill thresholds are unchanged.

## Bounds and recovery

- Planning, writing and field repair **share** `SEO_GENERATION_MAX_ATTEMPTS`: 6 API requests by
  default, capped at 8. A plan is never mistaken for a completed article.
- Planning allows 2,000 output tokens; full writing allows 8,000.
- Each request is capped at 120 seconds (including response-body reads) and the
  remaining overall generation time. A shorter configured request timeout is
  honoured. Generation has a 14-minute budget within the 30-minute workflow.
  A queue maintenance run may prepare up to two articles, each with its own
  unchanged request/quality budget, within a 45-minute workflow. The remaining
  time is reserved for build and a shared five-minute deployment check.
- Backoff remains bounded by the remaining time. Primary and backup runs rotate
  the pool before selecting up to six eligible briefs for the date.
- `ARTICLE_TOPIC` still requires an unused, grounded brief. It considers the
  whole unused service-matched pool, but does not override duplicate or quality gates.
- Exhaustion, timeout or invalid content cannot write that article. If a
  second queued draft fails, the first validated draft can still be built and
  committed; final reserve verification then fails until the missing day is
  recovered. Merging an editorial or publishing fix into main also restores
  current and queued dates, subject to the same freshness checks. Both freshness checks, including manual runs, parse
  an active article's exact `publishedAt` value; a matching `modifiedAt` or date
  in example text cannot suppress publication. Read or parse errors fail the
  check instead of being treated as an unpublished day.

## Maintaining the editorial pool

The original 40 briefs were all consumed by October 11, 2026. The replenishment
adds 62 reviewed reader questions in `scripts/seo-editorial-expansion.mjs`, for
102 briefs in total. They cover distinct receiving, storage, integration,
transport, reporting and commercial-workflow decisions. These are general
operating recommendations, not customer evidence, Runex capabilities,
statistics or regulatory advice. No historical brief text has changed.

Each approved pool batch is finite editorial input. It must not be recycled when exhausted.
At one article per day, 62 unused briefs provide at most 62 further publishing
days; model topic rejections may reduce usable capacity. Do not describe this
as an indefinite publication guarantee.

`node scripts/seo-editorial-health.mjs` validates the pool and reads the whole
archive. A `--require-capacity` check stops an exhausted run before any model
request. Daily runs report capacity; a separate automatic replenishment job
checks at 08:17 Toronto time and starts a refill at 30 unused briefs, targeting
60. A partial refill remains pending and continues on the next run even after
capacity has risen above 30. It uses the existing DeepSeek key and model.

Normal low-capacity crossings are handled automatically without a human issue.
One GitHub issue is maintained only if refill attempts fail twice consecutively
or capacity is critically low (7 or fewer). The issue is updated only on
escalation and closed after recovery above 30. Routine publications and
successful refills do not create repeated comments. The workflow needs
`issues: write`; a notification API failure is visible in its step but does
not undo or prevent valid article publication.

Review and replenish the pool before it is exhausted:

- Add a concrete reader question not answered by existing articles. Inspect the
  key answers and evidence, not only titles.
- Supply at least two distinct, grounded operational recommendations; keep
  service claims and external facts out unless supported by approved sources.
- Add or adapt a plan probe and run the offline tests below. A passing probe
  means the validator accepts that metadata, not that a real model has written it.
- Do not use repeated generated articles or artificial ID changes as fallback
  inventory. Review a stopped run when no supported new question remains.

## Verification without publishing

`node --test tests/seo-*.test.mjs tests/deepseek-client.test.mjs` exercises the
real archived metadata with injected model responses and isolated writes. It
requires no API key, makes no paid model calls and does not update live articles.
`npm test` additionally builds and checks rendered pages, canonical URLs,
redirects, metadata and the sitemap.

These tests do not establish live DeepSeek availability. Following a merge,
verify an authorised run through an approved plan, a fully validated article,
a commit and its matching live page. A controlled rerun uses the same freshness
checks; it must not create a second article after today's article exists.

## Confirming the final result

The workflow shares one Toronto publication date across planning, commitment
and verification, including a run that crosses midnight. Manual dispatch
uses the same initial and final freshness checks as scheduled runs; supplying
a topic does not permit a second article on the same day.

After committing (or skipping because the current day and reserve exist), the
workflow checks the final remote main snapshot. `verify-seo-live.mjs` requires exactly one
active article for that date, and verifies its live HTTP response, canonical,
Article structured-data title/date and indexing setting. For a released article the Insights listing
must link to it and the sitemap must contain its URL; the homepage and contact
form must render. A successful GitHub commit alone is not a successful final
publication. The read-only check retries deployment propagation for at most
five minutes, with individual requests capped at ten seconds, and fails
explicitly if the live result is still inconsistent. It does not submit forms,
rerun a deployment, modify redirects or need Cloudflare credentials.

`SEO publishing regression checks` tests publishing changes on pull requests
and main without a key or model calls. New plan probes are checked against the
full archive at the exhaustion incident and against every other new probe.
These validate candidate metadata, not a guarantee that generated prose will
pass or that lexical comparison detects every semantic duplicate.

## Automatic replenishment safeguards

`scripts/seo-editorial-foundation.mjs` contains reviewed general operating
principles. A proposed brief must cite 2-6 of those principles and derive
conditional recommendations, rather than invent external facts or Runex
capabilities. Named-platform rules, regulatory and specialised handling advice,
service claims and numeric service limits are outside automatic scope.

The replenisher checks the entire published archive and every existing unused
question, rejects reused IDs, similar questions and repeated evidence pairs,
and validates each proposed plan through the unchanged topic gates. A separate
model request then reviews semantic novelty and the support for EVERY evidence
statement. All support/novelty/approval decisions must be affirmative. The
review model, time and rationale are retained with the brief. This is automated
editorial screening, not a claim of perfect semantic validation.

Only accepted records can be appended to `scripts/seo-auto-briefs.json`.
Existing reviewed records cannot be deleted or modified by replenishment.
After rebasing on current main, a final archive check and offline regressions
run before pushing. The workflow can change only the automatic JSON pool.
Articles and website configuration are untouched. An article still goes through
the full planning, writing, content, build and live-publication gates.

The process is bounded by six model requests, 120 seconds per request and an
eight-minute total budget, in a separate twelve-minute job. A provider outage
cannot consume the daily article job's time. The first activation verifies a
small two-brief batch even while capacity is healthy; subsequent healthy checks
use no model calls. A first deferred refill preserves the publishing reserve and
retries at the next scheduled check; repeated or critical failures escalate.

The bot commits with the repository GITHUB_TOKEN, so these pushes do not trigger
recursive Actions runs. The next daily article checkout reads the updated pool.
If the reviewed foundation cannot support additional distinct topics, the job
abstains and requests review instead of recycling questions or lowering gates.


## Release time independent of GitHub cron latency

The 2026-10-13 through 2026-10-19 scheduled events were created 3-7 hours after
09:07 Toronto. On October 19 the runner started four seconds after run creation
and finished in under two minutes: the delay preceded job creation. The existing
IANA timezone is valid; simply changing the clock offset would be incorrect.
GitHub documents that schedule events can be delayed or dropped under load:
https://docs.github.com/en/actions/reference/workflows-and-actions/events-that-trigger-workflows#schedule

The scheduled jobs now maintain the current day plus a **two-day deployed
reserve**. `seo-publication-queue.mjs` chooses missing exact dates in order,
prepares at most two validated articles per run and reuses the complete archive
between drafts. Already prepared dates, including manual dispatches, do not
spend model calls or create another article. Current-day gaps take priority.
The final remote check refuses a concurrent duplicate before commit.

Articles are built and deployed ahead of release. The public site evaluates
`America/Toronto` at request time and opens the dated article at **09:00**,
including the correct DST offset. The index, direct route and metadata, service
recommendations, sitemap and llms.txt use the same visibility rule. Related
routes are dynamic and send `no-store`, including pre-release 404s, so a warm
Worker or pre-release cache cannot hold yesterday's visibility. No new external
scheduler, paid service, API key or Cloudflare configuration is required.

`/api/seo-status` returns only preparation dates and their release instants,
not future titles, slugs or text. Final verification requires today's released
article (yesterday before 09:00) to be live, both upcoming dates to be present
in the deployed status, future direct routes to return 404, and future content
to be absent from index/sitemap/llms.txt. Missing reserves and early exposure
fail the workflow rather than being presented as a successful publication.

The built-Worker regression advances the clock across 09:00 in the **same
Worker instance** and checks all public surfaces without redeploying. Separate
tests cover winter/summer DST, midnight, partial recovery and idempotent retries.
A two-day buffer tolerates a delayed or missed daily maintenance run; it does
not guarantee availability through an indefinite model or deployment outage.

### Complete article URL phrases

Article slugs keep all meaningful title words when they fit the preferred
64-character length. For a longer title, the planner and final article validator
use the same selection of a complete, validated keyword phrase with at least two
shared topic words. If no suitable whole phrase fits, the full title slug is kept:
64 characters is a preference, not a truncation limit. Existing published URLs
are not regenerated. Automatic brief IDs retain their original algorithm so
stored approved briefs remain valid.

### Refill retry feedback

Refill proposals are limited to three complete plans per request. Each retry
rotates its exploration focus through the approved foundation, favouring less-used
principles first; this hint never substitutes for archive comparison or review.
Rejections identify the reader question and retain up to 5,000 characters of
recent objections across attempts and failed daily runs. Credentials are redacted.
The six-request/eight-minute budget, duplicate checks and separate semantic
review remain mandatory. A pending refill continues on subsequent runs; this
change cannot guarantee new coverage if the approved foundation is exhausted.
