# SHIOK Revamp Execution Plan
Current scope: 2026-09-13 owner revision, replacing the 12 September UI scope.
Completion resume: IN PROGRESS after14September owner answers, not complete.
Current checkpoint 2026-10-11: gzip candidate `dpl_7mLqLdZmsEaPE9mcKjrqh8pUZmZz` is READY from source `b465e79fb9c94f715bc0b1eaba9ef4892ab032d1`, manifest `185494e718ae1a3f76a4f1616000ec9cc22c8f1d34734b2013650baf20c1ea5e`, build `Wekqj4AvQgNCzLOO9EnQv`. Deployed T01/T02/T29 passed 14/14; the public-alias browser route pass also passed 14/14. All three SHIOK aliases point to the candidate, and superseded deployment `dpl_CYm6EAxHRq37XDcptzpQRBi5VEP3` was removed after acceptance. T28 waives only T25/T26, which remain NOT RUN / NOT ACCEPTED. The temporary Vercel cleanup targets were restored sequentially from their exact Git sources: `spritescavenger` READY `dpl_8LSFnLKGAKDoCHeYVDE2tDBZeSXP` at `0a3a636c5b34dc7c00528154eae44d549167a72c`; `smucourses` READY preview `dpl_BHYEcRy3eTyUFHwqSJDVZKuzaJaQ` at `db5e87d5e7721595b74a6be3cd61e67b599e1d04`. Based on the last project breakdown (15.67 GB total, 7.94 GB for old SHIOK) and the 276.4 MB gzip-stage output, current retained deployment bytes estimate to about 8.0 GB after the restores. This is not a refreshed dashboard value; the 30-day metric may retain earlier daily highs, and the authenticated CLI/API exposes no aggregate. Reports/intake remain disabled.

Prior pre-gzip Phase 4 production release: generated_20261010_full_rescore_phase4_merged contains 124,443 records, 5,211 artifacts, data_as_of 2026-08-25, and manifest SHA256 `227f0fa8b906cc0cbc6cbf17d3a97ec5fc0c0ae2f06a31919f78a9be427e68a2`. Its former deployment `dpl_CYm6EAxHRq37XDcptzpQRBi5VEP3` was removed after the gzip replacement passed deployed T01/T02/T29 and public-alias browser acceptance. Release receipt: `qa/revamp-r1/post-rescore-20261001/phase4_production_completion_20261011.json`.

The owner accepted the candidate-specific 9.4 median-delta exception and waived the candidate OneMap gate. Keep its failed measures visible: 17.647% median vs 12%, 80.323% p95 vs 100%, nine failing subsets, and the invalid 098138 zero-meter response. No score or threshold changed during release.

A bounded live-browser smoke at postal 018956 rendered the saved walk, switched MRT/LRT and Bus categories, and passed layout/visible-metric checks at 1440x950, 390x844, 390x667, and 320x667. It does not close returning-client or physical-device acceptance. Receipt: qa/revamp-r1/post-rescore-20261001/phase4_production_browser_smoke_20261011.json. Nine checks passed; the one failed check used an invalid public /data-bundle.json URL. The app compiles web/data-bundle.json into its JavaScript; the separate production runtime receipt confirms the candidate bundle marker in the deployed route chunk.

Release execution update 2026-10-11: the public-domain browser route check passed 14/14; the old SHIOK deployment was removed after all three aliases mapped to the accepted gzip candidate. `spritescavenger` production and the `smucourses` preview were restored sequentially from the exact recorded Git SHAs and are READY. The previous 15.67 GB total included 7.94 GB for the old SHIOK output; replacing it with the 276.4 MB gzip-stage output gives an estimated current retained-deployment footprint of about 8.0 GB, assuming the restored project outputs match their prior rows. This is not a dashboard measurement, and the 30-day metric may retain earlier daily highs; the authenticated CLI/API exposes no refreshed aggregate. T25/T26 remain NOT RUN / NOT ACCEPTED under T28; reports/intake remain disabled; no pipeline job was run.

Older checkpoint paragraphs below are historical, not the current release state.
Latest interaction/fix checkpoint:5dc9124 fixes unread HTTP error bodies in the
walk-preview client.4red regressions reproduced;15focused/3343full isolated tests
across86files+42dependencyguards and TypeScript pass. Preview69eac6a predates it.
Actual deployed Search/MRT/Bus/details and all4viewport tile-settled captures pass
their44checks. One injected503 preserves saved geometry; one real retry returns401.
The run still FAILS awaiting an absent network terminal event; Back was not run.
Six bracketed PNGs plusfailurePNG inspected. This demonstrates body-disposal gap,
not a measured persistent Chrome leak. A fresh frontend build is needed before
testing the correction in a deployed candidate; no repeated old-preview run.
Vercel preview promotion rebuilds with production variables. A reviewed staged
production build with no domain assignment must be distinguished from this
preview; no guessing flags or claiming identical environment. Core-only release
does not require enabling reports or rescoring. Returning-client/T26 gates remain.
Latest15September shipping update: the build-and-ship mandate covers a preview
without another approval question. Actual pinned archive upload/create succeeded
in65.922s on the existing Hobby project. Deployment dpl_DiLpW8ZRPGSiaQHM76JZsocKC7pJ
is READY (248.270s from building start). Production alias and report intake are
unchanged. Older approval-pending notes below are historical.
Source69eac6a is the core-map preview; the later disabled-moderation pagination
repair is separate. Preview has no OneMap auth environment entries, so live-route
provider success is not claimed. Evidence: ship-continuation-20260915.
Actual-preview native Search renders4matching current-route features, basemap
and4readable metrics at1440x950 and390x844; both PNGs inspected, no overflow.
Manifest/worker hashes match. Overall browser02 remains FAIL: a generic CDP
interception error and cleanup timeout. Later exactPID check confirms absent.
Mobile tiles were not fully settled. No full network, phone, native200% zoom,
representative-speed or returning-client PASS. Browser01's Enter-only control
did not submit observably; do not label it a demonstrated application defect.
No speculative app patch or blind third browser run. Latest main9cbb7af has
39focused moderation tests and3337isolated webtests/86files+42guards passing;
TypeScript and integrity pass. The new6cases cover lost pagination on removal.
15September exact-release update:80ca2c7 adds independently reviewed verify-only
finalization. The earlier1200second staging timeout remains recorded. Existing
candidate2 now PASSES a fresh652.641second check:203source files and5751staged
files, no recopy or payload repair. Originalsource4f and all11protected anchors
plus locked weights match. QA: qa/revamp-r1/release-finalize-20260915.
The first real Webpack build FAILED on a global-only selector in the map CSS
module; pre/post5751file verification passed.2ed3263 scopes29selectors to the
existing map container, with all other stylesheet text unchanged. Next's actual
purity plugin passes all9modules.69eac6a fixes Next's reserved page-entry exports
by moving the original Home implementation unchanged into app/home.tsx. Full
isolated web3331/86files+42guards and types pass. Helper102prior+4new=106cases,
final5boundarypass, not one final full helper-suite invocation. The frontend-only
production build PASSED115.172seconds: BUILD_ID D2v5v_SSLYgX0SSyDHqvr,172outputs,
129450261bytes, no data copy. Served HTML/assets/worker/data identity passed.
This frontend build alone is not a complete deployable package; the separate
complete source archive is recorded below. Latest observation g9XRYL visibly
renders the basemap and6current-route features with all4metrics readable at100%.
Six checks pass; overall FAIL when the first native zoom helper exceeds15seconds.
No200% or same-document zoom-cycle acceptance. Independent supervisor cleanup
verified. Earlier gKgOV1/WV0Y9v failures exposed incomplete frozen tiles and
discarded CORS headers in the QA harness, not a demonstrated app defect. New
bounded capture preserves upstream PNG/CORS responses;177images/858648bytes.
Offline87cases plus9image cases pass (8overlap); app source/build unchanged.
The former30-minute preview62974 has expired (all APIs were denied at proxy).
Next: reliable native helper or owner-assisted acceptance,
returning-client/rollback/security/quota checks and exact release decision. No
blind native rerun. Shared older previews remain historical, not current acceptance.
The30-day report policy is unchanged; reporting activation does not gate this build.
15September package completion: tmp/full-6bs50g8b contains a verified complete
source archive from the two existing pinned stages, not a prebuilt deployment.
207frontend/control +4845main +701lighting =5753members;5637400092inputbytes.
Five compressed parts:4*104857600+10864384=430294784bytes. Pack451.141s plus
verification61.688s=512.829s, inside1800s cap. Final standalone verification
passes. Follow-up replaces the Windows privilege skip with a real directory
junction:58focused Python cases pass, zero skipped (peer22.25s, parent14.86s).
The generator and verified archive are unchanged; this is not another package run.
Node's tar cross-reader passes. A reviewed future-retention omission is now
rejected rather than silently producing an incomplete package. No actual data
copy, pipeline processing, upload or deployment. Evidence: source-package-20260915.
The bounded62974preview has expired; do not treat it as a persistent live link.
Next remains returning-client/rollback/security/quota acceptance and the exact
release decision. Packaging success does not establish Vercel backend acceptance.
Returning-client follow-up y0e8ywfa stopped before Chrome: pinned Next preview
never ready in30seconds, last502, no stdout/stderr; driver38.652seconds. No release
switch or browser acceptance.15reused boundary/navigation tests pass separately.
Source, raw failure and peer correction are preserved in returning-worker-20260915;
startup cause is unknown. No blind replay, package rebuild or pipeline action.
Later instrumented startup served exact HTML in21.988seconds; it did not explain
the earlier failure. Actual captured-production testing now proves a first-reload
cache problem: oldHTML remains while the new worker activates. A second explicit
reload retrieves exact currentHTML with tested storage/cache preserved, but a
requiredJS request hit the local bridge's10second timeout before hydration.
Full route recovery remains UNVERIFIED; no forced navigation/cache clearing.
Details: returning-worker-20260915/continuation.json. Preview-only release approval
is requested separately; a transport recovery is not M17 or deployment approval.
Source-archive submission helper is independently reviewed and27fixture tests pass
in4.66s. It validates the existing compressed parts, uploads binary bytes without
restaging/repacking, then creates exactly one deployment with reports disabled.
Fresh scratch containment and API error-response regressions are covered. Actual
preview request is recorded in source-package-20260915/preview-request-plan.json;
it was prepared without network calls. Approval, account admission, credentials,
an owned deadline, remote READY and browser acceptance remain unexecuted gates.
This is deploy tooling, not a deployed product or completed T27/T28.
15September scope confirmation: the active goal includes ALL remaining build and
ship tasks, not just Supabase setup. Report HTTP/retry and private cleanup are
implemented with independent review and daily scheduling, then resident activation, moderator access,
retention/failure acceptance and the exact release/deployment path. Do not close
the goal at an implementation checkpoint. Protected-data processing and actual
physical-device participation still need their specific gates.
Owner policy15September: use30-day report retention, not90days; private reports
without resident accounts/contact/photos, weekly owner review and fail-closed
intake on unhealthy cleanup or limits. The 30-day expiry migration is applied and
database-tested; daily cleanup is activated after actual scheduler acceptance. Resident and
operational acceptance remain unfinished; intake is disabled.
Cloudflare rejected. Weekly metadata-only GitHub checks and one issue approved;
real scheduler active with verified issue delivery and cross-run journal recovery.
Repository owner operates issue34. Owner uses desktop Chrome with a resized
viewport; physical-phone participation was not established by that answer.
Tentative generic assent is not an exact tested release identity. Reporting still
uses the approved Supabase Free provider and dedicated sgshiok project
ztjilsfgoephcdcsgcks, verified15September with disabled private storage installed.
Stop all use of sgbuslaobu, selected in error. Service/privacy
acceptance remain open. Do not repeat the provider-choice question. T19/T21 retain their data
budget gates. Do not repeat failed browser work merely for PASS.
The full product goal remains unchanged; a limited release is not completion.
OneMap route/search share a 10s server
deadline across auth/retry/body, caller cancellation and late-token protection.
Popups show identity only. The saved Bayfront Exit E marker/deep link resolves
without preview. Bounded018956 coverage is6saved +55unstored =61stop/exit markers.
Report validation and monitor delivery contracts are implemented and tested, not
live reporting. Weekly scheduler is active; T23 and the new weekly-metadata evidence
record two actual runs, with natural cron execution still unobserved.
LOCALLY_VERIFIED: walk-only inspector. Two tabs (MRT/LRT exits, Bus stops), shortest
usable saved walk selected automatically, no Suggested/comparison/About data,
automatic zoom-bounded night lighting, bounded explicit preview recovery.
Current QA: qa/revamp-r1/weekly-metadata-20260914 (approved scheduler implementation);
latest qa/revamp-r1/report-storage-20260914 (installed private, disabled report storage;
116focused/isolated tests across3files +42guards,14PostgreSQL rollback groups);
retained qa/revamp-r1/legacy-preservation-20260914 (failed bounded reload attempt);
retained qa/revamp-r1/maintenance-runner-20260913 (inactive integrated runner);
retained qa/revamp-r1/report-lifecycle-20260913 (local report lifecycle);
retained qa/revamp-r1/legacy-command-20260913 (old-client timing, NOT accepted);
retained qa/revamp-r1/legacy-reload-20260913 (two failed attempts);
retained qa/revamp-r1/selection-recovery-20260913 (retry and keyboard acceptance);
retained production-worker-20260913, native-zoom-20260913 and notice-inspection-20260913.
Build l7V5uOArXwdDrUIe3Wc2s retained: http://127.0.0.1:4420/. Current1990/73
isolated web tests and42dependency guards pass; TypeScript passes.45new lifecycle
tests add to1945; new local module is not imported by app. No build/browser rerun.
Earlier UI work added14recovery cases
and1segmented-focus CSS contract:1930+14+1=1945. Focused193/4 before CSS and47/1
after CSS pass; the final isolated suite covers all changed sources together.
Maintenance follow-up:1012existing+27runner=1039focused tests in13files pass;
runner/checker/journal/acknowledgement integrate with synthetic provider responses.
Integrity passes. This is not the full Python project suite or service activation.
Native page-zoom treatment:56checks/9captures at200% and17checks/2captures for
default-reset at100%; all11final captures parent-inspected. Reset now focuses the
surviving postal heading; Back to walk scrolls its summary focus into view.
The earlier42green checks missed clipped post-Back focus; that evidence and the
failed reset/default-setup attempts remain recorded. This is not a same-document
zoom shortcut test, screen-reader, physical-phone or speed acceptance. Current
follow-up completes four-metric reading and keyboard camera at native200%:
20checks/15captures pass. First9/10attempt remains failed; independent screenshot
review found clipped MRT/Bus focus rings, now inset inside their container.
Retry selection/map focus transfers synchronously before the control disappears.
Actual production is identified; current-release SW/returning-client
acceptance, complete runtime retention and exact deployment remain open.
Reload follow-up:15offline harness tests pass. First captured-old/current browser
showed the current route but failed its HTML proof and a background command.
The independently preflight-reviewed corrected run timed out in old-page
Runtime.evaluate after writing a screenshot, before release switch/Reload.
Both attempts remain failures; no third replay or application cache-policy change.
Next: command-specific request/result timing, then a separately reviewed replay.
No hardware-only cause, current-app regression or returning-client PASS inferred.
Command follow-up:8new offline tests; one diagnostic stopped at preservation
setup. Command25 timed out10011ms, late reply10962ms after dispatch; reply payload
was discarded, so setup success is unknown. Browser26 replied1494ms. No release
switch; no connection-loss or hardware cause claim. Two images inspected.
Retired only superseded4418 helpers; current4420/shared4340 remain healthy.
T14 lifecycle guards are committed at e6113cf. T23 check/delivery/resume integration
passes27focused cases and1039broader maintenance cases/13files; integrity passes.
Weekly activation and readback are now verified. The next product
milestone is real core-walk device/release acceptance, not another isolated helper.
14 September checkpoint: one reviewed, bounded legacy/current attempt failed
before the release switch. Old-page screenshot after-check command27 timed out
at10,000ms; its late reply arrived20,849ms after dispatch and was discarded.
Browser.getVersion also timed out. No preservation step or Reload was reached.
One old-page PNG is inspected but lacks its completed after-bracket; it shows
partial tiles and is not current-app, selected-route or migration acceptance.
Supervisor53.820s, driver47.748s, forced owned-Chrome cleanup verified.
The harness now permits only exact browser-received current HTML to replace the
old canonical cached HTML; all other cache/storage entries remain strict.
24new+23retained=47offline checks pass. This path was not reached in the browser.
We rejected our added zero-page-in gate as unsupported, preserved that failed
preflight and used the established1GiB rule without resampling. Runtime memory
was4076.171875MiB; neither memory alone nor page-ins explain the timeout.
No further browser replay in this checkpoint. Another diagnostic needs a concrete
reason and a bounded preflight; physical-device acceptance needs a real session.
Separately, an owner may approve a limited release with documented risks. That
decision does not pass any outstanding test. Raising the timeout or declaring
the current app defective is not justified by this failed old-page attempt.
Previews4414/4416/4418 are superseded; earlier390x844/four-size checks were not rerun here.
Comparison T08-T11 is RETIRED, not an acceptance blocker. Historical outcomes
below describe earlier work, not instructions to restore it. Existing saved
shortlists are not read, written or deleted by Home. Technical evidence moves
to GitHub documentation, not another in-app disclosure.
Authoritative design: ARCHITECTURE.md
Decisions: ARCHITECTURE-DECISIONS.md
Test catalogue: qa/SHIOK-acceptance-tests.md
The live product is not the full agreed service. A tested postal walk viewer is
one slice, not completion of private reporting or maintenance.
Historical handbacks below do not override the current backlog in this section.

## Product outcomes
1. Inspect: see the actual walk to nearby transit, how much is covered, and where
   the uncovered stretches are. No live weather or promise of staying dry.
2. Focus: one postal and one clearly identified saved walk. The owner retired
   multi-home comparison; it is not a goal or a release requirement.
3. Improve: privately report an incorrect map or a stretch that needs shelter,
   with an actual receipt and owner moderation.
4. Stay current: check government source updates, review reports, validate releases
   and show honest dates. Slow source publication does not excuse our own backlog.

## Current backlog, in execution order
| ID | Work and current state | Done means | Cost / gate |
| --- | --- | --- | --- |
| P0.1 | DONE locally: map mounted from plain `/`; empty selection is idle, not a geometry error. Prior checks missed this entry point. | Current production build: root, typed postal, shared URL and normal worker-controlled revisit render correctly. Evidence: qa/revamp-r1/map-first-home-20260908/summary.json. Existing selected-route retry regressions remain green. | Frontend, zero pipeline; not deployed. |
| P0.2 | DONE locally, revised by owner: SHIOK top left, search below, equal-width result below search; no About data dock (owner revision 13 September). | Narrow/mobile and desktop browser checks pass; stack measured as top padding on narrow screens and left padding on desktop. Required attribution remains visible. 242 isolated tests pass. Evidence: qa/revamp-r1/left-stack-20260908/summary.json. | Frontend, zero pipeline; no deployment invoked. |
| P0.3 | PARTIAL: current preview/build identity is in STATE; same-build revisits and visited-walk outage recovery have evidence. Automatic old-release upgrade, physical-phone acceptance and representative latency remain open. | Stable documented preview; service-worker-enabled revisit/update smoke; stale assets, worker/CSP errors and retry surfaced. No blank screen accepted from route-only tests. | Frontend/operations, zero pipeline; production publish separately approved. |
| P1.1 | DONE locally through T04-T07: bounded published choices, consistent selected metrics/geometry, and mapped exposed-section exploration. | Shortest shown and most-covered eligible published options, clear distance/coverage trade-offs, correct alternate metrics and explicit unavailable cases. Do not imply all stops were evaluated or fragments are complete logical gaps. | Frontend using existing artifacts; no new candidate computation or deployment. |
| P1.2 | RETIRED by owner 2026-09-13: comparison UI, persistence loading and shared-view entry points. | Home does not mount comparison or touch its storage. Existing data is preserved; historical helper tests are not current product acceptance. | No reactivation without a new owner request. |
| P1.3 | Reports are NOT a functioning service. Current tools can prepare/copy a draft, not durably submit it. | Concrete $0 storage/moderation proposal, retention/abuse policy, owner access; then two report types, bounded map location/segment, durable receipt, pending/accepted/rejected/duplicate states. | Proposal is free. Provider/infrastructure decision before submission implementation. No agency submission. |
| P2.1 | Full walk coverage remains incomplete; score coverage and route coverage are different. | Read-only gap register by postal/transit category and cause: absent address, route disconnection, selection limit, missing geometry/export, missing score. Name affected inputs and existing evidence before proposing fixes. | Read-only analysis, zero scoring/export; do not rerun settled coordinate/provenance work. |
| P2.2 | Resolve approved data gaps and source freshness, not an indiscriminate full rescore. | Versioned input/output plan, subset pilot with fixed/marginal cost, field comparisons, changed-record report, rollback and explicit release decision. | No processing authorized by this plan. Export/full rescore budget must be measured and approved. Never touch locked weights or mutate old payloads. |
| P2.3 | Maintenance is not an owned end-to-end loop. Existing source-age snapshots and scripts are not proof of scheduled completion. | Assign check/review cadence, source metadata checks, report moderation queue, honest last-check/source/release dates, failure notice and a low-cost runbook. | Mostly free operations/docs; data refresh separately gated. |
| P3.1 | Product acceptance has not happened. Browser regressions are not user research. | Observe intended users inspect a walk and, after T18, file a report; resolve actual task blockers and accessibility issues. | Zero pipeline; a few owner/recruited-user sessions. |
| P3.2 | Production release is not implied by pushing main. | Approve exact frontend/artifact version; test service-worker-on returning users, local and live data identity, rollback and free-tier request budget; explicitly deploy and smoke-test. | Deployment requires owner approval. Existing bundle stays unchanged unless separately approved. |
| Later | Arbitrary origin/destination, bus-model changes and expanded coverage. | Define candidate/routing policy and budget from the initial service's usage and gaps. | Separate design/compute approval; not silently included in current UI work. |

## What is usable already
- Postal-only lookup, selected-route metrics, gap inspection, published alternate
  selection, partial failure/retry and responsive map layout have regression evidence.
- Source updates no longer rewrite unchanged route data for every optional layer.
- Versioned data and existing test fixtures are preserved. No newly computed data
  or complete-coverage claim follows from the frontend changes.

## Why it is not there yet
The first interaction failed the map-first premise, secondary technical copy was
in the main journey, and real reporting remains unfinished. Comparison has been retired by the owner. Verification has consumed iterations without delivering those
outcomes. Move through the backlog above; do not reopen closed provenance work as
a substitute for product delivery. Numerical speed improvement is still unproven,
but it is not a reason to prevent all feature work that uses the current data.

## Executable tickets (2026-09-08)

These tickets expand the backlog above; they do not mark unbuilt work complete.
Owner: Codex executes all agent work directly. Owner-only actions are explicit.
Layout baseline: f5896f5, the owner-requested top-left layout revision. Core walk
through T07 is pushed at ab671dc; STATE records the current tested preview.
The layout revision is complete locally, not a prerequisite to reimplement the shell.
The subsequent all-tasks goal authorizes independent subagent verification with
disjoint file scopes; the parent alone commits. No framework rewrite or new scoring model.

### How to execute this list
- Start with the current walk-only UX slice and T01/T04-T07; T08-T11 are retired. T02 is a bounded diagnostic/fix task,
  not permission to spend another phase exclusively measuring. T03 can follow
  T01; T12, T19 and T22 can proceed without waiting for feature dependencies.
- Keep only one implementation ticket in progress. Finish its tests, evidence,
  coherent commit and push to main before taking the next startable ticket.
- IN_PROGRESS names the one currently owned implementation. READY means no dependency is pending, not completed. WAIT_DEPS means finish
  the listed tickets first. OWNER means only the user can clear that gate.
- PARTIAL means reviewed progress is pushed but an acceptance condition remains;
  it never satisfies a dependent ticket that requires the whole task.
- A gated ticket blocks only its dependent work. Continue unrelated free work;
  ask the owner only for an actual decision, credential/account or physical action.
- Every task below is zero pipeline cost except T21, which is NOT authorized.
  Zero pipeline does not mean zero engineering effort or unlimited hosted usage.
- Use C:\sgSHIOK2026 exclusively; absolute write paths; preserve locked weights,
  frozen inputs, protected outputs, and every existing verification line.
  Do not use build scripts that prepare/mutate protected data, install dependencies,
  migrate storage, or deploy under the label of a frontend task.
- Sizes S/M/L mean roughly one narrow edit, a focused vertical slice, or several
  focused slices. They are not wall-clock estimates on this loaded machine.
  Split an L task at its stated contract/UI boundary if it cannot be verified in
  one session; no speculative estimate authorizes a long run.

### Common completion contract
Tests are written with the change, not as a final separate phase. Reuse the real
reduced fixtures and their source-hash provenance. Add clearly labelled synthetic
failure/storage/transport fixtures where needed; do not invent published data.
Run focused behavioural tests, then the isolated suite at the completed feature
boundary: `node web/scripts/test-without-production-data.mjs --reporter=dot`.
New test files must be staged
before that runner so its tracked-source snapshot includes them. Existing tests
must remain green with production-data access denied; explain count changes.
Run installed TypeScript and `python scripts/check_repo_integrity.py` as relevant.
UI changes require a direct Next production build (bypass package data preparation),
one real-browser session with service workers enabled, and inspected screenshots
at 1440x950, 390x844, 390x667 and 320x667. Match current route features to captures.
Do not mistake viewport emulation for a phone or tests for user acceptance.
Append outcomes, failures, limitations, FINDINGS and DISAGREEMENTS to existing
verification evidence. Update this ticket's status, test mapping and STATE; commit
with a conventional prefix and push main. Never rewrite prior evidence/history.
No ticket is DONE merely because a document, mock, passing count or button exists.

### [ ] T01: Make cached-release upgrades safe
- Status: PARTIAL. Size: M. Parent: P0.3.
- Retained-current acceptance2026-09-12: controlled local M17 sequence now passes27checks/7inspected captures with current156-source build uvi18B-a0b6Sit2hVCydw. Old A retains exact Document/postal after B worker activation and first uncached old-module fetch, real fallback200/39556byte hash verified,4features at4sizes. Ordinary navigation renders B desktop/mobile;4cached data samples and2sentinels unchanged. First15pass/1transitional resize-capture failure preserved;11contracts validate corrected3sample/bounded screenshot barrier. QA servers/browser stopped. This closes the previously failing retained-A plus current-B sequence; real release identity, old-runtime security, other-platform scope remain separate, not new permission to deploy. No repeat of this local sequence merely for PASS. Evidence: qa/revamp-r1/retained-current-20260912/summary.json.
- Depends on: none.
- Scope: `web/public/sw.js`, `web/lib/service-worker-cache.ts`, `web/lib/__tests__/deployment.test.ts`; new behavioural worker tests and fresh QA browser captures.
- Do: reproduce build A -> B on the SAME local origin/profile without clearing caches. Inspect shell/asset version handling and registration failure retry. Fix only demonstrated stale-shell, cross-cache deletion or chunk-recovery defects; preserve immutable versioned data caching and avoid reload loops.
- Tests/done: M16-M17, O06/O08. Root and shared postal work after upgrade and simulated unavailable old chunks; unrelated origin caches survive; registration failure is retryable; navigation does not add polling. Screenshot B's real selected route. A test-only build copy must exclude protected payloads and use existing dependencies, never move them.
- Gate: FREE. Local two-build test only; no deployment or protected-data rebuild.
- Progress: 2026-09-08 cache/header/registration fixes pass 289 isolated tests / 34 files, TypeScript and integrity. After explicit worker update, B renders four current features at all four sizes; 12 A JS URLs are absent and foreign/future cache contents survive. Automatic activation was not observed within 90 seconds. Origin outage preserved HTML but the artifact reader rejected missing gzip probes before using cached plain JSON. T02 now has that concrete recovery defect to fix; automatic legacy-transition acceptance remains open. Evidence: `qa/revamp-r1/cached-release-20260908/summary.json`.
- Startup follow-up 2026-09-09:358 isolated tests/37 files and real held-worker browser acceptance pass. A30-second component-startup deadline preserves walk details and offers explicit Reload page; real in-page remount failed because the library retains its worker. Reload created a new Document and worker200 at the same postal/build, then four current route features at all four sizes. Recoverable tile failures keep partial-map retry. Outer lazy-component chunks and automatic legacy-client transition remain open; this does not close T01. Evidence: `qa/revamp-r1/map-startup-20260909/summary.json`.
- Download follow-up 2026-09-09: outer component download now has a terminal deadline/error boundary, safe preload hints and stage-specific inner failures. Plain/shared entry requests the existing optional cache bootstrap. Independent review corrected wall-clock elapsed timing. Final1441/56 isolated tests, TypeScript/build/integrity and11 anchors pass. Browser attempt1 proves held-chunk timeout, usable walk text, ignored late completion and explicit Reload to the same route; attempt3 passes both actual rejected implementation imports. Attempt1's later capture drift and attempt2's rejected-HTTP-body tracking error remain preserved, not relabeled passes. Twelve captures inspected at390x844. These fault runs bypass SW/cache and do not close automatic legacy-upgrade/M17 or representative performance. Evidence: `qa/revamp-r1/map-download-recovery-20260909/summary.json`.

- Automatic-upgrade follow-up 2026-09-09: one same-origin/profile Chromium run with pinned A/B workers and cache enabled passes27/27 checks. First return remains A; the pinned B worker controls that page after1.405s, then ordinary navigation loads B-only HTML with four current route features. Four captures inspected.6 cached data and12 old JS entries plus both sentinels survive; B origin returns404 for all12 old JS URLs.1441/56 isolated tests, TypeScript/integrity and11anchors pass. T01 remains PARTIAL: first-return A map did not finish before navigation, retained-old-tab uncached lazy loading and deployed/other-browser scope are not proven. Evidence: `qa/revamp-r1/automatic-upgrade-20260909/summary.json` and `review-qualification.json`.
- Retained-tab follow-up 2026-09-10: M17 is now a demonstrated FAIL in a controlled local legacy-A/current-B rehearsal, not an untested assumption. An exact never-requested/cached A map chunk first reaches B after worker activation and returns real404 through the SW. A loses its walk view to the global fallback; that fallback's empty GET Reload drops the postal. Final browser18pass+2fail=20checks;7captures parent-inspected. Separate native re-search restores4features at4sizes, not preserved-selection recovery. Both sentinels and4sampled cached data bodies survive.102focused tests/3files and integrity pass;144websource/11anchor identities unchanged. No app edits, build, install, pipeline or deploy. Evidence: `qa/revamp-r1/retained-tab-20260910/summary.json`; prior setup/partial failures preserved.
- Next FREE implementation: design fixture-tested retention of verified previous immutable frontend chunks in release preparation, rejecting same-path/different-byte conflicts and bounding retained generations/bytes. Identify the actual previous release before any real staging. A future global fallback should preserve postal/share URL on Reload, but cannot repair already-loaded legacy code. Do not force worker-driven navigation that could discard report drafts. Keep T01/T27 gated until the retained-tab case is accepted; local A is not newly proven production identity. No repeated browser run merely to seek a pass.
- Retention implementation 2026-09-10: pinned archive capture/staging, fallback-only old URLs and pre/post-build conflict guards landed with166 targeted Python tests and1744/64 isolated web tests, TypeScript/build/integrity.29 captured runtime files=5786770bytes; no data copied. Retained A keeps the exact Document/postal and4features at4sizes, but the later B navigation hits map-startup timeout: browserexit1,15 checks passed before timeout, not fullM17. Separate global-error fixture passes7checks and preserves query/hash on native Reload.9captures parent-inspected; peer quota prevents independent acceptance. All failed attempts retained. T01 stays PARTIAL; next free diagnostic needs current-B worker/style/tile lifecycle and failure capture, not blind repetition. Real old-release identity/security, T25 and T27/T28 remain gated. Evidence: `qa/revamp-r1/frontend-retention-20260910/summary.json`.
- Basemap follow-up 2026-09-10: controlled delayed OneMap requests exposed a real dependency bug: initial MapLibre load waited for rasters, and route submission waited for load. The renderer now starts with local background/worker sources before attaching the unchanged basemap below all overlays. Its separate30-second tile deadline keeps the map/route; recovery clears only its own timeout. Worker/generic/selected-route failures retain their owners.93focused and1755/64 isolated web tests, TypeScript/build/integrity pass;149sources match tested/built bytes and11anchors match. Corrected browser replay passes14checks/9inspected screenshots: route before tiles, timeout survival, actual tile recovery without document/selection reset,4viewports, ordinary navigation and a real held-worker failure. Initial baseline/treatment harness assertions remain recorded as failures, not passes;14images inspected in total. T01 current-build startup slice accepted by parent, not independent review or representative speed measurement. Retained-A was not replayed with this change; real-release identity/security/T25/T27/T28 remain gated. Evidence: `qa/revamp-r1/basemap-startup-20260910/summary.json`.

- Production retained-client path audit 2026-10-11: the pinned prior page chunk exists under public/_retained and the staged Next routes manifest includes the fallback rewrite. On production, the original /_next/static/... URL returned 404 while the direct /_retained/_next/static/... URL returned 200. Retained bytes exist, but the deployed fallback route does not serve them; T01 remains open. No production config changed. Evidence: qa/frontend-assets/active-production-20261011-dpl_23q7z37TL8w4azb1kCJG22jq9GDW/frontend-assets.json and decisions.md.
- Worker recovery fix 2026-10-11: the service worker now retries a 404 under /_next/static/ through the matching /_retained/_next/static/ URL and stores successful recovery under the original URL. The new behavioral regression passed with the service-worker and deployment test files (106/106). This fixes the controlled-client retry path in source; production deploy and real retained-tab acceptance remain outstanding, so T01 stays PARTIAL.
- Corrected-candidate local acceptance 2026-10-11: captured production A HTML/worker/assets and the exact current candidate B passed 27/27 checks across 7 captures. The old A document remained controlled by B's worker; B's retained fallback served the exact old chunk (568,783 bytes, SHA256 `a7803c242e356b85fd28aaaade62b43dcf3bf410828aa03d7c1d6c2b545f5e3b`) at 390x844, 390x667, 320x667 and 1440x950. Ordinary B navigation passed desktop/mobile; sampled cache data/sentinels were unchanged; no denied requests or app exceptions; browser cleanup passed. This is local captured-A/candidate-B evidence, not deployed identity acceptance. Receipt: `qa/revamp-r1/t01-candidate-local-preflight-20261011/observed-Ssxnkk/browser.json`.
### [ ] T02: Reduce the next measured loading bottleneck
- Status: PARTIAL. Size: M. Parent: P0.3.
- Settled-geometry fix2026-09-12: first selection includes already-completed geometry; identical final geometry no longer republishes primary. New test failed2updates vs1 before fix.1788/65 isolated tests+42guards,types/integrity/build pass.3new cases ready/missing/rejected; existing pending/stale cases pass. Built mobile cold/warm3checks/2inspected captures4features; warm route source receives1populated write versus2previously. No latency improvement claim under measured near100%CPU/paging; stop repeated profiles. Preview4374serves new build2aYxZG6C5VyvZ5pQfNOkD. Evidence: qa/revamp-r1/settled-geometry-20260912/summary.json. Representative/M12 acceptance remains open.
- Unpaused pair2026-09-12: cold/warm text3798.8/1675.9ms and current-route7559/2125.7ms, inspected captures4features both. Source writes11/23; warm selected route includes empty then key2 then key3. Geometry body finishes before score both times, but loadSelection first publishes geom:null. Next candidate: coalesce settled geometry without waiting on pending geometry.5native tests pass. Rawexit1/10canceled-tile errors preserved; paging counter escaping failed, unknown paging, no representative acceptance/speedup. Driver corrected with prelaunch gate, not rerun. Evidence: qa/revamp-r1/loading-profile-20260912/summary.json.
- Clock attribution2026-09-12: preserved actual-worker trace has three essential gzip404 fallbacks, but geometry headers7.811ms and response event1271.907ms are different clocks. Five native tests verify session isolation, missing timing and unclamped deltas. Do not label event duration server time, sum overlapping intervals, or claim saved latency. Next: one unpaused cold/warm profile with host sampling and application stages; no more timing conclusions from the worker-paused trace. Evidence: qa/revamp-r1/loading-clock-20260912/summary.json.
- Depends on: none.
- Scope: existing loading-diagnosis/source-separation QA harnesses; `web/lib/data.ts`, `web/components/route-evidence-map.tsx` only when attribution supports an edit.
- Do: one bounded cold/warm profile with stage timestamps, transfer counts and route writes; isolate essential map/score/geometry from optional requests. Select ONE evidenced bottleneck, regression-test and fix it. Stop profiling if host pressure prevents attribution; keep feature work moving. Do not close unrelated apps or assert hardware-only causation.
- Tests/done: M08-M13. Optional controls do not resubmit unchanged route sources; essential reads deduplicate; old/new build identities and cache definitions recorded. Report any observed latency change with limitations, or explicitly no measured improvement. M12 numerical acceptance remains provisional until a defensible profile is reviewed.
- Gate: FREE. No heavy repeated builds/baselines by default; no pipeline or representative-phone claim.
- First implementation target: T01's origin-outage report identifies a 503 compressed-format probe preventing cached plain score/geometry reads. Add bounded cache-only alternate-format recovery without masking decode failures or adding an uncached retry on 5xx. Keep any latency/automatic-upgrade claim separate.
- Progress 2026-09-09: that reader fix is implemented and independently reviewed. 318 isolated tests/35 files, TypeScript/build/integrity and 11 source anchors pass. Browser transport recovers cached score/geometry after gzip503. Final online mobile view has four selected features. Origin-outage map is not accepted: proxy records the excluded MapLibre worker returning503, and final capture exhausted its deadline. Address worker availability and pre-load error recovery under T01; no measured speedup or M12 acceptance is claimed. Evidence: `qa/revamp-r1/data-cache-recovery-20260909/summary.json`.
- Follow-up 2026-09-09: worker caching now passes the visited-walk origin-outage case. Both modules are in CacheStorage; four rendered features and all four metrics survive, with inspected byte-identical screenshots. 333 tests/35 files and actual immutable module headers pass. This supersedes only the outage failure above, not automatic legacy-upgrade, pre-load failure or M12 acceptance. Evidence: `qa/revamp-r1/worker-cache-20260909/summary.json`.

- Production data-read observation 2026-10-11: postal 018956 issued four 404s: three gzip-first probes (prefix index, geometry shard, score partition) then plain-JSON fallback, plus one optional transit H3 shard with no plain variant. The selected walk reached map-ready; no JS exceptions or API calls. This is a bounded T02 lead, not a measured speedup or representative-phone profile. Receipt: qa/revamp-r1/post-rescore-20261001/phase4_production_404_diagnostic_20261011.json.
- Live cold/warm baseline 2026-10-11: one 390x844 headless-Chrome pair on the Phase 4 production alias, service worker bypassed. Route visibility was recorded at 7.348s cold / 2.428s warm with four selected features. The three required .json.gz misses fell back to plain JSON served with Brotli; the optional transit H3 cell had zero POIs and its missing shard is treated as empty. Host CPU was at least 90% in 10/11 samples, and a worker timing query lost its CDP session. Treat the stage times as diagnostic only; this does not meet M12 or claim a speed improvement. The T02 source fix is not deployed. Evidence: qa/revamp-r1/loading-profile-production-20261011-01/analysis.json and its linked raw captures.
- Source fix 2026-10-11: production checks show plain score-prefix, score-shard and geometry-shard URLs return gzip-encoded 200s, while their `.json.gz` URLs return 404. One direct HTTP sample measured the 404s at 2,277 bytes/53-78 ms TTFB and plain responses at 4,278/325,246/6,101 bytes. The reader now requests those plain paths directly; it keeps `.gz` for guaranteed compressed metadata/prefix shards and compressed-only transit shards. Focused data suites pass 29/29, the full web suite passes 3,357/3,357, and TypeScript passes. This removes the failed probes without changing bundle files; T02 remains PARTIAL pending a deployed cold/warm browser profile and M12 review. No page-level latency improvement is claimed.
- Corrected-candidate transport trace 2026-10-11: in the ordinary candidate-B navigation captured by the T01 local run, the score-prefix, score-shard and geometry-shard plain JSON requests each returned 200, with no `.json.gz` probes for those three paths. Expected compressed postal/transit paths remained; one optional transit H3 request returned 404 for an empty cell. This is local request-path evidence, not a deployed cold/warm profile, M12 acceptance, or a latency claim. Evidence: `qa/revamp-r1/t01-candidate-local-preflight-20261011/observed-Ssxnkk/browser.json`.
### [x] T03: Give failures a useful, privacy-safe diagnostic
- Status: DONE (failure snapshot, recovery ownership, manual fallback; not all T25/browser-platform acceptance). Size: S. Parent: P0.3.
- Depends on: T01's landed typed startup/failure and recovery interfaces, not completion of every cache-upgrade acceptance case.
- Design review 2026-09-09: use one allowlisted failure snapshot, not an event history. Never include postal/shard names, URLs, raw messages/stacks, geometry, report drafts, storage or user-agent. Keep app-build ID null until explicitly injected at compile time; pinned bundle ID is not a downloaded/verified manifest and custom data-base overrides make it unknown. Preserve map-global failures across selection changes; reject stale selection/retry completions. Copy only on activation with an accessible manual fallback and stale-copy feedback guard. No telemetry upload.
- Scope: `web/app/page.tsx`, map adapter, artifact readers, new small diagnostic helper/tests only if existing helpers cannot serve it.
- Do: verify loading/error stages and retry first. Add explicit Copy diagnostics to failure details where needed: build/artifact version, failed stage, sanitized error/status and timings. No successful-load banner, constant progress prose or remote analytics.
- Tests/done: M04-M07/M18. Offline, missing worker, tile failure and geometry failure identify the right stage; useful result remains. Copied data excludes query strings, postal history, report notes, tokens and credentials. Retry cannot restore stale selection.
- Gate: FREE. No telemetry provider or hidden upload.
- Accepted 2026-09-09: final build zXWH1w55JpwXIVpwqOzTO, 1607 tests/60 files isolated from production data, TypeScript and integrity; 98 browser assertions and nine captures cover geometry/score/worker download failures, safe explicit copying and recovery. Browser clipboard is deliberately denied, SW/cache bypassed, one published postal/emulated viewports. Native successful clipboard, full-overlay focus, cache upgrades and representative latency are not established by this receipt. Earlier clipped controls, clock interference and failure-severity regression were corrected, not silently discarded. Evidence: `qa/revamp-r1/failure-diagnostics-20260909/summary.json`. Next free work is T30.

### [x] T04: Define the usable published transit-option contract
- Status: DONE (normalizer contract, not picker integration). Size: M (contract plus shared validation). Parent: P1.1.
- Depends on: none.
- Scope: inspect `web/lib/nearest-transit.ts`, `web/lib/types.ts` and `selectionForChosenStop`; add `web/lib/published-transit-options.ts` with real-fixture and synthetic-boundary tests, contract and decisions. No picker/ranking wiring in this ticket.
- Do: enumerate what the existing fixtures and candidate shards actually supply: routed geometry, routed distance, shelter metric, gaps, category and provenance. Define eligibility and a bounded list policy from those fields. Distinguish published candidates, straight-line-only POIs and live previews. Propose a maximum of three useful choices per category; record deterministic ordering before coding it.
- Tests/done: W02-W08/W12-W13. A contract table and executable fixture cases demonstrate every eligible/missing case. No nearest WALK claim based solely on straight-line distance and no best-shelter claim for missing coverage. The bound limits displayed evidence, not an assertion that all stops were evaluated.
- Gate: FREE, read-only artifacts. Insufficient candidate evidence blocks only the unsupported option, not existing walks.
- Outcome 2026-09-09: pure shared normalizer preserves whole source representations, stable identity, separate metric/geometry/gap capabilities and unsupported-vs-conflicting evidence.328 behavioral +16 real-fixture tests pass;358 existing +344 new =702/39 isolated full suite, TypeScript/integrity and11 source identities pass. Parent retained a three-failure red regression before correcting the conflict branch; independent review approved. No ranking/page wiring or browser/coverage claim. Evidence: `qa/revamp-r1/published-options-20260909/summary.json`.

### [x] T05: Select useful options deterministically
- Status: DONE (pure selector; UI follows T06). Size: M. Parent: P1.1.
- Depends on: T04.
- Scope: `web/lib/nearest-transit.ts` or one focused selector module; candidate tests using reduced real fixtures.
- Do: select nearest and most-covered eligible published options with stable ties and deduplication; retain the currently selected valid option. Keep MRT/LRT and bus categories separate. Extract a helper only where it will be shared by picker/comparison.
- Tests/done: W05-W08/W13. Same option winning both appears once; ties, partial metrics, unknown IDs and empty categories behave deterministically; original records and numerical values remain unchanged. No live request during sorting.
- Gate: FREE. No new candidate generation or scoring.
- Outcome 2026-09-09: selector consumes the normalized pool and returns at most three distinct choices in shortest/most-covered/current/default-fallback order. It preserves reset ownership, stable unrounded ties, category boundaries and missing capabilities.67 selector tests plus702 previous =769/40 isolated tests; TypeScript/integrity and11 anchors pass. The old POI helper's false no-candidate-evidence comment is corrected; no POI behavior change. Evidence: `qa/revamp-r1/published-options-20260909/choices-summary.json`. T06 integration is next, not already rendered.

### [x] T06: Ship the bounded transit-choice interaction
- Status: DONE. Size: M. Parent: P1.1.
- Depends on: T05.
- Scope: `web/components/transit-stop-picker.tsx` and its CSS, `web/app/page.tsx`, existing selection/URL handlers and behavioural tests.
- Do: present the bounded choices only when useful; show destination and routed distance/coverage trade-offs. Reuse the existing picker rather than creating a competing one. Update map, summary and URL atomically; distinguish an optional preview from published evidence and request it only on explicit selection.
- Tests/done: S05-S08, W05-W08/W10/W12, M11/M15. Keyboard selection, rapid A/B changes, failed preview, shared stop, one-option and no-option states pass. The top-left stack stays equal-width and the map remains visible at all required sizes.
- Gate: FREE. No automatic live-route fan-out or new backend.
- Outcome 2026-09-09: normalized picker, independent candidate summary/geometry and real-ID URL targets are integrated; original evidence survives category changes, delayed geometry/POIs and stale preview responses. Preview field/provenance defects and inherited unrouted/range assertions corrected explicitly.769+195=964 isolated tests/44 files, TypeScript, direct build, integrity and11 anchors pass.54 browser checks and8 inspected captures cover keyboard choice/reset, category, shared candidate and4sizes; actual built/tested sources match. Text-cell and category-button bounds were added after visual review caught failures that page overflow checks missed. Evidence: `qa/revamp-r1/published-interaction-20260909/summary.json`. No performance, all-postal, pipeline or deployment claim. T07 legacy gap details remain open.

### [x] T07: Complete the uncovered-stretch journey
- Status: DONE. Size: S. Parent: P1.1.
- Depends on: T06.
- Scope: `web/components/walk-summary.tsx`, gap controls in `web/app/page.tsx`, existing map focus adapter/tests.
- Do: make the path from four metrics to an actual uncovered stretch and back clear. Reuse existing gap highlighting; fix concrete interaction gaps only. Keep shortest-route gaps unavailable when that geometry lacks matching evidence.
- Tests/done: W01-W04/W09-W11/W13, M03/M10/M15, U01 preparation. Every metric and highlight belongs to the selected route; switching routes clears old focus; expand/close restores context; missing is not zero. No weather/dryness/safety guarantee.
- Gate: FREE. This completes an inspectable core walk, not an all-postal coverage claim.
- Outcome 2026-09-09: mapped-section disclosure selects exact validated fragment lines, preserves logical gap statistics, and returns to the whole walk. Stale selection, shortest/preview replacement, duplicate sections, pan preservation and async keyboard-focus removal are covered.964+33+39+17+10+2=1065 isolated tests/46files, TypeScript/build/integrity/11anchors pass. Final browser acceptance and8 inspected captures at4sizes pass; two earlier harness failures remain recorded. Evidence: `qa/revamp-r1/exposure-sections-20260909/summary.json`. No physical-device/performance, pipeline or deployment claim.

### [-] T08: Define a shared home-comparison row
- Status: RETIRED by owner 2026-09-13. Historical implementation and tests below are retained, not current acceptance scope.
- Depends on: T05.
- Scope: `web/components/walk-summary.tsx`, `web/lib/types.ts`, proposed `web/lib/comparison.ts` and tests.
- Do: reuse or extract the selected-walk metrics adapter for up to three postals, with bundle version, category, destination, distance, coverage, uncovered distance, longest gap and explicit availability. Preserve selected-route semantics and provenance; do not invent a score.
- Tests/done: C03-C04, W01/W02/W10/W13. Same fixture yields identical numbers in walk and comparison; absent gaps stay unavailable; a bus-only record is not silently substituted into an MRT comparison.
- Gate: FREE. No rank computation or new artifact.
- Policy: ADR-16 fixes the shared category's declared default sheltered walk. Same-category top default is permitted only if no category default is declared; unavailable defaults cannot silently become candidates. Comparison adds postals, not inspector candidate snapshots. Shared metrics preserve useful text without geometry and explicit missing capabilities.
- Outcome 2026-09-09: declared-source pinning and shared walkMetrics are implemented. Review found a partial-geometry metric-conflict bypass; comparison now checks independently validated sources within the established identity group, without changing picker semantics.44 real-fixture/boundary tests plus1065 previous =1109/47 isolated tests; TypeScript/build/integrity/11anchors pass.43 existing-walk browser regression checks and8 inspected captures protect extraction compatibility, not a new comparison UI. Evidence: `qa/revamp-r1/comparison-20260909/summary.json`.

### [-] T09: Build the shortlist state and persistence
- Status: RETIRED by owner 2026-09-13. Historical implementation and tests below are retained, not current acceptance scope.
- Depends on: T08.
- Scope: proposed `web/lib/comparison-state.ts`, existing storage helper patterns and focused reducer/storage tests.
- Do: add/remove up to three unique six-digit postals, one shared category and active column; version the local state. Keep only the minimum shortlist state, not browsing history or report drafts. Fetch through existing readers, only when needed.
- Tests/done: C02/C05/C06/C09. Duplicate/fourth entry, leading zeros, corrupt/old storage, denied quota, reload and removal pass; storage failure never breaks search. Stale responses cannot replace changed shortlist entries.
- Gate: FREE. Local only; no account or provider.
- Outcome 2026-09-09: strict versioned three-postal state, immutable transitions, owned-key storage adapters and delivery guard pass45 independent tests;1109+45=1154/48 isolated tests, TypeScript/integrity/11anchors pass. Sparse-array encoding and truthy-open defects were reproduced then fixed. No runtime/UI import changed. T10 must actually restore before writing, invalidate fresh tokens on lifecycle changes, suppress closed-view reads and gate active map ownership; helper tests do not establish that integration. Evidence: `qa/revamp-r1/comparison-state-20260909/summary.json`.

### [-] T10: Ship home comparison in the map-first UI
- Status: RETIRED by owner 2026-09-13. Historical implementation and tests below are retained, not current acceptance scope.
- Depends on: T09.
- Scope: proposed `web/components/home-comparison.tsx` and CSS, `web/app/page.tsx`, comparison browser/component tests.
- Do: contextual Add to comparison, explicit add/remove, common category and aligned evidence rows; focus one compared walk on the map without losing the shortlist. Use a compact accessible comparison view, not permanent cards covering the map. Keep the planning-area ranking secondary and distinct.
- Tests/done: C01-C04/C09, M03/M15. Two/three columns align, mobile can inspect every value and return to the route, partial failure affects only its column, and closed comparison triggers no shortlist data reads. No fabricated total ranking.
- Gate: FREE. No expansion of candidate/scoring inputs.
- Outcome 2026-09-09: pinned row/map resolver, bounded token-owning loader and explicit bottom comparison drawer are integrated. Independent review fixed an empty-reset storage write and shortest-only false map failure. Visual review added compact postal map-selection buttons, sticky headings and scroll padding for keyboard focus.1269/50 isolated tests, TypeScript/build/integrity/11anchors pass; final browser69 checks/11inspected captures at4sizes. One separate final-build cold start hit the existing map-startup timeout; it remains a T01/T02 finding, not erased by the later pass. C09 share-state agreement remains T11. Evidence: `qa/revamp-r1/comparison-ui-20260909/summary.json`.

### [-] T11: Share and restore a shortlist safely
- Status: RETIRED by owner 2026-09-13. Historical implementation and tests below are retained, not current acceptance scope.
- Depends on: T10.
- Scope: comparison state codec, existing URL handling in `web/app/page.tsx`, share controls/tests.
- Do: validate/version an explicit share URL; define URL-vs-storage precedence; preserve ordinary single-postal links. Disclose that the link contains chosen postals; clipboard failure offers an accessible fallback.
- Tests/done: S06-S07, C06-C09. Round-trip two/three postals/category; reject unknown, duplicate, oversized and malformed state; back/forward remains coherent. No private report, note, account token or history serialized; no automatic sharing.
- Gate: FREE. No server-side saved homes.
- Outcome 2026-09-09: strict versioned fragment, URL/local precedence, ephemeral shared edits, explicit Save/Use saved and independent stale-request invalidation. Native modal copy/fallback and explicit Tab wrapping preserve keyboard control.1382/53 isolated tests, TypeScript/build/integrity/11anchors pass. Final browser88 checks/12inspected captures at4sizes validates actual route visibility, storage/URL navigation, copy feedback and approved normal layout. Two390x844 resize captures contain transient raster blending; later captures are clear.667px shared tables require inner scrolling, not simultaneous display of all metrics. Initial harness failures and the real Tab-boundary failure remain recorded. Evidence: `qa/revamp-r1/comparison-sharing-20260909/summary.json`.

### [x] T12: Present a concrete $0 reporting proposal
- Status: DONE (proposal only). Size: S. Parent: P1.3.
- Depends on: none.
- Scope: existing ARCHITECTURE/ADR/decisions and report code inspection, not live provisioning.
- Do: compare feasible durable-storage options using current official limits at execution time. Recommend one with hard usage caps, owner access, location/note minimization, idempotency, spam protection, retention/deletion, backup and failure behaviour. Separate map corrections from shelter requests; no resident accounts or contact details.
- Tests/done: F01/F11-F13 design criteria. Written API/storage/auth boundaries, realistic cap assumptions, moderator workflow, required owner actions and a rejected-option rationale; explain honestly if $0 durability cannot be supported. No signup or speculative implementation under a chosen provider.
- Gate: FREE proposal only. Provider terms/limits must be checked, not assumed permanent.
- Outcome 2026-09-09: recommend Cloudflare Workers/D1/Turnstile/Access Free with quota-driven outages, private owner moderation and bounded retention. Access requires owner payment-method setup. Reviewed proposal, alternatives, source links, API/auth boundaries, limits and unresolved implementation tests: `qa/revamp-r1/report-service-proposal-20260908.json`. Active-store deletion differs from recovery-copy retention; retry and independent deletion-ledger requirements are explicit. T13 is unapproved; no service, provisioning or deployment is claimed.

### [ ] T13: Owner approves the reporting service boundary
- Status: OWNER. Size: S. Parent: P1.3.
- Current15September: dedicated sgshiok project ztjilsfgoephcdcsgcks supplied by
  owner and verified active in Singapore on Free. Project setup is complete;
  web/lib/report-project.json pins its identity and the only permitted origin.
  Do not ask for another project/PAT. Owner then chose30-day retention,
  private/no-account/contact/photo reports and weekly review, with unhealthy
  cleanup/limits pausing intake. Moderator access and operational acceptance
  remain; do not reopen the answered provider or retention questions.
- Correction2026-09-14: the agent wrongly treated the mentioned sgbuslaobu project
  as designated for SHIOK. Owner stopped its use and will create a dedicated
  project. No more remote access to the unrelated project; adapter denies it and
  the three old remote scripts abort before IO. Its disabled schema was not
  deleted; cleanup requires separate approval. Await the new project's identity,
  not another PAT. Reporting remains inactive; no correct SHIOK backend exists yet.
- Decision2026-09-14: Supabase Free approved for private resident reports;
  Cloudflare rejected. Provider selection is complete, not the whole ticket.
  CLI2.111.0 lists no SHIOK-named project and repository configuration contains
  no Supabase connection. Ask for the intended project name/dashboard URL only;
  do not infer a project from unrelated account resources or ask for secrets in chat.
  Existing privacy/cap/retention proposals are not automatically approved by a
  provider choice. No remote schema, project, resident data or paid plan created.
  ARCHITECTURE now specifies the Supabase implementation and verification order.
- Owner request2026-09-12: sent concrete asynchronous questions covering the current no-Cloudflare policy exception, proposed private payload/90day-or30day retention and7day recovery residue, caps, moderator/absence handling and backup/key owner. Official Access onboarding and D1 Free-limit behaviour rechecked. No answer, provisioning, paid plan, resident storage or activation assumed. T14-T18 remain gated pending the actual decision and required setup.
- Depends on: T12.
- Scope: approval recorded in decisions.md; owner account/credential setup only after explicit authorization.
- Do: obtain provider, privacy/retention, abuse-limit, access-control and moderation-cadence decisions. Identify exactly which account/secret or physical action the owner must supply.
- Tests/done: approved decision and usable least-privilege credentials via local secret storage; no secret committed. A missing approval leaves real submission disabled, with no false success.
- Gate: OWNER. Does not block T01-T11, T19-T20 or T22-T25.

### [ ] T14: Implement report validation and lifecycle contracts

- Checkpoint2026-09-13: local validation/body parsing34tests plus lifecycle45tests
  pass. Pending-only accepted/rejected/duplicate plans require reason, server
  moderator context and expected revision. Complete same-type acyclic target
  chains produce whole-read-set guards plus immutable state/audit output.
  79focused and1990/73isolated+42guards, TypeScript pass. Module is not an endpoint,
  authentication check, atomic database transaction or real server receipt.
  The32node bound applies to the supplied snapshot, not every future stored chain.
  T13 choices still govern final service contract and activation.
- Status: PARTIAL (local contracts implemented; real integration unproved). Size: M. Parent: P1.3.
- Depends on: T13.
- Scope: proposed `web/lib/reports.ts` and focused schema/lifecycle tests; existing feedback point/segment types.
- Do: validate report type, bounded Singapore point/segment, note limits, schema, request ID and bundle context. Define pending/accepted/rejected/duplicate transitions, server-owned fields and request identity. Never treat acceptance as proof a shelter exists.
- Tests/done: F01-F03/F05/F08-F10/F13. Invalid/nonfinite coordinates, oversized payload, injected markup, forbidden transitions and client-supplied moderation fields are rejected; both report types remain distinct.
- Gate: Approved infrastructure contract; zero pipeline.

### [ ] T15: Persist reports and issue truthful receipts
- Status: PARTIAL (dedicated storage and disabled-by-default HTTP endpoint implemented). Size: M. Parent: P1.3.
- Current15September follow-up: nine distinct-backend races plus actual outer
  statement cancellation pass. Duplicate/conflicting retries, quota contention,
  cleanup/retry ordering and expiry while blocked use actual applied function
  bodies in isolated schemas. This closes that concurrency slice, not resident
  activation or authenticated moderation. Prior rollback-only checkpoints below
  retain their original scope.
- Cleanup integration15September: V2 uses UUIDv7 request validity, exact720-hour
  expiry and post-lock UTC quota-date binding. Old V1 execution is revoked.
  476focused/6files,2387isolated/77files+42guards and TypeScript pass with source
  identity bound to the isolated snapshot. SQL acceptance is23cleanup groups;
  these are rollback scenarios, not concurrent sessions or resident activation.
- HTTP boundary15September: exact HTTPS origin/JSON, bounded8KiB wire parsing,
  one10s upload+storage deadline, no public reads or logs, server-only exact-project
  config and daily HMAC network buckets from trusted Vercel ingress. Per-instance
  attempt throttling also covers replay/conflict traffic; it is not a global
  request-cost guarantee. Generic provider503 now preserves commit uncertainty;
  only a bounded exact PT503 admission rejection proves no admission.
  Current308focused/5files and2219isolated/76files+42guards pass; source hashes
  match the isolated snapshot, TypeScript and41docs/integrity tests pass.
  No resident activation or frontend deployment is implied. Authentication, cleanup and
  distributed/concurrent acceptance remain required, not silently waived.
- Current15September: native migration20260914161526 applied on sgshiok; same SQL
  bytes, canonical filename aligned with the new project's history.14rollback
  groups pass. Actual HTTP publishableRPC401/privateSchema406/serviceDisabled503;
  zero reports and quota rows after probes. Exact-target transport restrictions
  are tested. No successful resident submission, moderation auth, concurrency,
  cleanup/retention implementation or production frontend deployment is claimed.
- Correction2026-09-14: the following checkpoint used the wrong project. It is
  historical test evidence, not a SHIOK deployment. Stop all access to that
  project; no cleanup/deletion is authorized. Owner will create SHIOK's project.
- Historical checkpoint2026-09-14: migration20260914085103 applied to the unrelated Free
  project after14PostgreSQL rollback test groups. New schema and service-only RPC;
  zero stored reports/quota rows, enabled=false, no policy/cleanup approval or
  allowed bundle. Existing transit definitions and previous migration preserved.
  Matching retry proof/content returns one receipt and one debit; mismatches,
  expired identities and four cap classes reject. RLS/role denial exercised on
  the actual database, not just mocked. Supabase advisor:3expected INFO no-policy
  notes for default-denied tables; no report WARN/ERROR.
  Server-only adapter uses8s total deadline, bounded receipt parsing, credential
  destination restriction and unknown-write-outcome recovery, with no auto retry.
  36transport +35validation +45lifecycle =116tests across3files pass in production-
  data-denied isolation;42dependency guards also pass. Fixed NUL mismatch and
  preserved failed experiments. No public route, HTTP Data API integration,
  authenticated moderation, real concurrent transactions or cleanup acceptance yet.
  Keep T15/T17/T18 open, not merely waiting on a provider choice.
- Depends on: T14.
- Integration obligation: serialize source and every traversed target existence/revision guard with the state/audit write; neverreuse receipt identities or reset revisions. Test concurrentA->B/B->A, deleted/changed terminal targets and changed intermediate revisions against the real adapter, not just the local Map fixture.
- Scope: proposed report API route and approved storage adapter, integration tests; no public data writes.
- Do: implement atomic idempotent submission, server receipt, private pending state, timeouts and initial abuse/cap enforcement. Deny public listing and unauthorized moderator access from the first implementation; minimize retained request metadata.
- Tests/done: F02-F07/F11. Same request retry creates at most one report; mismatched reused ID is rejected; quota/backend failure returns failure, not a receipt. Read/list and moderation access are denied without approved authorization. Failure recovery never copies notes into logs.
- Gate: T13 approval, local/test backend first. No production deployment implicit.

### [ ] T16: Ship the report composition and receipt flow
- Status: PARTIAL (composer and Home integration implemented behind a disabled release switch). Size: M. Parent: P1.3.
- Current15September follow-up: point/bounded-section selection, optional note,
  review, explicit Send/same-identity retry and confirmed receipt now use the real
  client transport. Original context is frozen; selection-specific callbacks,
  draft-loss prompts, same-page history preservation and focus are covered by
  handler/effect tests. Map padding measures the active panel, not its hidden
  predecessor. The public entry and feedback handler remain absent while the
  hard-disabled UI capability is false; server admission stays separately off.
  Standalone synthetic browser work recorded21 passing interaction/layout checks
  and8 visually inspected captures at4viewport sizes. Its overall runner failed
  cleanup; later exact-profile reconciliation found no browser and stopped the
  owned leftover driver. No whole-run browser PASS, integrated Home acceptance,
  physical-phone or real resident receipt is claimed. Cross-route SPA departures
  without cancelable Navigation API still need an app-level guard before activation.
  Parent verification:381focused/8files and2482production-data-denied isolated
  tests/78files plus42dependency guards; TypeScript and41docs/integrity pass.
  2387+65composer+30Home=2482;77+1testfile=78. Thirteen bound sources match the
  isolated snapshot. Existing recovery tests only adapt to the internal HomeView
  boundary; no new page exports or deleted assertions.
- Current request preparation uses a cryptographically random RFC9562 UUIDv7
  plus the independent retry proof. Saved-receipt IDs remain UUIDv4. Existing
  retry uncertainty is preserved; no automatic retry or replacement identity.
- Current15September: immutable in-memory request/32byteproof before firstPOST;
  duplicate clicks share one attempt, explicit retries preserve identity/content,
  receipt confirmation is bounded and no private state is automatically persisted.
  Independent review caught cumulative uncertainty lost after a rejected retry.
  Its predicted Origin:null browser failure was NOT reproduced: actual Chrome
  loopback sent correct Origin without Referer under both policies. The explicit
  empty-referrer/same-origin setting remains for spec consistency, not as proof
  of a reproduced Chrome defect.72client tests pass.
  Form, draft/navigation handling and real browser receipt acceptance remain.
- Depends on: T15.
- Scope: proposed report form component, existing feedback controls/map point tools, `web/app/page.tsx`, browser tests.
- Do: contextually choose mapping error or shelter request, mark a point/bounded stretch, enter an optional note, review and submit. Make draft vs sent unmistakable; preserve draft on recoverable error, show real receipt and clear sensitive state deliberately. No copied JSON masquerading as submission.
- Tests/done: F01-F06/F13, C08, M15. Keyboard/mobile map context, validation, offline/error/retry and duplicate click pass. No mandatory contact info; no private note in a share link or published evidence.
- Gate: T13 approval. End-to-end acceptance requires actual durable receipt, not only mocked success.

### [ ] T17: Build the private owner moderation queue
- Status: PARTIAL (private SQL, HTTP, owner sign-in and review screen implemented; live owner/session acceptance and activation remain). Size: M. Parent: P1.3.
- Latest15September: reviewer found accepting a report incorrectly disabled Next
  on a formerly full page. Three executable counterexamples cover first/last
  decision and expiry. The fix preserves the exact fetched scalarcursor across
  local row removal, including reconciliation, and clears it on failed/new queue
  loads and session reset.39focused console tests pass; final independent source
  review accepted. No deployment, live auth or reporting activation for this fix.
- 15September implementation: bounded private queue/context/decision RPCs, live
  allowlisted session checks, full duplicate-chain revision guards and source-scoped
  expiring audit. Authentication verifies the token with the pinned Auth endpoint;
  decoded claims alone do not grant access. The public browser has no DB grants.
  Review found and corrected stale-snapshot isolation and retained-source lookup
  defects before application. READ COMMITTED is explicitly required. Owner login,
  moderation UI, actual concurrent moderation/session-revocation
  acceptance and deployment remain. No account is silently enrolled.
- Current continuation: POST-only queue/context/decision adapters now connect
  verified Auth identity to independently authorized RPCs. Precise keyset cursors,
  full revision read sets, bounded uploads/replies/deadlines and explicit unknown
  write outcomes are enforced. Receipt-specific reads reconcile a lost decision
  acknowledgement without repeating a write. Review found and fixed NUL reason
  admission before PostgreSQL IO. Source-bound acceptance:419focused tests in4files,
  REDACTED_HISTORICAL_TOKEN web tests in81files plus42dependency guards, and TypeScript pass.
  A valid356404-byte page exposed the original256KiB cap;384KiB now covers it.
  The aggregate deadline is checked pending at14999ms and uncertain at15000ms.
  Two finite empty-chunk regressions failed before stream hardening and now pass;
  the earlier2854-test source snapshot remains recorded separately. No live login, UI, runtime secret,
  activation or release is implied; T17 remains open.
- Depends on: T15.
- Scope: approved private moderation route/UI and storage rules; lifecycle/access tests.
- Owner-console continuation: default-off /moderation, existing-owner email/password
  sign-in, in-memory sessions only, private queue and local-only geometry preview.
  Decisions require explicit confirmation; unknown writes get a read-only status
  check, never an automatic repeat. Missing or still-pending reports do not prove
  failure. Sign-out, expiry and page restoration clear private content. Report
  and recovered-audit visibility use exact30-day expiry; queue pagination no
  longer stops at2,500 of the5,000 retained-report allowance. Owner enrollment,
  actual Auth/SQL contention, integrated resident acceptance and monitoring
  delivery remain open. Fixture acceptance is not permission to enable intake.
- Current source-bound acceptance: 182 session + 233 client + 33 console + 21
  route/cache tests = 469 focused. 2,856 + 469 = 3,325 isolated web tests in
  81 + 4 = 85 files, plus42 dependency guards; TypeScript and41 docs tests pass.
  Chrome synthetic component:30 checks, eight inspected desktop/narrow captures,
  native focus and synchronous DOM clearing, visible canvas geometry and clean
  owned-process exit. Dispatched page-transition events are not proof of a real
  BFCache hit. This is not a Next production build, real Auth or phone acceptance.
- Do: authenticate only the moderator; list/filter pending reports, inspect context, accept/reject/mark duplicate with reasons and audit time. Keep queue/navigation separate from the resident map experience.
- Tests/done: F07-F10. Unauthenticated/unauthorized requests cannot read notes or mutate state; duplicate links resolve safely; decisions are traceable. Accepting either type never alters frozen artifacts or current map truth.
- Gate: Approved owner access. No anonymous administrative endpoint or data edits.

### [ ] T18: Exercise report failure, abuse and retention limits
- Status: PARTIAL (daily cleanup active; resident/moderator and monitoring acceptance remain). Size: M. Parent: P1.3.
- 15September monitoring implementation: content-free evaluator and bounded
  read-only collector verify exact job identity, failure latch,26-hour freshness
  and correlated scheduled-run evidence. No natural run is unobserved, not healthy.
  Parent review fixed the Management query201 expectation; live acceptance exposed
  a9msDB/local clock-offset false alarm. Bounded DB-only skew uses conservative
  age, never extending the freshness limit. Alert delivery/activation remain;
  no broad PAT is installed in Actions and no public status endpoint is exposed.
- Current15September follow-up: migration20260915023644 installs pg_cron1.6.4.
  Three actual scheduled QA runs pass: expired-row deletion, caught deletion
  failure with a persisted latch, and200ms outer timeout with complete rollback.
  Nine database contention cases plus one cancellation also pass. All synthetic
  schemas/wrappers/jobs were removed; reports/usage remain zero. Job1 activated
  at01:17SGT daily with30s outer timeout after exact role/host/ID/config checks
  and initial zero-row cleanup. First natural run remains unobserved. No intake,
  runtime secret or resident deployment was enabled. Cron succeeded is not enough:
  inspect cleanup_failed_at and last-success age. Cancellation cannot persist
  the ordinary-failure latch. Monitoring and moderator/resident acceptance remain.
- Migration20260915010921 implements atomic expired-row/quota cleanup, monotone
  request watermark and a content-free ordinary-failure latch.23actual SQL groups
  pass before/after apply; zero reports/usage remain and intake stays disabled.
  Exact720-hour constraint closes a short-expiry/recreated-request counterexample;
  service-role direct inserts also enforce request validity. Normal30day expiry
  needs no permanent identity tombstones, but early deletion needs bounded ones.
  Next: actual distinct-session contention, scheduler role/statement timeout and
  cancellation checks, daily scheduling, moderator access and resident acceptance.
  No pg_cron job exists. Connection loss/cancellation is not an immediate persisted
  failure latch; retain the26hour stale-success gate and add scheduler monitoring.
  Global advisor WARNs on a platform SECURITY DEFINER helper were fixed by a
  separate execute-grant migration, not waived. Six actual permission/RLS groups
  pass after application; body/trigger/owner/service permissions remain intact.
- Owner30-day retention now enforced by migration20260915000630: ten actual
  PostgreSQL groups pass before and after apply; report/usage rows remain zero,
  intake disabled. Validated constraint rejects longer expiry without rewriting
  existing rows. This is expiry enforcement, NOT physical deletion, cleanup
  health, tombstone survival or concurrent/distributed acceptance.
- Depends on: T16, T17.
- Scope: report integration/operational tests, approved retention worker if required, privacy/runbook entries.
- Do: test cap exhaustion, spam/idempotency races, unavailable storage, expired sessions and retention/deletion on synthetic records. Verify report lookup/receipt cannot enumerate another person's report. Document owner moderation and incident actions.
- Tests/done: F04-F07/F11-F12. Bounded costs, private state, honest failure and deletion evidence meet the approved policy; no test touches real resident data. No production receipt claim without controlled real-backend validation.
- Gate: T13-approved infrastructure only. Required before enabling reporting in production.

Supabase implementation sequence (14 September 2026):
1. Connect the owner-designated Free project; verify plan/region and use only a
   new report schema. No resident notes in public fixtures, logs or GitHub issues.
2. Implement one database transaction for receipt, request identity, retry proof
   and exact quota debit. Test real concurrent retries and timeout-after-commit.
   Reuse the existing report parser rather than introducing a second wire schema.
3. Deny anonymous/authenticated general reads and writes; server-only database
   access plus a specifically authorized moderator. Exercise direct Data API and
   API-route denial, not only mock authorization.
4. Implement atomic whole-read-set moderation using the existing lifecycle rules,
   including concurrent duplicate cycles; no published-data mutation.
5. Implement expiry/cleanup, private operator recovery and unavailable/free-cap
   behavior. Verify on synthetic records in the designated backend before intake.
6. Wire the resident form and private queue; visually test desktop Chrome/resized
   viewports, then record physical-device and exact-release limitations separately.
No scoring, exports, data copying, Cloudflare or paid scaling is involved.

### [ ] T19: Build a read-only walk-coverage gap register
- Current-source pilot2026-09-12: compile-4 identity passed;200records reproduce251428raw bytes at9cb1e4b0fcb9d43b6f6913c6de7ca39fa559f86a764fbb4a775f2238ce4dd144. Fixed61.4576921s + read11.3649837s + finalization0.0303538s =72.8530296s. Conservative projected7264.4022826s yields9111s budget >900s gate. Full scan NOT run. No representative speed inference from different cache/host sessions. Next remains fixture-only cost work or a separately agreed budget; do not claim national coverage from200rows.
- Status: PARTIAL. Size: M. Parent: P2.1.
- Depends on: none.
- Scope: existing data/index readers and audit helpers; new analysis output only in a fresh approved QA directory.
- Do: begin with index metadata and a small timed read pilot. Estimate scan cost before a broader pass. Classify missing address, geometry, candidate evidence, route disconnection, range limit and missing score separately; mark unknown rather than infer a cause from absence. Reuse settled evidence, not another provenance investigation.
- Tests/done: W02-W04, O03/O10/O13. Fixture classifications and arithmetic reconcile with inspected sources. Output per-postal/category reasons, counts, unknowns, paths/identities and pilot/projection. Stop on mismatch, unsafe memory/IO behaviour or an unexpectedly unbounded read.
- Gate: FREE read-only. No score/check/ingest/network/export command; no mutation of raw, processed or existing QA/public payloads.
- Progress 2026-09-09: classifier reuses the visible walk normalizer, with 32 web
  regressions; bounded reader/locator/engine/projection have 53+23+17+45=138
  focused tests. Isolated web suite1708/62, TypeScript and integrity pass.
  The 200-record read pilot took17.900648s including12.244282s fixed startup;
  projected2537.710656s plus buffer requires3203s, above the900s full-scan gate.
  No full pass ran. Sample160 scored+35 partial+5 range-limited=200;23 of35
  partial records have a retainable published bus option. These are not national
  coverage rates. All49 selected physical inputs hash-verified; output/count
  reconciliation passes. No input mutation, pipeline, installation or deployment.
  Evidence: `qa/revamp-r1/coverage-register-20260909/pilot-analysis.json` and
  `pilot-1/summary.json`. A cheaper audited scan or a separately accepted larger
  read-only wall budget is needed before the full register can be claimed done.
  T20 remains dependent on the full register; T23/T24 are independently READY.
- Cost follow-up 2026-09-10: RSS-only budget observations preserve check frequency and caps; 138+5=143 native scanner tests/5 files pass. A new baseline reproduces the original 200-record output bytes and counts in 13.487706s, but its conservative projected budget is 3842s >900s. Full-memory observations cost only0.234303s/21426calls, so this is not the principal measured bottleneck. The treatment pilot stops before input reads at740.238MiB available (<1024MiB), with0records and no retry. No full register or speedup claim; fixture-only normalization/output cost work can proceed. Evidence: `qa/revamp-r1/coverage-cost-20260910/summary.json`.
- Normalization follow-up2026-09-10: exact segment/fragment matching now indexes candidate start coordinates once per validated part set, retaining reverse matching, repeated positions and strict part boundaries.37 native checks pass, including29282 comparisons against the original matcher and20 full normalizer/coverage differential inputs. Unique-start1024vertex fixture drops1051642 coordinate reads to6140; synthetic timings are not population/browser evidence. All9 profiled outputs match; retained fixtures omit route_segments, so synthetic cases are separately labelled. Installed TypeScript/integrity pass;8 new Vitest cases are typechecked but not run under mismatched dependencies. The scanner now pins compile-4 with5sources/outputs; old pilots cannot authorize it. No data scan/new900s projection/app build/deploy. Evidence: `qa/revamp-r1/normalization-profile-20260910/summary.json`.

### [ ] T20: Propose the smallest useful data improvement
- Status: WAIT_DEPS. Size: S. Parent: P2.2.
- Depends on: T19.
- Scope: decisions and current execution plan, supported by the gap register.
- Do: choose one user-relevant gap category; separate missing export from genuinely absent input/routes. Specify prerequisites, immutable outputs, comparison fields, fixed/marginal pilot, projected cost, stop rule and rollback. Do not equate every incomplete score with a missing walk.
- Tests/done: O03-O06/O11. Owner can accept/reject a named job with bounded cost and benefit. Export-only vs routing/rescore is justified from the actual gap. Never promise historical T14 throughput on current hardware.
- Gate: FREE proposal. Not permission to run its pilot or rebuild a mismatched input.

### [ ] T21: Execute only a specifically approved data job
- Status: OWNER. Size: L. Parent: P2.2.
- Depends on: T20.
- Scope: only the job and fresh output paths explicitly approved at that time.
- Do: verify inputs, run the approved pilot, separate fixed from marginal cost, observe its gate, and proceed only within the approved budget. Preserve all old artifacts. Report changed records and value/provenance differences; request a separate release decision.
- Tests/done: O03-O06/O10-O11 and approved field-comparison criteria. New version validates, old hashes remain identical and unexpected score changes stop the job. Pilot failure or budget stop is a valid outcome, not permission to retry with a larger run.
- Gate: NOT AUTHORIZED. No pipeline action until explicit job/budget approval. Not a blocker for a frontend-only release.

### [x] T22: Separate source, check and release freshness
- Status: DONE. Size: S. Parent: P2.3.
- Depends on: none.
- Scope: DataDetails in `web/app/page.tsx`, source metadata readers/tests; no frozen manifest edits.
- Do: define typed source-updated, last-checked and release dates with unknown/stale states. Document facts on GitHub, not in an About data control; retain supporting records without flooding the main map. Identify what static snapshots currently exist instead of implying live monitoring.
- Tests/done: O01-O02. Checking an old source today does not make its data current; unknown date stays unknown; timezone/format handling is tested. Display-only changes cannot alter scores or protected manifests.
- Gate: FREE. No source download, re-ingest or automatic refresh.
- Accepted 2026-09-09: typed historical publisher/check/generated/publication dates,
  explicit unknowns and calendar precision; collapsed About data remains map-first.
  The three recorded source hashes match frozen manifest metadata. A known update
  with unknown freshness now says Freshness unknown, not Update date unknown.
  1629 + 43 helper cases + 4 rendered cases = 1676 isolated tests; 60 + 1 = 61 files.
  TypeScript, direct build, integrity and 11 anchors pass. Browser38 checks/7 inspected
  captures cover actual build HTML, three viewport sizes, visible dates/source rows
  and bounded disclosure scrolling. No live source check, pipeline or deployment.
  Evidence: `qa/revamp-r1/source-freshness-20260909/summary.json`.

### [x] T23: Establish a bounded metadata-check routine

- Owner-approved2026-09-14: Monday01:17UTC/09:17SGT metadata-only checks to
  https://github.com/hongyime/sgSHIOK2026/issues/34, repository owner operating.
  New serialized Actions adapter uses pinned Git anchor profile, GITHUB_TOKEN,
  and30day immutable full-history artifacts. No Cloudflare or copied credentials.
  Initial review caught unrelated tracked QA traversal, stale predecessor rollback
  and post-send capacity checks; corrected before any activation. At most24metadata
  requests plus3*24=72notice requests;25min job cap. Reserve27.625MiB worst-case
  growth before external IO,64MiB archive/raw caps and12,000files. No pruning;
  missing/stopped/expired history and old-run reruns stop. Natural cron and actual
  first dispatch remain unobserved at this implementation checkpoint.
  Evidence:`qa/revamp-r1/weekly-metadata-20260914/`.
  Validation:46scheduler cases pass; full1197case run had1195pass/2README failures.
  Restored the dropped pending-intent caveat and corrected old unapproved-policy
  assertions; all40doc/integrity cases then pass. Final code coverage1157non-doc
  +40doc=1197cases/17files across those runs, not one fresh all-green suite.
  Initial300s interrupted run and all failures retained. Independent review has
  no remaining activation blocker; no runtime delivery claim from that review.
- First actual activation:run34798579347 on0eec7fe, manual first bootstrap,
  checkpoint ready;14metadata requests,16verified notices,48notice requests,
  0pending,243.331235985seconds. Actions failure/exit1 is source attention,
  not a scheduler failure.24sources=14observed+3credentials_required+4unsupported
  +3manual.16source comments plus1unrelated welcome-bot comment in issue34.
  Follow-up NEW manual dispatch34799037563 is checking actual cross-run restore;
  this is not a rerun of the first attempt and no bootstrap repair is used.
  Natural cron remains unobserved; first eligible Monday is21September09:17SGT.
- Cross-run verification:34799037563 completed with ready checkpoint and retained
  source-health attention,14metadata requests/0notice calls/0pending,169.734610146s.
  All157prior files retained byte-identically;157+5=162files. Same16verified source
  comments, no duplicate POST. T23 is ACTIVE with real manual activation/continuity
  proved; natural weekly execution remains the one unobserved scheduler criterion.

- Runner integration2026-09-13: `scripts/run_source_maintenance.py` joins the actual
  checker, GitHub client, local append-only journal and acknowledgement publisher.
  Explicit pinned original/current pairs preserve notice provenance across resume;
  unresolved notices block a new check. Eight notices use one24request/300second
  GitHub phase, started after the independently bounded metadata phase. No per-notice
  budget reset. None metadata client rejected, consumed predecessor/ack pins checked,
  and partial local IO failures retain recovery references without adopting output.
  27focused synthetic integration cases and1039broader cases/13files pass.
  No service/CLI/scheduler/credentials
  activated; owner cadence/destination, authoritative store/backups, operator and
  actual scheduled delivery remain OPEN. Evidence:maintenance-runner-20260913.

- Operator follow-up2026-09-13: `python -B -m scripts.inspect_source_notice_journal`
  is implemented for one explicitly named and independently pinned local journal.
  It distinguishes unknown POST outcome, recorded unverified ID and local receipt,
  diagnoses request gaps/cooldown/capacity, and never contacts a provider, changes
  history or authorizes resend. It reuses the delivery byte validator over bounded
  captured inputs; link/hardlink/type/canonical/conflict/change checks stop safely.
  Independent57case review exposed eager Path.iterdir enumeration in the live
  budget; replaced with streaming os.scandir.955+57=1012tests/12files pass.
  Actual CLI smoke preserves7synthetic files and mtimes under write/network audit
  denial; integrity passes. This supplies operator diagnostics, not resolution,
  authoritative hosted storage/backups, scheduler bridge or activation. No real
  notice or source check. Evidence:`qa/revamp-r1/notice-inspection-20260913/summary.json`.

- Current continuation2026-09-13: production GitHub requests now require an
  explicitly initialized, pinned local request ledger. Request admission is
  bounded to24calls/300seconds per shared run object, serial with one second
  after completion. Cooldowns survive reopening; unknown outcomes and incomplete
  durable writes block subsequent IO, never automatic repair/retry. Fresh notice
  admission precedes its claim, fixing unsent notices consumed by cooldowns.
  Successful last-slot POST ids remain recoverable after the wait. GET-only
  acknowledgement preserves notice/source evidence but appends rate records.
  This is participating-caller coordination, not credential-wide/distributed
  rate limiting. Final955focused tests pass (916existing +28budget +11integration).
  Independent review exposed transport bypass, post-persistence deadline and
  malformed-date defects; all corrected and narrowly re-reviewed. No new live
  check or notice. Evidence: `qa/revamp-r1/notice-pacing-20260913/summary-final.json`.
  Remaining activation work: approved destination/cadence/credentials, durable
  authoritative store and backups, operator recovery, scheduler/runner bridge
  for the current Windows/source-anchor contract, then a real observed run.

- Checkpoint2026-09-13: immutable acknowledgement integration is implemented and
  locally verified. Existing pinned receipts are GET-verified against their
  original monitor identity and a still-pending current notice. New state/report
  files clear only that notice; cooldowns, ETags and source-check times survive.
  Restore replays the permitted change and rejects stripped operation labels,
  contradictory reports, changed origins, impossible predecessor clocks and
  unguarded companion paths. The real historical24source/16pending monitor pair
  remains readable unchanged; that was compatibility inspection, not a new check.
  Hosted persistence, run-wide pacing/cooldowns, approved activation and an actual
  scheduled notice remain open. Final916tests pass:719existing +147read-only
  receipt-verifier +50checkpoint cases. Sequential partial checkpoints and the
  following normal metadata check preserve notice/host-cooldown continuity.

- Continuation2026-09-13:8d055db requires explicit bootstrap or previous state,
  preventing accidental reset of cooldown/notice history;376focused monitor/README
  tests pass. No real check or scheduler ran. Primary GitHub docs do not support
  the issue-PATCH atomic conditional update assumed by the injected delivery
  contract. Append-only comment delivery and a concrete create-only local journal
  are locally implemented; no issue body is edited. A send-intent is persisted
  before POST, and an uncertain attempt permits read-only reconciliation, never
  automatic resend.719focused tests pass:376existing +65journal/core +278adapter.
  Review caught and fixed skipped duplicates across changing offset pages,
  orphan-state repair, contradictory pagination and wrong-comment-ID acceptance.
  Unknown POST recovery now needs one complete page (maximum100comments) or an
  operator. Received IDs are retained unverified and can be read directly later.
  This is not exactly-once delivery or a hostile-local-writer filesystem sandbox.
  Activation approval, trusted hosted persistence, run-wide delivery pacing and
  cooldowns, activation of the new acknowledgement integration and a real scheduled
  notice remain open. No issue/comment/workflow was created or enabled.

- Checkpoint2026-09-13: pure notice planning/delivery orchestration with injected
  adapters implemented;96new +85state =181focused tests pass and independent
  review found no blocking bug within that contract. No real GitHub CAS adapter,
  hosted runner, persistence, issue or scheduled run exists. Weekly GitHub metadata
  checks/one-issue activation requested; live verification remains mandatory.
- Status: DONE for the bounded scheduled routine. The first three natural Monday runs are visible as schedule events. Latest run 37275469196 (2026-10-05) produced a ready immutable checkpoint, completed the metadata check (14 requests), delivered its source notice (3 GitHub requests; zero pending), and ran zero pipeline jobs. Its action conclusion was failure because sourceHealth=attention_required/exitCode=1; this is the routine surfacing source attention, not a scheduler or checkpoint failure. The source-attention findings remain operational follow-up. Evidence: https://github.com/hongyime/sgSHIOK2026/actions/runs/37275469196 and issue34.
- Depends on: T22.
- Scope: inspect existing freshness/check automation, then a narrowly scoped read-only checker and workflow only if needed; runbook/fixtures.
- Do: choose a documented cadence and inspect source metadata, not datasets. Deduplicate notices, handle rate limits and errors, record successful/failed checks and give the owner an actionable failure notice. No automatic processing or blanket workflow rewrite.
- Tests/done: O01-O03/O14-O18. O09 remains shared-config protection, not scheduler coverage. Unchanged metadata does nothing expensive; stale/manual/unknown and unavailable endpoints remain distinct. Test scheduled logic with fixtures; do not claim a cron fired until an actual run is observed.
- Gate: FREE within existing account/source limits. New secrets/accounts, external writes or alert-provider setup require specific approval; never call run.py check/ingest/network.
- Checkpoint 2026-09-09: standalone stdlib HTTP/state/CLI and local catalog builder,
  with 39 CLI + 54 HTTP + 9 catalog + 85 state = 187 focused fixture tests passing.
  No full project-suite, live endpoint, scheduled-run or notice-delivery pass claimed.
- Catalog creation stopped before output/network: raw/manifest.json committed SHA256
  159d5f7818174da8d80eafda3be95de9cfb65aa2fc1fc94a78ab174a001b383b differs from local
  ad90df61621bea3d4a3cb207c012b988d2e9338e116ce521b00307198919ae5a. Local bytes were stable
  before/after. No diagnosis, rewrite, refresh or retry; owner must disposition it.
- Independent review remains NOT APPROVED: preserve 429 cooldown through late/cleanup
  outcomes and prevent a success report before state persistence. Fix and add regressions
  only after the stop is lifted. No source-metadata-catalog.json was produced.
- Proposed weekly metadata-only GitHub Actions + one persistent issue was not approved.
  No workflow, issue, state-cache/artifact upload, secret or external notice was created.
  Pending notices are local intents, not delivered alerts. A real scheduled run and
  destination readback remain necessary for completion. Evidence:
  `qa/revamp-r1/source-monitor-20260909/summary.json`.
- Correction 2026-09-09 after explicit owner approval: committed LF vs local CRLF
  accounts for all 235 differing bytes; all 23 source entries and parsed JSON match.
  Independent read-only verification agrees. No protected bytes changed. Initial
  catalog comparison now permits only exact LF/CRLF equivalence for the two named
  textual metadata files, recording Git/local hashes separately. Runtime anchor
  checks stay byte-exact. `source-metadata-catalog.json` was generated with 24 sources:
  14 data.gov.sg + 3 DataMall listings + 3 manual + 4 unsupported = 24.
  31 catalog + 42 CLI + 54 HTTP + 85 state = 212 focused tests pass; integrity is ok.
  No live source check; the two review defects above remain open. The original
  failed attempt is retained, not overwritten. `manifest-identity.json` and
  `catalog-create-2/command.json` in the same evidence directory record the correction.
- Update 2026-09-10: both HTTP/CLI review defects are fixed. Complete received 429
  receipts survive timeout/cleanup; state and a staged report are synced and
  read-back verified before no-overwrite completion publication. Restoration
  requires the matching verified report. Independent review cleared one local pass.
  Final stable suite: 31 catalog + 61 CLI + 76 HTTP + 85 state = 253 tests. Earlier
  failed fixture and report-publication attempts remain recorded, not passed.
- The single live pass took 172.922 seconds including wrapper startup, made 14
  metadata attempts and retained all 24 outcomes: 12 observed + 2 timeout + 3
  credentials-required + 3 manual + 4 unsupported = 24. Exit 1 correctly means
  attention required; 16 pending notices are local intents, not delivered alerts.
  Catalog, metadata inputs and runtime sources stayed byte-identical. No dataset
  fetch, retry, input change or external write ran. Runbook: README.md, Bounded
  Source Metadata Monitor (Local). Evidence: same directory's live-review-1 and
  review-fixes-summary.json; complete local report under qa/source-monitor/live-review-1.

### [x] T24: Make maintenance ownership and recovery explicit
- Status: DONE as a reviewed operating proposal, not activated operations or exercised recovery. Size: S. Parent: P2.3.
- Depends on: T22.
- Scope: existing operational docs/decisions and tracked scripts inventory, read-only metadata.
- Do: propose concrete source-check, report-review and release-review cadence; name owner actions, failures, fallback and free-cap checks. Record which payloads remain untracked/irreplaceable and a non-destructive backup/recovery proposal. Separate agent-runnable checks from physical backup and credential actions.
- Tests/done: O06-O11. A new session can identify the current frontend/artifact, find its validation and stage a rollback plan without moving live data. Reporting cadence must reconcile with T13 before reporting release. No backup or restore claimed unless exercised under its own approval.
- Gate: FREE docs/read-only. No evidence copy, migration, deletion or automatic activation.
- Progress 2026-09-10: README names proposed owners/cadences, monitor/report
  failure handling, free-cap review, protected-payload backup and isolated recovery.
  Named-path/index inspection finds P6/P7/P9 absent, P8/P10 and eight P11 d_* paths
  present/untracked; no recursive payload scan or X access. Four metadata hashes
  remained unchanged. One bounded live HTML/manifest read matches the pinned
  manifest, not all shards or the production commit.142 local source hashes match
  the prior validated snapshot. Plan-only deploy returned deploy=not_started.
  Evidence: qa/revamp-r1/maintenance-20260910/inspection.json.
- Review found existing deploy helpers can prepare data in protected directories,
  omit the lamp overlay, stage untracked web files and deploy before final preflight.
  README's normal deployment recommendation is on hold; T31 owns fixture-tested
  repair. T24 does not claim actual monitoring, moderation, backup or rollback.
- Final independent review accepts the runbook and receipt scope. Verification:
  qa/revamp-r1/maintenance-20260910/verification.json; checked-in Git deploy policy
  is distinguished from unverified remote configuration. T31 is the next safe task.
- Documentation-suite follow-up: initial 16 receipt checks did not cover the
  existing README contract. Its obsolete freshness-command assertion failed
  (1 failed, 35 passed). The contract now enforces standalone monitoring, immutable
  release hold, proposed ownership and honest proof boundaries; four new cases
  make 36 + 4 = 40 passing tests across README/agent-doc/integrity suites.
  Receipts: maintenance-20260910/docs-red-1.json and docs-green-1.json. No full
  project-suite or runtime release acceptance is claimed.

### [ ] T25: Run cross-feature accessibility and failure acceptance

- Deployed follow-up2026-09-15:interaction-01 has44passing assertions and6bracketed
  inspected captures. MRT3current features; bus4; both categories and Details work.
  All4required viewport sizes have settled basemap tiles/no overflow/readable
  metrics. MRT gap metrics explicitly showUnavailable; no complete-data claim.
  Injected503 retains exact saved-route geometry; one real retry401 also displays
  unavailable. Missing Networkterminalevent stops the run beforeBack. Offline
  runtime/Fetch audit passes, but6HTTPfailures/3pending requests keep transport
  incomplete. Cleanup confirmed.5dc9124's error-body disposal fix is locally tested
  and not yet in this deployed candidate. Evidence:ship-continuation-20260915.

- Retry/keyboard follow-up2026-09-13: Retry selection and Retry map now transfer owned focus before removing their controls; stale or unfocused handlers do not steal focus.14hook-host cases plus1CSS contract added. Independent inspection found the segmented MRT/Bus outline clipped by overflow, now fixed with an inset contrasting ring. Final1945/72 isolated tests+42guards, TypeScript/build pass. At native200% zoom,20browser checks cover Retry, complete four-metric reading, visible inactive/active transit focus, camera pan/zoom and Tab exit.15captures are covered by direct inspection/exact-byte matches to inspected images. The initial9/10attempt, canvas geometry assertion error, earlier invalid test setup and valid red regressions remain preserved. Camera checks use actual movement and rendered selected features, not source counts alone. Reduced-motion preference was enabled, but animation duration was not measured. Same-document zoom transition, screen-reader, physical-phone, representative speed and exact-release acceptance remain open. Evidence: `qa/revamp-r1/selection-recovery-20260913/summary.json`.
- Actual worker lifecycle2026-09-12: current-app trace explicitly joins page request to attached worker target/session,200response and loadingFinished there;18592observed response bytes match packaged6.4.1worker. Inspected current map remains4features. Raw4pass/1strict-error failure remains unchanged; offline analysis explains10exact canceled tile commands and leaves0unexplained errors/page requests after the worker join.20native analysis contracts pass. Fourgzip404probes remain explicit; this closes the current worker-handoff diagnosis, not full transport/platform/performance acceptance and not retroactive attribution of older traces. Evidence: qa/revamp-r1/worker-lifecycle-20260912/summary.json. No rerun solely for a green raw label.
- Current-lock follow-up2026-09-12: first replay remains52pass/1audit failure on3uncorrelated CDP errors. New tracing records direct page ownership, Fetch command/reply IDs and raw Network events.45diagnostic contracts pass; new replay53/53 runtime/Fetch checks,14byte-verified and inspected captures, cleanup verified.4new command faults match exact canceled OneMap tiles. Complete transport remains incomplete:6gzip404s,5plain200 fallbacks,1optional transit probe without a plain request,1worker entry without page terminal. Do not relabel the old errors or close allT25. Retained-client/platform/representative-speed gates remain. Evidence: qa/revamp-r1/resume-20260912/summary.json.
- Status: PARTIAL. Size: M. Parent: P3.1.
- Depends on: T07. T11 retired.
- Environment check 2026-10-11: the computer-use skill's required `orca` CLI is unavailable (`where.exe orca` reports no matching executable). No actual screen-reader speech or browser-chrome zoom was tested; headless AX/CDP results remain partial.
- Scope: web regression/browser tests and existing acceptance catalogue; narrowly scoped fixes for observed blockers.
- Do: keyboard-only, zoomed text, reduced motion, mobile viewport, failed storage/network and fast navigation across saved walks and failed previews. Include reporting only after T18, not as a fake passing placeholder. Recheck the requested top-left stack, equal widths, absent retired controls and retained attribution.
- Tests/done: S08, M03-M07/M14-M18, C01-C09; applicable F cases. No inaccessible controls, hidden current route, overlapping content or stale cross-feature state. Actual screenshot/count captures and exact failures/fixes recorded.
- Gate: FREE browser work; physical device/user evidence belongs to T26.
- T11 follow-up: keep shared short-screen table scrolling usable after the extra Save/Use saved row; verify zoomed text and settled resize captures rather than treating a current route-feature count as proof that raster transitions have finished. Reporting remains excluded until T18.
- Completed slice: removed the inert outer map Tab stop; current accessible name/description and focus ring now belong to MapLibre's keyboard canvas. One comparison scroll owner fixes the measured zero-height table at enlarged text, retains the46dvh cap and sticky postal identity, and keeps horizontal commands reachable. Full isolated suite1389/54, TypeScript/integrity/11anchors pass; seven source hashes match test and build snapshots.
- Browser boundary: treatment1 has42 passing checks,18 visually inspected captures and one failed client-border assertion. Its corrected replay is not passed. Later startup/automation attempts failed; treatment4's actual screenshot shows the app's map-startup error and no basemap. Do not describe this as merely a harness failure or claim release readiness. Evidence: qa/revamp-r1/cross-feature-20260909/summary.json; old red receipts remain.
- Follow-up 2026-09-10: actual scrolled geometry failure reproduced Retry focus falling to BODY. Keyboard Retry now moves focus synchronously to the same postal's named, noninteractive column heading without changing active selection or reclaiming later focus. Eight new regression cases; final isolated web suite1717/62, TypeScript/build/integrity and11fixture anchors pass. Final browser48checks/9parent-inspected captures covers held Retry, correct geometry503 diagnostics/manual-copy fallback, denied/successful Save, Use saved, keyboard table ends at4sizes, removal and clearing.144 current/tested/built source hashes match. Source review completed; the reviewer's final image audit hit its usage limit, so final image review is parent-only. Evidence: `qa/revamp-r1/cross-feature-20260910/summary.json`.
- Findings preserved: baseline2's later timeout incorrectly expected an unverified straight-line bus option to become drawable; this harness mistake is distinct from the real BODY-focus failure. Full1 caught3stale T31 release assertions; corrected to require the approved no-install/refused-activation policy and explicit early confirmation return. Full2/build1 predate final test strengthening; full3/build2 are authoritative.
- Follow-up 2026-09-10, current motion replay: fixed three stale-ready races before passive-effect cleanup and keyboard focus hidden beneath the sticky comparison label. Full isolated suite1765/64 (1755+3+7), TypeScript/build/integrity pass;149 current/tested/built sources and11anchors match. Final browser52/53checks and14captures prove functional navigation, four viewports, text doubling/reflow and18 zero-duration route fits, but its final audit fails on5 CDP interception faults. It remains exit1, not a clean browser PASS. All original failures and43image files are preserved; parent review only. Evidence: `qa/revamp-r1/cross-feature-motion-20260910/summary.json`.
- Next: correlate interception command faults with request IDs and Network cancellation before one bounded clean audit; do not silently ignore them or rerun merely to obtain PASS. Retained-old-tab M17 remains open. Native zoom, assistive technology, physical devices and representative performance remain separate. Reporting stays excluded until T18. T25 remains PARTIAL.
- Request-audit follow-up2026-09-10:36native contracts pass, including the new real trace. A controlled offscreen-raster cancellation probe on the pinned pre-merge build joins16 Invalid InterceptionId errors to exact Fetch/Network IDs and canceled ERR_ABORTED events. The corrected browser attempt still exits1:4gzip404s and5missing terminal page events(4responses+worker).3plain JSON fallbacks complete; optional transit shard absent. Both before/after captures have4current-route features; all5images across2attempts parent-inspected. The first attempt's cyclic map-return serialization error is preserved. Do not retroactively relabel old5faults, infer worker failure from page-only telemetry or suppress404s. Next: worker-target lifecycle and failed-body terminal-event fixtures before another replay. No current-lock/full-suite/release acceptance. Evidence: `qa/revamp-r1/request-audit-20260910/summary.json`.
- Lifecycle isolation2026-09-10:26native tests/3files and7checks in a corrected localhost-only browser fixture pass.6retained404 bodies lacked terminal notifications until handled;4drained requests then reported earlier CDP finish timestamps,2cancellations reported ERR_ABORTED. The worker entry request crosses from page to explicitly attached worker session; entry/import/data requests all crossed parent interception. Strict identity/URL/parent/sequence tests reject false handoffs. First attempt's unsupported worker Fetch.enable error remains recorded. This proves diagnostic mechanisms, not old-app fault causes, speed gains or current-lock acceptance. No app replay/source change; T25 stays PARTIAL. Evidence: `qa/revamp-r1/lifecycle-probe-20260910/summary.json`.
- Integration boundary: final fetch discovered Dependabot05effee/85d4c9e changing only web/package.json and web/package-lock.json. The1765-test build at a325f16 used installed MapLibre6.1.0/Next16.3.0. Merged declarations now require6.4.1/16.3.3 while static worker remains6.1.0. Preserve prior results as pre-merge validation, not new-dependency acceptance. T29 coordinated installation/worker/cache/tests/build gate remains; no install or deployment occurred. Evidence: `qa/revamp-r1/cross-feature-motion-20260910/remote-advance.json`.

- Keyboard recovery follow-up 2026-09-13: current Home reproduced focus falling to BODY after geometry Retry, preview Retry and Back. Transfer owned focus synchronously to the stable result heading before removing the button; never focus from async completion. Geometry retry now has an explicit loading state instead of falsely claiming missing published geometry. Nine new hook-host regression cases;104focused/3files,1925isolated/72files+42guards,TypeScript/build pass. Browser treatment10checks/7parent-inspected captures at390x844 proves exact H2 focus with a visible3px outline, subsequent Tab ownership,4route features after geometry recovery and saved geometry retention through preview failure/Back. Baseline and failed harness/test attempts remain recorded. This completes the narrow current-Home recovery slice, not native zoom, screen-reader, physical-phone, representative performance or exact-release acceptance. Evidence: `qa/revamp-r1/keyboard-recovery-20260913/summary.json`.

- Native-zoom follow-up 2026-09-13: isolated Chrome profile page zoom100/200%, measured viewport1424x799/712x399 andDPR1/2 without CSS/page-scale/device-metrics substitution. Reset-to-published-default really dropped focus to BODY; uncovered-section Back focused a summary clipped behind the search area. Both fixed with synchronous owned parent focus/native summary scrolling. Five new picker cases; existing explorer expectations now require scrolling for Back while close stays unchanged.179focused/4files,1930isolated/72files+42guards,TypeScript/build pass. Final200%56checks/9captures plus100%reset17checks/2captures pass; all11parent-inspected, independent source and2final-image review accepted narrowly. Prior42green checks did not prove post-Back visibility; trace/captures preserve that missed defect and the wrong-default setup failure. T25 stays PARTIAL: no same-document zoom-menu transition, complete clipped-metric reading task, keyboard-map-motion, screen-reader, physical-phone or exact-release acceptance. Evidence: `qa/revamp-r1/native-zoom-20260913/summary.json`.

- Current production visual smoke 2026-10-11: the saved walk for postal 018956 rendered and both transit-category buttons switched successfully. Four desktop/narrow viewports showed all four metrics and no horizontal overflow; captures are in qa/revamp-r1/post-rescore-20261001/phase4_prod_browser_*_20261011.png. This does not establish screen-reader, same-document zoom, physical-phone, returning-client, or unaided-user acceptance; T25 stays PARTIAL.
- Production headless acceptance 2026-10-11: the current browser runner was aligned with the shipped details disclosure, scroll owner, mapped-section line highlight, visible map hit area, current preview/unavailable copy, and valid shared-stop mode. The deployed production URL then passed 34/34 checks with 14 captures, covering four viewports, section focus/clear, drag/wheel/pinch/keyboard, reduced motion, network and geometry recovery, failed/stale previews, URL restoration, and keyboard/input validation. This does not close same-document zoom, screen-reader, native-device, unaided-user, comparison, or exact-release acceptance; T25 stays PARTIAL. Evidence: `qa/revamp-r1/repair-acceptance-production-20261011-11/summary.json` and adjacent captures.
- Same-document browser zoom probe 2026-10-11: the live page remained ready with four route features after headless CDP Ctrl+Plus/Ctrl+0, but viewport width, DPR, visual scale and root zoom did not change. CDP input did not operate Chrome's browser UI, so this is INCONCLUSIVE, not a zoom PASS or an application failure. Native same-document zoom remains unverified. Evidence: `qa/revamp-r1/same-document-zoom-probe-20261011/summary.json`.
- Production accessibility-tree snapshot 2026-10-11: Chromium exposed named postal search, walk summary, map region, transit buttons, section actions, and the expanded `Uncovered sections (3)` disclosure. The earlier probe summary incorrectly looked for a button role; the actual role is `DisclosureTriangle` with `expanded=true`. This is semantic-tree evidence only, not screen-reader acceptance; T25 remains PARTIAL. Evidence: `qa/revamp-r1/accessibility-ax-production-20261011/summary.json` and `raw-probe.json`.
- Acceptance tool boundary 2026-10-11: this Windows session has no Orca, NVDA, or `belt` browser-control CLI, and the shared handoff prohibits installs. The CDP Ctrl+Plus probe did not control browser UI, so same-document native zoom and spoken screen-reader behavior remain unverified. Do not substitute viewport resizing or the accessibility tree for these checks; finish them with a real browser UI and assistive technology.
### [ ] T26: Owner/device and real-user task acceptance
- Status: OWNER. Size: S. Parent: P3.1.
- Depends on: T25.
- Scope: task script and append-only observations; fixes return to the responsible ticket.
- Do: supply the owner with exact unaided tasks: inspect an unfamiliar postal, explain exposure, change bus/MRT category, interpret missing data, and submit a report only if enabled. Home comparison/U02 is retired. Ask for a real phone check and a small agreed user sample; do not invent users or timings.
- Tests/done: U01-U05 and reviewed M12 profile. Actual task completion/blockers, device/context and owner acceptance recorded. Unrun report tasks stay pending. No private home postals or notes in public evidence.
- Gate: OWNER physical/user participation. Does not prevent preparing the release candidate.

### [ ] T27: Prepare a bounded frontend release candidate
- Worker diagnosis2026-09-13: captured production bytes now reproduce the empty
  Worker argument after one native postal Search. Worker receipt58 fetched the
  page's exact12827-byte HTML; Chromium rejected its text/html module MIME type.
  No Worker rewrite, substitute assets or tile access. First query-only run did
  not select a postal and is preserved as inconclusive, not a map failure.
  Parent inspected both captures; independent review accepted this exact chain.
  24boundary+9observer=33offline tests pass. Both supervised diagnostics closed
  cleanly:98016+23627=121643ms total, each below210000ms. This is not live-site,
  retained-client, rendered-route, phone or performance acceptance. Current
  source already pins the6.4.1 worker before Map construction. Next: verify a
  truthful old-client failure/reload transition to the current build, not a
  promise that retaining broken old chunks fixes their behavior. No deployment.
  Evidence:qa/revamp-r1/production-worker-20260913/summary.json.
- Production identity progress2026-09-13: authenticated Vercel reads identify the
  Aug30 CLI deployment dpl_wVnDeskyK666GwYUKWzY2aserkJR, nominal2a99893 with
  gitDirty=1. Public alias and authorized unique-deployment HTML are byte-equal
  (12827bytes,047fd04d...); buildUzVn3WiWA2GW7dtvN27rN is not the old QA archive.
  Captured24assets=5271035bytes, exact headers/hashes retained.26offline parser
  tests pass. Both dependency-pass failures remain: first a parser's false.css
  URL, then a genuine development-module shared-import404. The latter is not
  established on app startup. Independent source trace instead finds an empty
  default worker URL after Turbopack's file:///ROOT module URL; browser behaviour
  is still unobserved. Peer rejected the draft replay's request/deadline/outcome
  controls before execution. T27 remains WAIT_DEPS, not a complete runtime archive
  or deployment pass. Next: bounded actual-worker diagnostic and exact retained
  client replay. Evidence:qa/revamp-r1/production-runtime-20260913/summary.json.
- Status: WAIT_DEPS. Size: M. Parent: P3.2.
- Bounded preparation 2026-10-11: the exact main revision `30760dd6b271f5108ab551bb7438e7df01f1269d` and current bundle `generated_20261010_full_rescore_phase4_merged` passed source-identity, artifact validation (6,296 main files / 124,443 indexed postals; lamp overlay 700/700 tiles), npm audit (0 vulnerabilities), the full web suite (3,355 tests / 86 files), Webpack production build (TypeScript and 8/8 static pages), and post-build identity (7,225 staged files). The retained frontend pin is build `bld_403kn1yag`, 17 files / 1,960,042 bytes. Release manifest SHA256: `2bdcdfd12e69e4c0ccd4e9c526ce98d59b29db8632697817529119ad3814a957`. Evidence: `qa/revamp-r1/t27-frontend-preparation-20261011/summary.json`.
- This is local preparation only: no deployment or pointer activation occurred; `ready_to_submit=false`. The system Python lacked `h3`; the existing repository environment supplied it and the already staged candidate was reused. Build passed with a nonblocking installed SWC 16.3.3 / Next.js 16.4.0 version warning. The initial immutable stage still includes the 6.1.0 files; the corrected stage documented below omits them, and neither stage has been deployed. T27 submission waits for storage headroom; T28 is approved. Production identity/route acceptance, T02 and T29 remain post-deploy checks.
- Hosting review 2026-10-11: the exact candidate manifest has 7,225 staged files (7,937,900,407 bytes); the largest file is 5,242,860 bytes, below Vercel Hobby's 100 MB source-file limit. The file count is below the 15,000 limit. Vercel documents a 45-minute build limit and 10 GB deployment storage. A read-only usage query returned `Costs not found (404)`, so current storage headroom is unknown; the compressed CLI archive has not been produced because the candidate has not been submitted. The staged input total is not deployment-storage usage. No deployment was attempted. Review: `qa/revamp-r1/t27-frontend-preparation-20261011/hosting-review.json`.
- MapLibre-removal candidate 2026-10-11: replacement stage from `e810f9850e1b03d9c8a9ee19e996ff582f7a60b3` verified with 7,222 files and manifest SHA256 `f6533a3a3fd9bfd44498b5c1c13fed572d1358a796624c101422ec49b4d2103f`. The staged Webpack build passed (Next.js 16.4.0, TypeScript, 8/8 static pages, build ID `JKWWpNQT62N7sNnGKKFCX`); its retained inventory has 14 files / 1,455,623 bytes and no MapLibre 6.1.0 path. The SWC 16.3.3 / Next.js 16.4.0 warning remains. Existing tests/audit apply to unchanged release source; they were not rerun. No deploy. Receipt: `qa/revamp-r1/t27-frontend-preparation-20261011/maplibre-removal-candidate.json`.
- Candidate source comparison 2026-10-11: candidate revision `e810f9850e1b03d9c8a9ee19e996ff582f7a60b3` is an ancestor of current `main`, and `git diff e810f985..HEAD -- web` is empty. Thus the T01/T02 source fixes remain in this candidate; their post-deployment acceptance is still unverified. This source-continuity check does not pass T01/T02, T25 or T26.
- Corrected current-production stage 2026-10-11: source commit `5a77e0db8963cd2b13698e89ef958bef89b2b024` now omits tracked MapLibre 6.1.0 files from release inventories while preserving source files in Git. The stage pins old filtered `bld_403kn1yag` plus active production A `bld_6ji4ku2ks`, contains 7,229 files / 7,938,687,006 bytes, and has manifest SHA256 `4198b036a725faecb129338792592e502275477fbb1c8c2080aa0ec1110a4cb4`. Guarded build and post-build identity passed; build ID `fyMYuQzDPWC_Qlxu228Rs`, 24 retained assets / 3,249,731 bytes, and no 6.1.0 paths. Release-staging tests pass 102/102. The full web suite from the repository root passes 3,355/3,355 across 86 files and dependency guards pass 42/42. A web-only-stage test attempt had 9 ENOENT failures because those tests read repository-level `scripts/` and `pipeline/`; the correctly rooted suite passed. Receipt: `tmp/vercel_source_current_active_a_20261011`; T01 browser evidence is recorded above. No Vercel submission/deployment.
- Current blockers: T01's local captured-A→candidate-B case passes; exact deployed identity/production smoke and T02 measured loading acceptance remain. T25/T26 named checks remain NOT RUN/NOT ACCEPTED under the owner-approved T28 exception. Refreshed Last 30 Days Usage shows 15.67 GB / 10 GB: sgshiok 7.94 GB, spritescavenger 5.64 GB, smucourses 1.78 GB, and roughly 0.31 GB across smaller projects. Each of the three largest projects now has one retained deployment; the five highlighted 0 B entries return Project not found. T27 submission remains storage-gated; do not remove another current deployment without owner approval. The older `sgshiok` rollback candidate was removed with owner approval.
- Depends on: T01, T07, T25 with the owner-approved T28 waivers for its named unrun checks, T26 with its named tasks waived by T28, T29 removal applied in the candidate, T31 immutable staging, and enough Vercel deployment-storage headroom.
- Scope: existing deployment/readiness scripts, release tests and handback; no invocation of activation/deploy/data preparation.
- Do: name exact commit, current unchanged artifact, deploy-trigger configuration, test evidence and rollback. Include only complete features; reporting additionally needs T18 and approved operational ownership. Review request/caching/free-tier exposure using current limits before recommending release. Inspect script side effects rather than trust names.
- Tests/done: O05-O08/O10, M16-M17. Legacy provenance vs genuine defect remains distinguished; staged build works with current data; cache-upgrade and rollback procedures are specific; no protected write in dry validation. Outstanding owner/user decisions are explicit.
- Gate: FREE preparation. A push is not deployment authorization; inspect whether current Git integration auto-deploys before future runtime pushes and stop if it conflicts with this gate.
- Git deployment check 2026-10-11: authenticated Vercel project API shows the GitHub-linked `sgSHIOK2026` project uses production branch `main`, `gitProviderOptions.createDeployments="enabled"`, and no ignore-build command. The older handoff statement that Git deployments are disabled is stale. Do not push candidate commits to `main` while storage remains over quota; do not change the integration setting as a workaround.

### [ ] T28: Publish an approved frontend and verify it
- Status: PARTIAL. The Phase 4 candidate was published and fresh-user route/alias checks passed; returning-client transition, final acceptance and maintenance handback remain. Size: M. Parent: P3.2.
- Depends on: T27.
- Scope: only the exact approved deployment target/commit and unchanged artifact, existing safe deploy workflow.
- Do: use the existing build-and-ship authorization after T27, applying the approved T28 exception to its named unmet checks. Do not ask for blanket deployment permission again or turn an unperformed check into PASS. Deploy once, verify fresh/returning users, selected route, URLs, enabled features and request behaviour; record deployment identity. On failure stop at the named stage and follow only the approved rollback.
- Exception scope: the owner's 2026-09-16 T26 exception applied only to the earlier promotion. For this replacement the owner approved the exact limited-release scope below; record each waived check as unaccepted, never as PASS.
- Approved limited-release exception (owner approved as written, 2026-10-11): one production deployment to `sgshiok.hong-yi.me`, `sgshiok.vercel.app`, and `sgshiok-theprawnvercel.vercel.app`, using only source commit `5a77e0db8963cd2b13698e89ef958bef89b2b024`, unchanged bundle `generated_20261010_full_rescore_phase4_merged`, release manifest SHA256 `4198b036a725faecb129338792592e502275477fbb1c8c2080aa0ec1110a4cb4` (7,229 files), and guarded build ID `fyMYuQzDPWC_Qlxu228Rs`. The initial approval was pinned to the earlier candidate; the owner confirmed on 2026-10-11 that the same limited exception applies to gzip candidate source `b465e79fb9c94f715bc0b1eaba9ef4892ab032d1`, manifest SHA256 `185494e718ae1a3f76a4f1616000ec9cc22c8f1d34734b2013650baf20c1ea5e`, and local build `Wekqj4AvQgNCzLOO9EnQv`. The production aliases remain public. This covers only the named unperformed checks below and does not clear storage or post-deployment acceptance gates.
- Approved waivers (owner approved 2026-10-11): (1) T25 actual screen-reader operation and browser-chrome 200% same-document zoom acceptance; the available CDP zoom probe was inconclusive and no screen-reader CLI/device is available. (2) T26 physical-phone acceptance and the agreed unaided-user sample for U01-U04 (unfamiliar postal, explain exposure, change transit category, interpret missing data). These checks stay NOT RUN/NOT ACCEPTED; this exception would not mark them PASS. U05 report submission is excluded because reports/intake remain disabled.
- Release scope and risk: core walk only, with the current pinned data bundle; no reporting/intake, account, pipeline, export/rescore, or protected-data change. A user needing assistive technology, browser zoom, or phone guidance may encounter an unrecognized barrier; unaided comprehension has not been demonstrated. Do not advertise the release as phone-, screen-reader-, zoom-, or user-accepted. Reports stay disabled; complete the waived checks before treating T25/T26 as done.
- Non-waived gates: the refreshed Usage dashboard still shows 15.67 GB / 10 GB after the approved cleanup. The largest projects each have one retained deployment; reducing the total further requires changing or removing a preserved current deployment. The local T01 retained-tab check passes, but after deployment verify exact aliases/build identity and production retained-client/selected-route behavior. Pass T02 post-fix loading acceptance and confirm all public MapLibre 6.1.0 URLs are absent (T29). Any failure stops release acceptance and uses only the approved rollback path. The currently active production deployment `dpl_CYm6EAxHRq37XDcptzpQRBi5VEP3` is the only known remaining rollback target after the prior rollback deployment was removed.
- Tests/done: O06-O08, M16-M17, applicable S/C/F smoke tests. Remote app actually matches the approved commit/artifact, not merely a successful push. Errors are visible and the prior release remains recoverable. Set the next maintenance review from T24.
- Gate: engineering release acceptance; any exception to an unmet check is an owner decision. No export/rescore, existing payload overwrite or new provider implicit. A READY preview alone does not satisfy this gate.

### [ ] T29: Resolve the MapLibre security advisory before deployment
- Live-runtime finding2026-09-13:captured production HTML build
  UzVn3WiWA2GW7dtvN27rN loads6.1.0 and is not local archived build
  e8Hlhkml4c3i_uMGJdd3P. Their sanitizers retain adjacent dangerous attributes;
  current6.4.1 strips them in12isolated DOM cases. Those passes deliberately
  reproduce the old defect, not approve old code. Scoped independent review
  finds no attacker-controlled attribution path or popup escaping bypass: maps
  disable attribution control/use literal attribution; popups escape each text
  insertion.27new regressions cover independent fields/fallbacks/compact mode and
  the actual constructor/basemap boundary. No whole-site exploitability or actual
  production-retention archive is established. Current patched runtime stays;
  deployment/retention disposition still requires the exact release boundary.
- Retained-client follow-up2026-09-12: current6.4.1 build plus explicitly pinned local A frontend passes retained-tab and subsequent B navigation in one cache-preserving run. Current-runtime compatibility is demonstrated; retaining A's6.1.0 assets in a real release still needs specific identity/security disposition. Do not conflate compatibility acceptance with security approval of old code. Evidence: qa/revamp-r1/retained-current-20260912/summary.json.
- Current-build acceptance2026-09-12: resource gate cleared. Exact existing156-source build passes4viewports/20assertions,4loaded captures inspected and owned browser cleanup verified. Fresh isolated1785/65 plus42guard tests, TypeScript and integrity pass. Current browser runtime/Fetch checks53/53 with14visually reviewed captures; canceled tile command faults are joined by exact IDs, not ignored. This closes the four-viewport current-build slice, not retained-client/native-device/latency/release acceptance. See qa/revamp-r1/resume-20260912/summary.json.
- Status: PARTIAL. The active dependency and current runtime are MapLibre 6.4.1, but production still serves the prior 6.1.0 shared module and worker (HTTP 200, immutable caching). Owner chose removal of the old public 6.1.0 runtime from the next release. The original immutable T27 stage still contains those files; a separately staged replacement build now omits all three, but it is not deployed. T29 stays open until production confirms the old public URLs no longer serve those bytes. Size: S.
- Diagnosis2026-09-10: probe1 fails during application render work before QA's feature query; its screenshot shows a route plus a route-not-visible error. Probe2 times35application queries at121.1ms combined, observes24stale-key responses rejected then4current-key features andready. No app change or speedup claim. Five captures inspected at390x844. Probe3 aborts before Chrome launch at<1024MiB free; no repeated loop. Initial cleanup failures remain failed; later exact-profile/live-handle checks report zero owned browsers. Four-viewports, retained-client and representative performance remain unaccepted. Next run requires headroom and the bounded archived --viewports checks. Evidence: `qa/revamp-r1/map-stall-20260910/analysis.json` and `terminal-observations.json`.
- Resource follow-up2026-09-10: obsolete owned4353/4354 QA servers were verified against process creation time/command line and recorded build identity, then stopped. Current4361/4362 and data4321 remain live. The retired pair's observed resident total was only10.4140625MiB; after cleanup643.55078125MiB free remained, so no browser/coverage pilot was launched. This does not establish memory pressure's cause or map reliability. Evidence: `qa/revamp-r1/preview-retirement-20260910/result.json`. No independent free task was identified outside the outstanding headroom/owner/dependency gates in the31-task list; T13/T21/T23/T26/T28 still need their specific owner actions.
- Approved alignment2026-09-10: npm ci with lifecycle scripts disabled preserved the lock; installed MapLibre6.4.1/Next16.3.3/Vitest4.1.11 match it. Worker/shared/license were copied byte-for-byte into a new6.4.1 directory;6.1.0 remains intact. Both namespaces retain immutable headers and cache behavior. Twelve targeted failures reproduced before wiring;1785web tests/65files plus42native guard contracts pass with a documented15s test timeout. The first full run's1784pass/1five-second timeout remains recorded. npm audit reports0known vulnerabilities. Build sou6pZfEMMmsCl52vdXg4 matches156current sources, uses no protected payload copy, and is available on4362. Do not infer current map rendering or latency from these checks. Evidence: `qa/revamp-r1/worker-alignment-20260910/summary.json`; follow-up `cleanup-final/` verifies no owned browser processes remain.
- Prevention progress 2026-09-10: direct installed versions must match the lock before test/package-build/release-CLI/QA-snapshot work.42 native Node contracts pass, including malformed metadata and refusal before preparation doubles. Real entry points correctly refuse MapLibre6.4.1/6.1.0, Next16.3.3/16.3.0 and Vitest4.1.11/4.1.10; no full-suite/build success under this lock is claimed. Installed TypeScript and integrity pass. Guard is not a transitive, integrity or worker audit. Installation/worker alignment remains OWNER. Evidence: `qa/revamp-r1/dependency-alignment-20260910/summary.json`.
- Trigger: GitHub alerts26/27 are one critical advisory, GHSA-jrc7-96c5-q579, in the direct runtime maplibre-gl6.1.0 dependency. The publisher identifies6.4.1 as patched.
- Scope: package/lock, new versioned worker/shared modules and license, module URL, caching/header/identity tests. Omit the archived 6.1.0 runtime from the next release per the 2026-10-11 owner decision; do not hand-patch minified vendor files or alter protected payloads. Retained clients that still request those URLs may need to reload after release.
- Do: inspect install hooks; install the exact patched dependency with no data-preparation hook. Prove package-to-worker byte identity, map startup/selected-route/retained-client behavior, TypeScript/build and isolated web tests. Review source-attribution and popup HTML input boundaries with hostile fixtures; do not infer safety from passing functional tests.
- Current observation: attributionControl is false and attribution is a static local constant. This is not a complete exploitability assessment and does not close the upstream advisory.
- Gate: dependency installation approval fulfilled; current visual/retained-client browser acceptance remains open. Zero pipeline and no deployment included. Other independent free frontend tasks may proceed.
- Pre-approval evidence remains at qa/revamp-r1/security-triage-20260909/source-corrected.json, including the earlier guessed-path rg failure in checks.json. The later owner-approved installation is recorded separately above.

- Production runtime audit 2026-10-11: the active dependency is MapLibre 6.4.1 and its current worker is present, but production also serves the captured prior 6.1.0 worker byte-for-byte (HTTP 200). T29 remains PARTIAL until the next release removes those bytes and production is rechecked. See decisions.md 2026-10-11.
- T29 hostile-input hardening 2026-10-11: transit popups now build DOM elements and set dynamic values through textContent; visible OneMap attribution uses React elements rather than an HTML string sink. Adjacent open/onload/ontoggle payloads remain inert in compact and full popup fixtures. Focused suites pass 52/52, full web suite 3,355/3,355 across 86 files, dependency guards 42/42, and TypeScript passes. The owner has chosen removal of the old public 6.1.0 files; this stage has not been rebuilt or deployed. Evidence: qa/revamp-r1/maplibre-boundary-hardening-20261011/summary.json.
- Owner choice and capacity check 2026-10-11: remove all three archived MapLibre 6.1.0 files from the next release (504,419 bytes total). The active production aliases still serve the old shared module and worker. Owner reports the Hobby team's 10 GB deployment storage is full. Read-only Vercel inventory identifies current production `dpl_CYm6EAxHRq37XDcptzpQRBi5VEP3` and prior production rollback candidate `dpl_23q7z37TL8w4azb1kCJG22jq9GDW`; the API did not expose per-deployment storage bytes. Deleting the prior deployment would remove the known previous-production rollback target and needs separate owner approval. No deployment, deletion, upgrade, or data change occurred.
- Follow-up 2026-10-11: the owner approved removing the older rollback deployment. Before removal it was READY, had no active aliases, and was older than the current READY production deployment. `vercel rm dpl_23q7z37TL8w4azb1kCJG22jq9GDW --yes --scope theprawnvercel` succeeded. A subsequent API lookup returns 404; the current deployment still holds `sgshiok.hong-yi.me`, `sgshiok.vercel.app`, and `sgshiok-theprawnvercel.vercel.app`. This removes that rollback target. Vercel did not expose its storage bytes, so the quota reduction is unknown; verify team Usage before submitting the replacement. The MapLibre files remain live until a separately gated release.
- Read-only release-gate recheck 2026-10-11: `vercel inspect https://sgshiok.hong-yi.me` still reports READY deployment `dpl_CYm6EAxHRq37XDcptzpQRBi5VEP3` on all three aliases. HTTP HEAD returns 200 for `/maplibre/6.1.0/maplibre-gl-shared.mjs`, `/maplibre/6.1.0/maplibre-gl-worker.mjs`, and `/maplibre/6.1.0/LICENSE.txt`; T29 remains open. `vercel usage --help` describes billing MIUs/costs and has no Deployment Storage metric. No release submission or production change occurred.
### [x] T30: Preserve postal search before hydration
- Status: DONE (native GET, DOM-value ownership, scripts-held and hydration-boundary acceptance). Size: S. Parent: P0.3.
- Evidence: T03 browser attempt `qa/revamp-r1/failure-diagnostics-20260909/accepted-1-KEGzaW/browser.json` submitted the usable server-rendered form before React attached its handler. A second Document navigated to `/?`; the unnamed input's postal was lost. The diagnostic harness now waits for hydration, which is not an application fix.
- Scope: `web/app/page.tsx`, server-rendered form tests and a fresh bounded browser case. Preserve the approved layout, postal-only validation and existing hydrated search.
- Do: provide a native GET fallback that retains the postal in the supported URL, or another equally reliable progressive-enhancement path. Do not hide the problem behind a longer arbitrary browser delay or claim that waiting fixes real early interaction.
- Tests/done: submit Enter and the search button while application scripts are held; the postal survives and the matching record loads after release. Invalid postal input remains rejected; hydrated search does not add full-page reloads or API fan-out. Recheck a normal shared-postal arrival.
- Gate: FREE; no pipeline, dependency installation, protected-payload mutation or deployment.
- Accepted 2026-09-09: 1607+22=1629 isolated web tests/60 files, TypeScript/integrity and direct build pass. Real application scripts held through native Enter and button submissions; the postal-only GET survives. A third scenario types before hydration and submits after it without a new input/change event. Hydrated searches switch to a different real record without reload/API/POST. Final browser passes61checks/5captures after an explicit map idle capture barrier; the first run's mid-fade screenshot is preserved and not final visual evidence. `qa/revamp-r1/native-postal-20260909/summary.json`. This does not establish physical-keyboard/device or representative latency performance. Next startable work: T19/T22.

### [x] T31: Make release preparation immutable before any deployment
- Status: DONE for fixture/source scope; real preparation and release acceptance remain T27/T28. Size: M. Parent: P3.2.
- Trigger: T24 found deploy-production -> publish -> npm build invokes data preparation in the existing bundle; staging includes untracked web children, omits lamp overlay and recompresses selected JSON. The release helper deploys before activation/final preflight and uses no-wait deployment.
- Scope: narrowly scoped release/staging helpers and synthetic fixture tests. No production invocation, real-payload staging/copy, dependency installation or workflow activation. Existing test_publish.py calls export_static_artifacts; replace those test setup calls with static synthetic fixtures before running that suite under the zero-pipeline constraint.
- Do: provide explicit non-mutating preparation, validate all approved artifacts and exact source inventory before external action, preserve existing compressed bytes and include the required overlay. Reject missing derived files rather than generating/restoring/downloading them. Separate preparation, approved deployment, ready-state verification and pointer activation; distinguish failure before versus after external changes. Never auto-commit ignore rewrites or claim no-wait means READY.
- Tests/done: O06-O08/O10-O11 contracts on synthetic fixtures; no protected writes, no implicit install/fetch, injected failures leave pre-deploy pointers unchanged, staging excludes secrets/untracked source, both artifacts and byte identities are represented, async/error states are truthful. Real build/deployment/cache/rollback acceptance stays T27/T28, not passed by fixtures.
- Gate: FREE fixture/source work only. Any actual data copy, install, deployment or activation requires its existing specific approval. No pipeline execution.
- Outcome 2026-09-10: committed-source staging, required main/overlay inventories, existing gzip bytes, creation-pinned ledger validation, direct build/test commands and pre-submission project/environment checks are implemented. Retired activation/release wrappers refuse execution; provider READY remains distinct from production smoke. Windows owned-job cleanup has real harmless process fixtures. 144 parent checks + 58 independently partitioned staging cases = 202 passed across 8 files, with current source hashes verified and peer acceptance. No real artifact staging/build/install/deploy occurred.
- Protocol incident: two legacy one-record synthetic export setup calls survived an incomplete parent edit and ran under repo/tmp. Removed the suffix, added pre-run and runtime guards, preserved manifests/failed receipts, and made no whole-turn pipeline-zero claim. Final1's startup-timing assumption and final2's immediate-exit assumption failed; corrected bounded cleanup fixtures pass. Evidence: `qa/revamp-r1/release-staging-20260910/summary.json`, `review.json`, and append-only verification log. Next free work is the remaining T25 cross-feature acceptance; T29/T27/T28 gates remain.

### Release and continuation rules

Completion gate2026-09-10: BLOCKED, not complete. The same host-headroom blocker persisted across3goal turns; latest944.76171875MiB free remains below1024MiB after verified-obsolete QA servers were retired.14tasks are marked done and17remain open. No additional browser/pilot/build repetition is authorized merely to obtain a pass under unchanged pressure. Resume bounded T01/T02/T25/T29 browser checks and T19 pilot after headroom changes; retain separate T13 reporting decisions, T21 job approval, T23 activation, T26 physical participation and T28 deployment gates. Subagent review remains unavailable until its recorded quota reset. This status is not a reduced definition of the product goal.
- Core walk can be released after T01 and T04-T07 plus its own applicable T25-T28
  checks; it does not need to wait for comparison, reports or a rescore. Run the
  release checks for that smaller scope and explicitly exclude unbuilt features.
- Inspect + compare is the next complete free frontend milestone. Private reports
  are a separate milestone behind T13/T18. Data expansion remains optional/gated.
- Append a receipt per completed ticket: status, commit, tests/catalogue cases,
  browser evidence where applicable, remaining limitation and next ticket.
- Resume from the first READY ticket whose dependencies are DONE; never restart
  P11-P17, old provenance debates, migrations or already accepted source separation.
- Arbitrary origin/destination, weather, bus remodel, accounts, paid services and
  a new composite/weight vector are not hidden tasks in this plan.

## Historical milestone plan
The following records retain previous plans and evidence; use the backlog above
for current scope and order.

### Original milestones
1. Complete: commit agreed design, ADR and acceptance catalogue.
2. Owner approved: gesture-first prototype at 0de3d5f, in qa/prototypes/.
   Illustrative only. Empty/missing/failure states must be implemented and verified
   against real application behaviour in Round 1, not represented as already tested.
3. Establish cold/warm map baseline. Fix visible-route readiness, viewport fitting,
   stale requests and partial failures; add behaviour and visual regression checks.
4. Implement the approved core walk journey as one vertical slice with existing data.
5. Add bounded transit choices and home comparison with local persistence/sharing.
6. Present a free feedback-storage/moderation proposal with limits, retention and
   access control. Obtain infrastructure approval before durable submission work.
7. Implement and validate private reports and moderation under that approval.
8. Produce route-coverage gap register and source-refresh plan without modifying
   inputs. Present proposed fixes, candidate policy and measured compute pilot plan.
9. Run only separately approved processing into new versioned outputs; validate,
   compare and request release approval. Do not let this block frontend milestones.
10. Conduct task-based user sessions, resolve blockers and present a release candidate.
11. Deploy only with explicit approval; verify production, record artifact/commit
    identity and establish periodic source checks and report review.

## Definition of done per milestone
A coherent user outcome, relevant passing tests, evidence of visual checks where
applicable, documented limitations, clean scoped diff, commit pushed to main.
Catalogue entries are PLANNED until mapped to executed tests or manual evidence.
No placeholder submissions, fabricated fixtures claiming live truth or blanket
green status from source-string tests.
No new heavy run to satisfy a loop; stop at approval gates with a concrete proposal.
Use absolute write paths under the internal working root. Preserve all protected
data, existing verification lines, and locked weights.

## Round 1 status
Functional and portability repairs accepted by independent review (2026-09-07),
through 53651e9; diagnosis/performance/release decisions remain separate.
Earlier commits 0c6ba4c, f9e6e20 and 0ec2510 did not establish completion.
Their source-only PASS classifications and blank-map acceptance claims are
withdrawn by append-only corrections in qa/verification/REVAMP-R1-core-walk.md.

Milestone 3: measured overlays, current-render readiness, listener cleanup, stale
failures, partial errors/retry and MapLibre worker serving repaired. Four cold/warm
observations recorded with matching inspected route captures. M12 budget agreement
remains open; severe host memory pressure and page-target byte-count scope limit
performance interpretation. No production or representative phone benchmark claim.

Milestone 4: fixed centered top search and separate identity, 270px desktop panel,
compact four-metric mobile sheet and scrollable secondary details implemented.
Actual selected-route captures show 4 features at 1440x950, 390x844, 390x667 and
320x667 without overlap/overflow. Sheet/gesture/gap checks, paused-worker readiness,
stale A-failure/B-success, preview races, shared stops and real tile/geometry recovery
are executed. Alternate-stop summaries use their own evidence. Existing locked
scores, data and working secondary capabilities are preserved.

Prior functional validation: full web suite 228 passed in 30 files; focused regressions, TypeScript,
direct frontend-only build and repo integrity passed. Machine-readable report and
scoped file list: qa/revamp-r1/repair-final/summary.json. Local preview: localhost:4318.
Implementation commits 04fae3e and 7788e35 pushed to main; evidence is included with this handback.
No pipeline run, dependency install, protected-data change or deployment.

Final test-portability repair (2026-09-07): three test files now use a tracked
9,477-byte reduced fixture: four real score rows, two route geometries and one
alternate candidate, with original values and source hashes recorded. The isolated
baseline failed six tests plus walk-suite collection; after repair, focused tests
passed 15/15 and the full suite passed 228/228 across 30 files, with no skips.
The tracked-source test copy omits web/public/data and a Node filesystem guard
blocks both its data path and the original payload path. Existing dependencies
are linked; no install or payload mutation. TypeScript and integrity passed.
These are sampled regression checks, not a complete production index audit.
Evidence: qa/revamp-r1/repair-portability/summary.json and append-only corrections
in qa/verification/REVAMP-R1-core-walk.md. No new browser run or feature work.

Remaining: representative performance validation and
reviewed numerical timing budgets. Earlier cold/warm observations do not resolve
representative performance. Stop for review after this portability repair; the
next priority is a credible loading-time diagnosis, before comparison/reporting.
No independent user-session or release approval is claimed. Milestones 5-11 remain pending.

### Independent review decision, 2026-09-07
Round 1 functional and portability repairs through 53651e9 are accepted. The
reviewer checked fixture identity and all 11 source hashes, reran the isolated
focused selection successfully, and obtained repo_integrity=ok. The full 228-test
result remains the implementation agent's committed run, not a new reviewer run.
Performance and M12 budgets remain open; this is not production release approval.
Next: the bounded diagnosis in IMPLEMENTATION-BRIEF.md, before product fixes,
comparison/reporting, or deployment. Earlier memory-constrained timings do not
establish representative latency or identify its cause.

### Loading-time diagnosis handback, 2026-09-07
One cold/warm pair at 390x844 completed on the existing local production build;
the runtime source matches the prior tested code, but the build is not stamped
with current HEAD. Current selected-route observations were 10317.5/3291.0 ms;
text was visible at 3752.5/700.4 ms. Both inspected captures show four current-key
features with matching screenshot/count state. No blank-map acceptance claimed.

Sustained host pressure triggered the required stop gate: CPU 100% in all 15 valid
samples, 707-1377 MiB available and 1441-17792 pages input/sec. No repetitions or
desktop expansion. This does not prove that hardware is the sole cause.

The largest measured intervals occur after score readiness: map initialization
and selected-source processing. Each sample submits nine sources three times,
including three writes of the same route key. Proposed smallest frontend change:
separate route-source writes from optional lamp/feedback/POI updates. Its latency
benefit is a hypothesis to test after review, with zero pipeline cost; no fix is
implemented. Evidence, code locations, alternatives and proposed M12 budgets are
in qa/revamp-r1/loading-diagnosis/analysis.json and findings.json.

Native body read/decompression/parse remain combined. Server-internal execution
and worker transfer attribution remain unresolved; V8 trace export contained zero
events. Correct telemetry and obtain owner-arranged host headroom before another
controlled pair. Whole-app transfer, representative phone performance, reviewed
M12 budgets and release approval remain open. Stop for independent review.

### Route-source separation handback, 2026-09-08
Implemented only the fc6d1c6 authorization. The four route-owned sources now
publish separately from POIs, lamps, feedback and the active-gap highlight.
Executed component effect tests show zero route writes for those optional-only
changes; gap focus/clear still moves the camera intentionally. Replacement and
empty clearing publish all four route sources. Changed geometry at the same
postal/route ID propagates with a fresh readiness revision, without key-only
deduplication or JSON serialization for publication decisions.

Style recreation and explicit retry republish current collections, restore lamp
visibility/chosen-stop filters and rearm current-selection readiness. Queued retry
callbacks become inert on settlement/cleanup; repeated recovery does not accumulate
listeners. Stable default empty feedback avoids unrelated feedback writes.
Focused checks: 18 passed in 4 files. Isolated full suite: 236 passed in 31 files,
no failures/skips; existing dependencies linked, original and copied production
data paths denied. Installed TypeScript and integrity pass. Six diagnostic tests
prove completion-event waiting, detached-worker accounting and off-window payload
fingerprints. Original diagnostic files/captures and verification lines remain.

Browser/performance validation pending: seven valid host samples all show 100%
CPU, 541-835 MiB available and sustained page reads. No browser comparison, build,
new screenshot/count pair or latency saving is claimed. Reduced writes establish
publication behavior only. The accepted prior diagnosis recorded 27 source writes
EACH run, 54 across the pair; its pressured times are not a clean baseline.
Smallest owner action: provide a quieter session or suitable host, then audit
baseline/treatment builds and run the gated matching-profile comparison using the
new diagnostic driver. Native attribution, representative performance, M12 budgets
and release remain open. Evidence: qa/revamp-r1/route-source-separation/summary.json
and appended qa/verification/REVAMP-R1-core-walk.md. No pipeline, installation,
protected-data change, UI/schema change, deployment or unrelated feature.
Stop for independent review of this implementation before further work.

### Direct current-build visual validation, 2026-09-08
Owner authorized execution under existing host pressure without closing apps.
Codex built the treatment directly with installed Next, bypassing the data helper;
build and TypeScript passed in 293.676 seconds. Current local preview is :4319.
The completed browser run passed 19 checks. Inspected captures at 1440x950,
390x844, 390x667 and 320x667 show four current route features with readable metrics
and no overlap. Lamp/gap source isolation, retry, style recreation and actual
alternate-exit selection have browser evidence. Initial harness serialization
failure is preserved and corrected, not counted as a product regression.
Functional browser validation of source separation is accepted. This is not a
baseline/treatment speed comparison, native-phone result or deployment approval.
No further headroom-gated functional replay is required for this change. M12
numerical budgets and representative latency remain open separately.
Evidence: qa/revamp-r1/direct-visual-20260908/summary.json and appended review log.
