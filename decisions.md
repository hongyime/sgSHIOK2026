2026-09-06 - Mockup accepted and delegated delivery protocol:
Owner accepted the gesture-first map layout at 0de3d5f and requested a less-expensive implementing agent with independent reviewer follow-up. IMPLEMENTATION-BRIEF.md defines Round 1: actual walk data, map reliability and the approved responsive UI, with behavioural/browser evidence and main-branch commits. ARCHITECTURE-DECISIONS.md ADR-09/10 record the design and review boundaries. The prototype canvas is not production architecture. Comparison, durable feedback, data processing and deployment remain separate work/gates. Reviewer approval depends on diffs and observed outcomes, not an agent's completion claim.

2026-09-06 - Gesture-first map prototype:
Owner requested removal of visible zoom and reset buttons. The prototype now supports pointer drag, cursor-anchored wheel zoom, two-finger pinch and keyboard navigation instead. A focusable map with screen-reader instructions preserves keyboard access; Home resets the view. This removes toolbar clutter without assuming every user has a touchscreen or scroll wheel. Production is unchanged.

2026-09-06 - Map-first prototype layout feedback:
Owner requested a centered search bar, substantially smaller left panel, no tagline or routine successful-map-load label, and the map as the primary visual surface. The prototype now uses a full-screen map with a 270px floating desktop panel and compact mobile sheet. Removed the empty nearby-transit-options section; actual alternative destinations remain in the agreed product scope. OneMap logo and attribution remain visibly unobtrusive because https://www.onemap.gov.sg/docs/maps/ explicitly requires both. Changes apply to the prototype only; no production deployment or artifact changes.

2026-09-06 - Product revamp architecture accepted:
The owner approved postal-to-nearby-transit first, with arbitrary origin/destination later; no live weather; a small useful transit candidate list exposing distance/shelter trade-offs; and separate mapping corrections and shelter suggestions, private pending owner moderation. The service remains free and non-commercial with a strict $0 budget, scheduled source checks and periodic validated releases. ARCHITECTURE.md, ARCHITECTURE-DECISIONS.md, PRODUCT-PLAN.md and qa/SHIOK-acceptance-tests.md define the implementation contract. The test catalogue is planned coverage, not executed tests. Feedback infrastructure, compute runs and production deployment retain explicit approval gates. UI mockups are the next reviewable deliverable; existing values and locked weights are unchanged.

2026-08-30 - P1024 universe-status first for gap sizing:
Operators should run `uv run python run.py universe-status` first when sizing the frozen-v1 address-universe gap, because it consolidates the current cached P19 v2 recent-source sample and P19 v2 Overpass coverage while explicitly keeping P125 as historical OSM-only evidence. `p19-gap-status` and `p125-osm-status` remain narrower debugging/status commands, not the default entry point. This is README/test/evidence work only; it calls no APIs, writes no inputs, does not score, export, rescore, ingest, build network, deploy, mutate public data, protected evidence, or locked weights.

2026-08-30 - P1023 browser source-age snapshot refresh:
The browser data-limits disclosure should name the latest zero-mutation `run.py check --freshness-only` measurement when the status counts remain materially unchanged. The 29 Aug 2026 17:23 UTC manifest-only source-age check reports 11 current, 9 stale, 3 manual, and 1 unknown-age candidate source; Bus Stops, Bus Services, and Bus Routes remain nearest to stale, and HDB Existing Building remains the oldest current source. This is browser copy/test/evidence work only; it reads existing raw manifest and source policy, probes no upstream APIs, writes no manifest, and does not alter inputs, scoring, exports, public data, deployment, protected evidence, or locked weights.

2026-08-30 - P1019 broader SEO/data crawler robots block:
The non-user crawler robots blocklist should cover common SEO/data crawlers beyond Semrush and Ahrefs while still avoiding ordinary search discovery agents such as Googlebot and Bingbot. The blocklist now adds MJ12bot, DotBot, BLEXBot, PetalBot, Barkrowler, DataForSeoBot, MauiBot, and serpstatbot. This is a polite-crawler request-reduction measure only; it does not hard-block traffic at Vercel, deploy, mutate Vercel settings, score, export, rescore, ingest, build network, mutate public data, protected evidence, inputs, or locked weights.

2026-08-30 - P1018 section 10 reference current copy:
The Section 10 presentation reference should match the browser language that has shipped since P18-P1017. The implemented-state reference now says `Walk to stop or exit` rather than `Walk to transit`, and describes heat support as `sparse nearby greenery` rather than exposing `NParks greenery proxy` in the user-facing copy examples. This is documentation/test/evidence work only; it does not alter rendered browser code, scoring, exports, inputs, public data, deployment, protected payloads, or locked weights.

2026-08-30 - P1017 move-here metadata promise:
Browser metadata and share previews should carry the same residential decision promise as the first screen. The metadata description now starts `If you moved here...` while retaining covered-walkway ratio, exposed gaps, the night-lighting map layer, and the secondary locked SHIOK score. The heat-presentation UI audit entries were also refreshed to current source strings and exact line numbers after later copy work, preserving the strict audit instead of weakening it. This is browser metadata/scripts/test/evidence work only; it does not alter rendered data, search, map behavior, scoring, exports, inputs, public data, deployment, protected payloads, or locked weights.

2026-08-30 - P1016 move-here first-screen promise:
The first-screen product promise should directly answer the residential decision question in the standing goal: `if I moved here, what is the walk to transit actually like?` The title card and empty shelter-map panel now start with `If you moved here...` while keeping covered-walkway ratio, exposed gaps, transit stop/exit walks, and the night-lighting map layer as the visible evidence. This is browser copy/test/evidence work only; it does not alter search behavior, map behavior, scoring, exports, inputs, public data, deployment, protected payloads, or locked weights.

2026-08-30 - P1015 Vercel quota hard-control runbook:
The Vercel Hobby Edge Request runbook should name the full owner-level hard controls, not only project pause/protection. Vercel documents project pause, deployment protection, firewall deny rules, and temporary attack mode as operational controls; applying them changes public availability or visitor friction, so agents should document and recommend them during a live quota incident but not mutate the Vercel project by default. This is documentation/test/evidence work only; it does not deploy, mutate Vercel settings, score, export, rescore, ingest, build network, mutate public data, protected evidence, inputs, or locked weights.

2026-08-30 - P1014 published-walk transit copy:
The transit stop/exit selector should name the default route as the `Published walk`, not an `Auto-picked` target. Users are comparing the published shelter-map walk against selected stop/exit previews; `auto-picked` describes implementation, while `published` describes the artifact boundary that matters for interpretation. Reset and straight-line comparison copy now say `published stop or exit`. This is browser copy/test/evidence work only; it does not alter candidate derivation, selected transit IDs, route geometry, scoring, exports, public data, inputs, deployment, or locked weights.

2026-08-30 - P1010 agent-facing Vercel quota boundary:
Agent startup guidance should carry the same Vercel Hobby Edge Request boundary as README: committed cache/crawler reductions do not affect production until owner manual deployment because automatic Git deployments are intentionally disabled, and hard stops such as pausing or protecting the project are owner availability decisions. This prevents future agents from spending repo-only work on a live quota incident or mutating Vercel settings by default. This is documentation/test/evidence work only; it does not deploy, mutate Vercel settings, score, export, rescore, ingest, build network, mutate public data, protected evidence, inputs, or locked weights.

2026-08-30 - P1009 Vercel quota runbook:
README local-data guidance should include the operational quota answer from P1006-P1008: when Vercel Hobby Edge Requests hit quota, first check whether production is serving current `main`, because automatic Git deployments are intentionally disabled in `web/vercel.json` and committed request reductions do not affect live traffic until the owner manually deploys. Immediate hard stops such as pausing or protecting the Vercel project are owner availability decisions, not agent-default repository changes. This is documentation/test/evidence work only; it does not deploy, mutate Vercel settings, score, export, rescore, ingest, build network, mutate public data, protected evidence, inputs, or locked weights.

2026-08-29 - P994 README locked-score coverage wording:
README local-data guidance should match the browser's product-honesty framing: the secondary composite is a coverage/limitation disclosure, not the headline evidence. The active bundle description now says `locked-score coverage for 95,157 of 124,443 records` while preserving the exact 29,286 missing-full-score count, 23.5%/roughly-quarter share, and partial/beyond-range/not-published breakdown. This is documentation/test/evidence work only; it does not alter manifests, score values, inputs, public data, scoring, export, deploy, or locked weights.

2026-08-29 - P775 sample postal entry point:
The first screen should be immediately evaluable without requiring the user to know a Singapore postal code. A compact sample action loads `S560234`, a known published-bundle postal already used by data tests, through the same selection path as a direct postal search. This is web/test/evidence work only; it does not call OneMap search for the sample, score, export, rescore, ingest, build network, mutate inputs, deploy, touch protected payloads, or change locked weights.

2026-08-29 - P774 first-card product density:
The first viewport should sell the shelter-map action before it reads like provenance evidence. Keep the title, product sentence, data-as-of line, locked-score coverage line, search, and night-lighting toggle visible, but move address-universe, recent-source sample, OSM postcode, source freshness, attribution, and heat-proxy caveats into a `Data limits` disclosure below search/results. Exposed-gap rows should use action wording, `Focus on map`, because the exposure gaps are the product's strongest inspectable artifact. This is web/test/evidence work only; it does not score, export, rescore, ingest, build network, mutate inputs, deploy, touch protected payloads, or change locked weights.

2026-08-29 - P773 P379 MCST probe confirmation gate:
The P379 MCST proxy location probe is retained but its direct `--probe` mode now requires `--confirm-p379-probe` before OneMap calls or cache/report writes. Explicit non-historical output paths remain required. The default remains cache-status-only and read-only. This is safety/test/evidence work only; it does not run the probe, call APIs, score, export, rescore, ingest, build network, mutate inputs, deploy, touch protected payloads, or change locked weights.

2026-08-29 - P807 refreshed OSM coverage in source-policy surfaces:
Batch-plan and production-readiness source-policy reporting should use the freshest committed Overpass `addr:postcode` coverage cross-check. The shared `OSM_ADDR_POSTCODE_COVERAGE` block now cites the P19 v2 28 Aug 2026 Overpass result from `qa/p19/overpass_addr_postcodes_cache_v2.json`: 25,919 valid distinct OSM postcodes, 25,899 overlapping frozen v1, 20 valid OSM-only postcodes, and 20.811938% frozen-v1 coverage. P125 remains historical evidence and its read-only status command remains available, but it is no longer the freshest source-policy numerator. This is reporting/test/evidence work only; it does not call Overpass, mutate cached evidence, alter inputs, score, export, deploy, public data, or touch locked weights.

2026-08-29 - P772 P19 measurement confirmation gate:
The P19 recent-public-source measurement remains useful but its direct `--measure` mode is write- and API-capable, so it now requires `--confirm-p19-measure` plus explicit non-historical output/cache paths before loading protected inputs or calling public APIs. The default remains cache-status-only and read-only. This is safety/test/evidence work only; it does not run the measurement, call APIs, score, export, rescore, ingest, build network, mutate inputs, deploy, touch protected payloads, or change locked weights.

2026-08-29 - P771 script-level diagnostic retirement:
Historical standalone diagnostics under `scripts/` that directly opened raw geospatial inputs are retired. `scripts.classify_residuals`, `scripts.diagnostic_battery`, `scripts.diagnostic_coord`, `scripts.diagnostic_gap`, `scripts.diagnostic_snapping`, and `scripts.diagnostic_sportshub` were one-off probes, not maintained operator entrypoints. Current and future diagnostics that read inputs or write evidence should use explicit guarded runner tasks or tracked QA/status reports. This is safety/test/evidence work only; it does not score, export, rescore, ingest, build network, mutate inputs, deploy, touch protected payloads, or change locked weights.

2026-08-29 - P770 remaining legacy diagnostic retirement:
The remaining historical `pipeline.diag_*` exploratory scripts are retired because they still opened raw geospatial or HDB inputs directly, with two of them doing so at import time. These modules are not maintained operator entrypoints; current evidence should come from guarded runner tasks, read-only status/report commands, or tracked QA records. This is safety/test/evidence work only; it does not score, export, rescore, ingest, build network, mutate inputs, deploy, touch protected payloads, or change locked weights.

2026-08-29 - P767 legacy rescope retirement:
`pipeline.rescope` is retired as a direct legacy entrypoint because it performed OSM/HDB raw-data reads at import time from a relative `raw/` path. Operators should use the cached read-only `run.py p125-osm-status` and `run.py universe-status` reports for existing postal-universe evidence, and any new postal-universe build must go through the guarded `run.py postal-universe --confirm-postal-universe` path after owner approval. This is safety/test/evidence work only; it does not read or mutate inputs beyond code inspection, score, export, build network, deploy, public data, protected QA payloads, or locked weights.

2026-08-29 - P768 first-view freshness copy density:
The first-viewport source freshness disclosure should stay honest without reading like an audit log. The app now shows a concise visible manifest-only freshness summary and keeps the full stale-source list, near-stale sources, source-policy coverage, and versioned-refresh rule in an expandable detail block. This is browser copy/test/evidence work only; it does not rerun freshness, probe upstream APIs, mutate manifests or inputs, score, export, build network, deploy, public data, protected QA payloads, or locked weights.

2026-08-29 - P769 import-time diagnostic retirement:
Historical diagnostic modules should not read raw geospatial inputs at import time. `pipeline.diag_c2`, `pipeline.diag_d1`, and `pipeline.diag_linkway_length` are retired behind explicit `main()` functions that return a retirement message, because maintained evidence now belongs in guarded runner tasks or read-only QA/status reports with explicit scope. This is safety/test/evidence work only; it does not read or mutate inputs beyond code inspection, score, export, build network, deploy, public data, protected QA payloads, or locked weights.

2026-08-11 - Heat routing and comfort-mode evidence decision:
At commit 3a3244eab6eb4e64274362166ed07b72c91b8d23, prototype route-profile probes were run in temporary scripts only, with no artifact or scoring changes committed. Samples used seed 20260811. The corrected route probe used 300 real SCORED origins and 2,406 actual candidate origin-destination pairs from the active bundle generated_20260805_prefer_scored_routed. The full-bundle collinearity and mode analysis used all 95,157 shipped SCORED records. The routing graph had 896,830 edges; shade_ratio was exactly zero on 832,295 edges, or 92.804%. Planning-area shade proxy coverage was entirely absent in Tuas, Pioneer, Straits View, Changi Bay, and Western Islands. Dense transit areas were effectively absent too: Newton was 99.83% zero, Orchard 97.73%, Serangoon 98.15%, and Geylang 97.50%.

Rain and heat evidence were found to be strongly collinear in the shipped score records: covered_ratio versus heat_comfort_ratio had Pearson 0.989994 and Spearman 0.980943 island-wide, with Spearman above 0.999 in Newton, Orchard, and Rochor. The corrected heat-routing objective matched heat_comfort_evidence_m by counting covered edges at full heat benefit and uncovered shade at shade_ratio * shade_proxy_weight, with shade_proxy_weight = 0.5. That corrected heat optimizer was valid against its own metric: heat_safe differed from shortest on 1,242 of 2,406 pairs, and all 1,242 were strictly better on corrected heat metres, with zero equal and zero worse. However, heat_safe differed from rain_safe on only 277 of 2,406 pairs, or 11.51%. Heat-safe route gain versus shortest was dominated by covered metres: median total corrected heat gain was 130.24 m, median covered component was 125.69 m, and median weighted shade component was 0.00 m. Mean positive heat gain share was 92.66% covered metres and 7.34% weighted shade. This establishes that the currently available heat evidence is mostly rain shelter plus a small greenery-proxy term, not an independent heat-routing signal.

Mode reweighting showed the same collapse. With weights.yaml locked to PRD v4.2 section 7 at access 0.35, bus 0.20, rain 0.25, heat 0.15, crossing 0.05, the presentation-mode vectors are not authoritative scoring weights. Because rain and heat evidence are collinear, balanced and rain_cover both sit at effective shelter weight 0.40; heat_moderate sits at 0.45; heat_high sits at 0.50. A controlled synthetic mode test showed that restoring bus to 0.25 while keeping effective shelter at 0.40 collapsed rain_cover-to-heat_high rank movement to 4.54% of records moving more than 5% of the scored universe, and top-five planning-area changes to zero. Therefore the observed heat_high reordering is driven mainly by increasing effective shelter weight and reducing transit/bus emphasis, not by a distinct rain-versus-heat signal.

Decision: do not ship a distinct heat_safe routing profile on the current data. Ship one shelter-seeking route profile only, named for covered walkway evidence rather than a family of weather-specific alternatives. Treat covered walkways as rain shelter and incidental sun blockage, and disclose that heat evidence is currently dominated by covered shelter with only a sparse NParks greenery proxy term. Building footprints, building heights, tree canopy, and time-aware shade/thermal modelling are promoted from speculative future enhancement to measured prerequisite for any honest heat or thermal routing. If better data is added later, rerun the same seed 20260811 probes or a successor fixed-seed protocol against the then-current active bundle before reviving heat routing as a distinct capability.

Perceptibility sweep for a replacement shelter-emphasis control used the locked weights.yaml baseline as Standard, preserving the baseline rain:heat split of 25:15 and funding added effective shelter weight proportionally from access:bus:crossing at 35:20:5. Candidate effective shelter weights from 0.40 through 0.75 in 0.05 increments showed that the Standard origin is zero delta by definition: at shelter 0.40, top-five planning-area changes were 0.00%, top-twenty planning-area changes were 0.00%, median top-twenty overlap was 20 of 20, and full-universe rank movement was 0.00%. Adjacent 0.05 steps are generally below a defensible visibility threshold: top-five planning-area changes ranged from 6.52% to 10.87%, with median top-twenty overlap still 20 of 20 for every adjacent step. Against Standard, shelter 0.55 changed the top five in 17.39% of planning areas, changed the top twenty in 56.52%, reduced median top-twenty overlap to 19, and moved 48.15% of records by more than 5% of the scored universe. Shelter 0.60 changed the top five in 23.91% of planning areas and the top twenty in 65.22%, but leaves only 0.40 total weight for access, bus, and crossing. Shelter 0.75 changed the top five in 36.96% of planning areas, but reduces bus to 0.083333 and access to 0.145833, which no longer honestly describes a walk-to-transit comfort index.

Defensibility ceiling: effective shelter weight 0.55 is the recommended ceiling for any blended comfort composite on the current product claim, because access plus bus still totals 0.4125 and remains comparable to shelter. Shelter 0.60 is the absolute edge case but not recommended, because the composite becomes shelter-dominant and transit usefulness is subordinated. Using a product threshold that each adjacent selectable stop should change top-five results in at least 20% of planning areas, the perceptibility floor is about 0.60, which sits above the defensibility ceiling. The sweep, the 0.55 ceiling, the 0.60 perceptibility floor, and the resulting no-selector decision are one decision thread: the product first proved that weather/time modes were overstated, then proved that replacement shelter-weight stops are either too subtle to matter or too shelter-dominant to remain honest. Therefore no honest multi-stop shelter-emphasis control exists on the current evidence. Direct sub-score ranking is perceptible and honest as a separate view, with rain and heat sub-score sorts each changing top-five results in 82.61% of planning areas and top-twenty results in 97.83%, but it answers a narrower single-dimension question rather than the multidimensional composite. Recommendation: ship no mode or weighting selector for now; keep one authoritative composite score and make the sub-score breakdown prominent. If later adding a separate sort view, label it as sorting by a single sub-score, not as changing the SHIOK composite.

Dropped follow-ups: numpy cost vectors are not worth pursuing on the current machine because the saving is roughly 28 MiB per additional vector against a 63.5 GiB owner machine, while the risk is discontinuous shortest-path tie-breaking. A 1e-15 accumulated-weight difference can select a different equal-cost path with different geometry and shelter evidence, and tolerance-based metric tests would not detect that artifact drift. Revive this only if exact edge-path equality passes across the full realistic sample. QA history cleanup is also dropped for now: the working tree makes qa/ look like roughly 102 MiB of bloat, but the packed repository is about 24.6 MiB, so the clone-size problem is much smaller than the loose-file total implies. Rewriting history would invalidate every commit hash cited in this record and in release evidence, which costs more than the current packed-size benefit.

2026-08-11 - P1 licensing and attribution implementation decision:
Subagent research found that OneMap GreyLite map display requires the visible OneMap logo and Singapore Land Authority attribution markup, and that OneMap API datasets are pointed by the OneMap API Terms to the Singapore Open Data Licence v1.0. Singapore Open Data Licence v1.0 sources require conspicuous source and licence notice. LTA DataMall datasets used by SHIOK are treated as SODL inputs, while general LTA website content is not being redistributed. The audit identified the shipped sources requiring attribution as covered_linkway, overhead_bridge_underpass, bus_stops, bus_services, bus_routes, mrt_lrt_exits, train_station_codes, traffic_signals, building_points, sla_dwelling_information, ura_no_dwelling_units, planning_area_boundary, nparks_nature_ways, nparks_park_connector_loop, nparks_tracks, nparks_heritage_trees, nparks_heritage_road_green_buffers, and osm_extract.

Implementation: NOTICE now names every shipped source from the audit with publisher and licence; ATTRIBUTION.md records per-source licence URLs and derived use; README links to ATTRIBUTION.md; the web map uses non-compact OneMap attribution with the required logo markup; and the visible app source line includes © OpenStreetMap contributors, an ODbL link, and an ATTRIBUTION.md link. Overture and lamp_posts remain candidate/unshipped notes only, and leaf_area_index is documented as hash-shipped but not consumed.

Open question: whether SHIOK's published static OSM-derived data is an ODbL Produced Work or a Derivative Database under ODbL section 4.4 needing an explicit ODbL grant is unresolved and should not be treated as legal advice. Conservative reading for publication: ATTRIBUTION.md states that OSM-derived published static data is treated as ODbL-licensed.

2026-08-12 - P2 Strand 1 dead route-batch cleanup decision:
The unused route batch entry point and its pool initializer helpers were removed from `pipeline/routing.py`; `route_worker` remains because `pipeline/bus.py` calls it for bus-connector routing. The deleted `routing:` block in `pipeline/config/params.yaml` only configured those removed batch helpers and had no remaining code reader after the cleanup. No scoring formula, routing algorithm, weights, or export shape changed. P3 verification corrected the fingerprint note: commit 73add7c added this dead `routing:` block after the last publish, so removing it realigned `params.yaml` with the published bundle fingerprint `a05e9e9aac805de4a12217214ee574f6dc8813054d2fa8993a73e7d649bb1ce1`. The `pipeline/routing.py` fingerprint did change because the dead route-batch code was removed; that routing-code fingerprint delta is expected on the next provenance refresh.

2026-08-12 - P3 bus-zero investigation:
P3 found that the bus-zero defect is real at full-bundle scale: 39,786 of 95,157 SCORED rows have `subscores.bus == 0`, and 21,169 of those carry `provenance.direct_bus_fallback.best_expected_wait_min`. The median fallback wait is 0.779 minutes, so a narrow in-memory substitution would move 21,165 published totals after one-decimal rounding, with a median +20.0 composite-point delta and Spearman 0.924322063 against current totals. The recommended fix is not a blind fallback promotion. The dominant reason string is `implausible_graph_route_to_datamall_bus_stop_within_direct_radius`, and nearest-direct distances are often short, so the likely root cause is network conflation around DataMall bus stops. P5 should validate/fix bus-stop graph connectivity first, then publish either a routed bus score or an explicit partial/null state for unresolved cases. OneMap B3 validation was not completed in the P3 environment because no OneMap/DataMall/LTA credentials were present.

2026-08-12 P4 correction: about 20.280% of affected fallback-wait records have `nearest_direct_m` in `[250,305]`, which is outside `routed_max_m: 250` by construction. For those records, `implausible_graph_route_to_datamall_bus_stop_within_direct_radius` is a misleading reason label rather than evidence of a routing failure. P4 records this but does not change the published reason strings.

2026-08-12 - P4 rank-view payload scope:
The rank view now avoids the eager area-wide score fetch on every postal search and retains only compact `{postal,total,subscores}` rank records when the user opens the panel. This is the best web-only reduction available against the current static bundle. A true transferred-byte reduction needs an export-side per-area rank index, because the existing score shards are the only artifact containing the per-record sub-scores required for rank-by views. That export-side index is deferred because P4 must not touch pipeline/export behavior or move published artifacts.

2026-08-14 - P11 Windows migration portability decision:
Migration evidence must be recorded with repository-relative paths for new notes and scripts. Historical T14 paths such as `C:\shiok` and `X:\01 REPOSITORIES\SHIOK` are provenance facts only, not patterns to propagate. Fresh clones intentionally lack large ignored payloads under `raw/`, `processed/`, `web/public/data/`, and historical QA scratch directories; anchor verification after a move should first confirm Git status, Python/library identity, Node/npm identity, and focused tests before any expensive pipeline rerun. `.agents/STATE.md` and `.agents/JOURNAL.md` are currently tracked and unignored, so they can carry short handoff state, but durable product or release decisions remain in this visible `decisions.md` because repository instructions and sync-bot/dot-directory behavior make `.agents/` unsuitable as the only durable decision log.

2026-08-15 - P5 ingest and heat evidence backfill:
P5 made ingest validation fail closed on source and count validation errors, and reframed heat copy as proxy evidence rather than measured heat. Evidence is in `qa/verification/P5-ingest-and-heat.md` and `qa/verification/heat_presentation_investigation_20260812.json`. The durable decision is that heat remains a covered-route plus NParks greenery proxy until better heat or shade data exists; product copy must not imply measured thermal conditions.

2026-08-15 - P6 bus honesty and rerun timing backfill:
P6 kept direct-bus fallback as evidence of rejected candidates, not selected routed truth, and recorded that fallback provenance reaches the client for affected records. Evidence is in `qa/verification/P6-bus-honesty-and-timing.md`. The durable decision is that bus fallback evidence may explain why a bus candidate was rejected, but must not be promoted into a positive bus subscore without fixing or explicitly waiving the routing trust issue.

2026-08-15 - P7 untrusted-subscore and determinism backfill:
P7 closed the UI-warning proposal for `untrusted_subscores`: the field describes the rejected bus-fallback candidate, not the selected route, so no blanket UI warning is warranted. P7 also established same-machine determinism on T14 for the 1,200-record subset, with only expected manifest timestamp byte differences after normalization. Evidence is in `qa/verification/P7-untrusted-and-determinism.md`.

2026-08-15 - P8 provenance repair backfill:
P8 replaced full per-record scoring fingerprints with compact digest provenance and retained manifest-level resolver maps to reduce payload cost while keeping code/config traceability. Evidence is in `qa/verification/P8-provenance-repair.md`. The durable decision is that public score records should carry compact provenance digests, while full fingerprint maps live at manifest scope.

2026-08-15 - P9 input provenance backfill:
P9 added scoring-input digest provenance so score records can identify the exact postal-universe inputs used without repeating the full input map per record. Evidence is in `qa/verification/P9-input-provenance.md`. The durable decision is that input identity must be hash- and row-count-backed in manifests, not inferred from filenames.

2026-08-15 - P10 network provenance and published-input identity backfill:
P10 added network digest provenance and established that the published bundle cites the `processed\score_batches\full_rescore_20260804_205430\partitions\` partition set with 124,443 rows, not the older 124,032-row split. Evidence is in `qa/verification/P10-published-input-identity.md`. The durable decision is that the P6 scratch comparison against the 124,032-row split is not a valid published-bundle baseline; published-score comparisons must use the 124,443-row partition set cited by the active bundle.

2026-08-16 - P17 legacy provenance release standard:
The active published bundle `generated_20260805_prefer_scored_routed` predates the P8-P10 record-level provenance schema. It has source hashes, five legacy scoring fingerprints, and complete subscore status, but it does not carry the later full 18-file fingerprint set, record-level scoring fingerprint digests, scoring-input provenance, or network provenance. P11-P16 established that score values, coordinates, route origins, and input identity were independently checked, and P16 showed that re-exporting the preserved full-rescore chunks can preserve sampled score values but cannot create missing provenance honestly. The release standard is therefore changed: readiness reports legacy provenance as a distinct `legacy` state rather than a failed artifact when the missing capability was never recorded and no internal inconsistency is present. Internally inconsistent provenance, including the P10 stale-resume shape where `scoring_fingerprint_changed_during_run` is true, remains a release-blocking `failed` state. No full E14 rescore is approved merely to backfill provenance fields for an already verified legacy bundle.

2026-08-16 - P20 source freshness and lamp overlay gate:
Source freshness is a reporting signal, not a corruption signal. `pipeline/config/sources.yaml` now declares expected cadence and staleness thresholds by source kind, and `run.py check` reports overdue source manifests without treating staleness alone as a failed hash or changed input. The UI must disclose that the address universe remains the frozen v1 2020 SLA-derived postal set, because P19 measured a small but real recent-public-source miss signal and users choosing where to live should see that limitation before interpreting the score.

Lamp posts remain a separate map-layer candidate, not a score input. The fetched LTA lamp-post source is current and hashed, but it exists only as a 41,907,845-byte raw GeoJSON with 126,144 point features and is not present in the browser bundle. Shipping a night-safety overlay therefore requires a new derived public data artifact or tile/index strategy; it should not be smuggled in as React-only code or as an untracked mutation of the existing published bundle.

2026-08-16 - P21 lamp overlay artifact strategy:
The lamp overlay artifact strategy is compact H3-bucketed point tiles, not one monolithic GeoJSON in the browser bundle. `run.py lamp-overlay` builds a versioned output directory from the existing raw lamp source and refuses to write into a non-empty output path, preserving the project's versioned-artifact rule. The measured H3 resolution 8 preview from the current 126,144-point source produced 700 tile JSON files plus one manifest, 3,146,697 bytes total, with the largest tile at 794 points / 18,908 bytes. That is small enough for viewport-based fetching in a future map toggle. It is not yet a shipped public artifact: moving this under `web/public/data/` and wiring the React map layer are the next owner-visible steps, and must use a new versioned directory rather than mutating any existing bundle.

2026-08-16 - P22 lamp overlay browser layer:
Lamp posts ship as an optional map evidence overlay, not as a scoring input and not as a change to the locked SHIOK score. The public artifact path is the new versioned directory `web/public/data/lamp_posts_v1/`, built from the existing hashed raw lamp GeoJSON into H3 resolution 8 point tiles. The browser fetches the overlay by viewport tile only when the user enables the `Lamp posts` layer and the map is zoomed in, so the 126,144-point source is not loaded into the initial page or into the default whole-island map view. This is a product-visible delivery step because it exposes the current night-lighting source directly on the route map while preserving the existing score bundle and all route evidence.

2026-08-16 - P23 Leaf Area Index provenance policy:
NParks Leaf Area Index is a species/generic reference table, not route-level geometry. The raw XLSX has a version sheet, an explanatory calculation sheet, and a 1,609-row plant list with species names and generic LAI values, but no coordinates, polygons, or network-edge coverage. Wiring it into the current shade proxy would require a separate species-located canopy inventory and model design, plus a network rebuild and rescore; doing that implicitly from a reference table would overstate the evidence. Future score records therefore exclude `leaf_area_index` from per-record score `source_hashes`. `raw/manifest.json` and source freshness can still track the file as an upstream reference candidate, but score provenance now names only sources that affect scoring or route evidence.

2026-08-16 - P24 no-transit partial-score policy:
`NO_TRANSIT_IN_RANGE` is a subscore availability state, not by itself proof that every other route-evidence term is unusable. Future scoring therefore keeps the locked weight vector unchanged and does not renormalize: unavailable subscore terms, including access beyond the zero-credit distance, contribute zero under their locked weights while any available bus, shelter, heat, and crossing evidence still contributes normally. Records with numeric route evidence and at least one null subscore publish as `SCORED_PARTIAL`; records with no numeric candidate because no candidate was selected, no route connected, or every numeric route was rejected by trust gates remain `NO_TRANSIT_IN_RANGE`. This changes future score fingerprints because `pipeline/scoring.py` is fingerprinted; it does not mutate the existing published bundle and requires an owner-approved batch rescore/export before affecting production data.

2026-08-16 - P27 score availability disclosure:
The browser title card must disclose score availability from `manifest.provenance.record_count` and `state_counts`, not from hand-maintained copy. The active bundle has 95,157 fully scored records out of 124,443, leaving 29,286 records (23.534%) that are partial, not-yet-scored, or beyond current transit range and therefore do not render a full score. This is a user-facing product limitation disclosure, not a data-corruption signal; it changes only web copy and tests, not scoring, weights, exports, inputs, or public data artifacts.

2026-08-16 - P28 night-lighting layer label:
The lamp-post overlay remains a raw LTA point layer underneath, but its browser control should be user-facing as `Night lighting`. That aligns the visible map layer with the product story: lamp posts are evidence for night lighting, not a score term and not a raw-data inspection mode. The source/layer ids and `web/public/data/lamp_posts_v1/` artifact contract stay unchanged, so this is a copy-only web change with no scoring, export, input, public-data, or weight movement.

2026-08-16 - P29 night-lighting accessibility state:
The night-lighting overlay must be represented in the route map's non-visual summary when enabled. The visible map still uses the existing lamp-post tiles and layer ids, but the screen-reader summary now names whether the overlay is on and how many lamp points are loaded in the current view. This keeps the layer accessible without adding visible instructional copy or changing scoring, exports, inputs, public data, or locked weights.

2026-08-16 - P30 locked-score visual priority:
The browser must keep the locked 0-to-100 composite visible but visually secondary to route shelter evidence. P30 reduces the header score badge numeric size and raises the shelter-evidence headline so the covered-walkway percentage leads the card. This is a presentation-only change: it does not alter `score.total`, the four-row locked-weight breakdown, ranking logic, exports, inputs, public data, or `weights.yaml`.

2026-08-16 - P31 exposed-gap map focus:
Exposed gaps should be inspectable as map evidence, not just read as coordinates. The score card now turns each top exposed gap with coordinates into a keyboard-accessible control that centers the route map on that gap, while preserving the existing gap length/coordinate copy. This is a browser interaction change only; it does not alter route geometry, exposure-gap data, scoring, exports, inputs, public data, or locked weights.

2026-08-16 - P32 active exposed-gap map highlight:
After an exposed gap is selected from the score card, the route map should show which coordinate was selected rather than only panning to it. The browser now derives a transient `active-exposure-gap` point from the selected gap latitude/longitude and renders it as a map ring layer. This is presentation-only map evidence: it does not change the exposure-gap route geometry, source records, scoring, exports, inputs, public data, or locked weights.

2026-08-16 - P33 exposed-gap marker lifecycle:
The active exposed-gap marker is valid only for the route context that produced it. Changing the displayed route mode, transit mode, or selected transit stop clears the focused exposed gap so the map cannot keep showing a marker from a previous route. This keeps the shelter-evidence interaction honest without changing route geometry, scoring, exports, inputs, public data, or locked weights.

2026-08-16 - P34 shelter-first metadata:
The browser metadata should match the product's settled presentation, not the earlier five-term composite framing. The page description now leads with covered-walkway exposure gaps and night-lighting evidence, and names the locked SHIOK score as secondary. This changes only discoverability copy; it does not alter UI scoring, exports, inputs, public data, or locked weights.

2026-08-16 - P35 selected exposed-gap map summary:
Map evidence must be available to non-visual users when it becomes visible evidence. The active exposed-gap marker now contributes a coordinate sentence to the route map's screen-reader summary, matching the visual ring layer added in P32. This is a browser accessibility change only; it does not alter exposure-gap geometry, scoring, exports, inputs, public data, or locked weights.

2026-08-16 - P36 frozen postal-universe copy:
The title card should not imply that the address universe is current merely because route evidence has a current bundle date. The visible freshness line now says `Route evidence as of ...`, and the address-universe caveat names the frozen v1 source as a June 2020 OneMap-derived postal scrape. This is an honesty-copy change only; it does not alter manifests, inputs, scoring, exports, public data, or locked weights.

2026-08-16 - P37 missing postal score copy:
When a searched postal has no score record, the detail card should explain that no route evidence is published for that postal in the frozen June 2020 address universe, rather than only saying `not yet scored`. This keeps the local failure state aligned with the title-card caveat. It changes only browser copy and render tests; it does not alter search, scoring, exports, inputs, public data, or locked weights.

2026-08-16 - P38 shelter-first title card:
The title-card subtitle should match the settled product framing that route shelter evidence leads and the locked composite is secondary. The visible subtitle is now `Shelter-first walks to transit` instead of the older generic `Singapore walk-to-transit comfort`. This is a browser copy change only; it does not alter scoring, exports, inputs, public data, or locked weights.

2026-08-16 - P39 empty score-panel route evidence copy:
The score panel's pre-search empty state should introduce the product as sheltered route evidence, not as a generic comfort score. The visible prompt now asks users to search a Singapore postal code to inspect sheltered walk evidence to transit. This is a browser copy change only; it does not alter search behavior, scoring, exports, inputs, public data, or locked weights.

2026-08-16 - P40 route evidence panel accessibility:
The result card's accessible region and live status should name route evidence first, matching the visible shelter-first framing. The panel is now announced as `Route evidence panel`, and its no-selection and loaded statuses use route-evidence wording while still announcing the locked composite score when a score exists. This is a browser accessibility-copy change only; it does not alter scoring, exports, inputs, public data, or locked weights.

2026-08-16 - P41 browser smoke route evidence selector:
The browser smoke launch check must query the result card by the same accessible label the UI now exposes. Its card selector now targets `Route evidence panel` instead of the obsolete `Score panel`, with a packaging test pinning the selector. This is a QA-script compatibility change only; it does not alter scoring, exports, inputs, public data, deployment, or locked weights.

2026-08-16 - P42 route evidence reasons label:
The small reason-list chips explain the route evidence that produced or limited the selected result, while the separate breakdown section owns the locked score. The reason-list accessible label is now `Route evidence reasons` instead of `Score reasons`; `Score breakdown` remains unchanged for the locked-score section. This is a browser accessibility-copy change only; it does not alter scoring, exports, inputs, public data, or locked weights.

2026-08-16 - P43 browser smoke visible-text matching:
Browser smoke `--must-include` checks should match what users can see, even when CSS changes text case or whitespace in `innerText`. The smoke checker now normalizes case and whitespace before comparing required text against the result card and map summary. This is a QA-script robustness change only; it does not alter scoring, exports, inputs, public data, deployment, or locked weights.

2026-08-16 - P44 browser smoke route-evidence output names:
Browser smoke output should use the same route-evidence terminology as the UI. The canonical smoke JSON now includes `route_evidence_panel_loaded` and `route_evidence_panel_excerpt`, while retaining the older `score_panel_loaded` and `score_panel_excerpt` keys as compatibility aliases for existing QA artifacts or scripts. This is a QA-script schema compatibility change only; it does not alter browser rendering, scoring, exports, inputs, public data, deployment, or locked weights.

2026-08-16 - P45 README shelter-first framing:
The repository introduction should describe the shipped product promise, not the pre-P18 five-term comfort-score framing. The README now leads with the user's question, the covered-walkway ratio, exposed gaps on real routed paths, night-lighting evidence, and the locked SHIOK score as secondary. This is documentation only; it does not alter browser rendering, scoring, exports, inputs, public data, deployment, or locked weights.

2026-08-16 - P46 night-lighting score separation:
Night lighting is a map evidence layer backed by LTA lamp-post points, not a scoring term and not a mutation of the locked SHIOK score. The browser toggle now has visible and screen-reader-linked copy stating that it is map evidence only and not part of the locked score. This is a browser copy/accessibility change only; it does not alter lamp tiles, scoring, exports, inputs, public data, deployment, or locked weights.

2026-08-16 - P47 heat-proxy evidence wording:
Heat copy should stay weaker than measured thermal or route-level canopy evidence. The title card now says `Heat proxy: shelter + sparse NParks greenery`, and route-detail copy says `Heat proxy evidence` rather than generic score evidence. This keeps the browser aligned with the P5/P23 policy that current heat evidence is covered-walkway dominated with only sparse NParks greenery proxy support. This is browser copy only; it does not alter scoring, shade proxy geometry, exports, inputs, public data, deployment, or locked weights.

2026-08-16 - P48 clicked-stop preview failure disclosure:
Clicked transit stops without precomputed route geometry use a preview path while the browser asks OneMap for a walking route. If that route is still loading or cannot be returned, the result card must say so instead of silently showing a straight-line preview as if it were equivalent route evidence. The browser now reports loading and unavailable preview states for arbitrary clicked stops, while preserving precomputed bundle candidates as authoritative. This is browser state/copy only; it does not alter OneMap API behavior, scoring, exports, inputs, public data, deployment, or locked weights.

2026-08-20 - P50 route-evidence footer:
The page footer should not reintroduce the old comfort-index framing after the title card, result panel, README, and metadata have moved to shelter-first route evidence. The visible footer now says `Source-derived route evidence.` instead of `Source-derived comfort index.`. This is browser copy only; it does not alter scoring, exports, inputs, public data, deployment, or locked weights.

2026-08-20 - P51 night-lighting overlay status:
The night-lighting map summary should distinguish overlay lifecycle states instead of collapsing them into a single `no lamp points loaded` sentence. The non-visual map summary now reports whether the overlay is off, below the zoom threshold, loading LTA lamp-post points, empty for the current view, loaded with a point count, or unavailable. This keeps the browser honest about a viewport/zoom-loaded evidence layer without changing lamp tiles, scoring, exports, inputs, public data, deployment, or locked weights.

2026-08-20 - P52 quantified postal-universe caveat:
The title-card address-universe caveat should cite the measured P19 public-sample miss signal instead of leaving `newer completions may be missing` completely unquantified. The browser now states that the recent public-sample check found 8 missing rows out of 976 HDB completion and MCST proxy rows from 2021-2026 with postals. This is an honesty-copy change only; it does not alter the frozen v1 universe, scoring, exports, inputs, public data, deployment, or locked weights.

2026-08-20 - P53 score-coverage state breakdown:
The score-coverage line should explain what the non-full records are when the manifest carries complete state counts. The browser now expands the live-bundle coverage line into partial, beyond-current-transit-range, and not-yet-scored counts, while retaining the older generic fallback for incomplete manifests. This is browser disclosure copy only; it does not alter manifests, scoring, exports, inputs, public data, deployment, or locked weights.

2026-08-20 - P54 locked-score live-region wording:
The route-evidence panel's screen-reader status should match the visual product hierarchy: route evidence leads, and the 0-to-100 composite is a locked secondary score. The live-region announcement now says `Locked score ...` instead of generic `Score ...`. This is accessibility copy only; it does not alter scoring, exports, inputs, public data, deployment, or locked weights.

2026-08-20 - P55 locked-score rank label:
The rank selector should use the same product label as the score breakdown and live-region status. The overall ranking option is now `Locked SHIOK score` instead of `Overall SHIOK`; ranking behavior is unchanged. This is browser copy only; it does not alter scoring, exports, inputs, public data, deployment, or locked weights.

2026-08-20 - P56 rank helper copy:
The rank panel helper should describe the overall view as a locked score order, not as an authoritative composite order. The visible helper now says `Locked score order.` while the single-subscore helper still says the SHIOK score is unchanged. This is browser copy only; it does not alter ranking behavior, scoring, exports, inputs, public data, deployment, or locked weights.

2026-08-20 - P57 manifest-only freshness reporting:
Source freshness should be reportable without fetching, ingesting, or hashing upstream data. The fetch module now supports `check --freshness-only`, which reads the existing raw manifest and source freshness policy to print current/stale/manual/unknown source status. This is operational reporting only; it does not alter source cadence thresholds, inputs, exports, public data, scoring, deployment, or locked weights.

2026-08-20 - P58 source freshness policy coverage:
Every configured source must resolve to an expected freshness cadence; every non-manual source must also resolve to a numeric stale-after-days threshold. This is now enforced by a config-level test so future sources cannot silently fall into `unknown_policy` freshness status. This is test coverage only; it does not alter source thresholds, inputs, exports, public data, scoring, deployment, or locked weights.

2026-08-20 - P59 source freshness snapshot:
The manifest-only freshness snapshot reports 12 current sources, 6 stale sources, 2 manual sources, and 1 source with unknown age. The stale sources are traffic_signals, planning_area_boundary, nparks_nature_ways, nparks_tracks, nparks_heritage_trees, and nparks_heritage_road_green_buffers; overture_addresses_sg_candidate has unknown age because it is a candidate source not present in the raw manifest. The core delivery sources checked separately — covered_linkway, lamp_posts, and bus_stops — are current. This is evidence only; it does not alter inputs, thresholds, exports, public data, scoring, deployment, or locked weights.

2026-08-20 - P60 title-card source freshness:
The title card should expose the P59 freshness result in user-facing language, not only in verification evidence. The browser now states that shelter, bus stops, and night lighting are current while 6 supporting sources are stale. This is browser copy only; it does not alter freshness thresholds, inputs, exports, public data, scoring, deployment, or locked weights.

2026-08-20 - P61 stale source category copy:
The source freshness disclosure should name the stale supporting-source categories rather than only giving a count. The browser now says the stale supporting sources include traffic signals and some greenery or boundary references, while shelter, bus stops, and night lighting remain current. This is browser copy only; it does not alter freshness thresholds, inputs, exports, public data, scoring, deployment, or locked weights.

2026-08-20 - P63 OSM postcode coverage:
Live Overpass measurement found 25,879 distinct valid six-digit Singapore `addr:postcode` values, of which 25,873 overlap the frozen 124,443-postal universe. That is 20.791% coverage of the frozen universe, with only 6 OSM-only valid postcodes. OSM remains useful as a geometry source, but this measurement argues against treating Overpass `addr:postcode` as the primary current address-registry source for postal-universe v2. Evidence is tracked at `qa/verification/P63-osm-postcode-coverage.md`. This is evidence and product-source policy only; it does not alter inputs, exports, public data, scoring, deployment, or locked weights.

2026-08-20 - P64 OneMap enumeration feasibility:
OneMap Search should be used to validate and geocode candidate postals, not to enumerate the national postal universe from scratch. The official docs bundle describes Search as a keyword-filtered endpoint requiring `searchVal`, and the read-only probe showed exact postal lookup works while broad or wildcard-style queries are either small, paginated result sets or immediately rate-limited. Postal-universe v2 should therefore be candidate-source-first: use free current sources such as HDB Property Information, SLA/URA, BCA MCST, and any approved address candidate source to propose rows, then pass bounded candidates through OneMap Search under explicit token/rate controls. Evidence is tracked at `qa/verification/P64-onemap-enumeration-feasibility.md`. This is evidence and source-architecture policy only; it does not alter inputs, exports, public data, scoring, deployment, or locked weights.

2026-08-20 - P65 README universe status:
The README should expose the current universe policy at onboarding time instead of requiring a reader to reconstruct it from P19, P63, and P64 evidence. It now states that the 124,443-record universe is frozen v1, cites the 8/976 HDB completion and MCST proxy miss signal, records that live OSM covers only 25,873 frozen postals, and states that OneMap Search is candidate validation/geocoding rather than national enumeration. This is documentation only; it does not alter inputs, exports, public data, scoring, deployment, or locked weights.

2026-08-20 - P66 readiness source-policy summary:
The production-readiness report should carry the settled postal-universe source policy directly, not only expose it through README and verification files. Its feature summary now states that the canonical 140k postal universe remains unclaimed because frozen v1 is the 124,443-record June 2020 OneMap-derived universe, P19 measured 8 missing HDB completion and MCST proxy rows out of 976 rows with postals, P63 measured live OSM `addr:postcode` at only 25,873 frozen postals, and P64 showed OneMap Search validates bounded candidates but is not an enumerator. A separate readiness key records the v2 policy: candidate-source-first current free sources, then bounded OneMap Search validation under token and rate controls. This is operational reporting only; it does not alter inputs, exports, public data, scoring, deployment, or locked weights.

2026-08-20 - P67 batch-plan source-policy output:
The dry-run batch planner should expose the same postal-universe source policy as readiness, because it is the operational gate a future full geocode/scoring batch will consult before any expensive run. `pipeline.batch_plan` now emits a `source_policy` block stating that frozen v1 remains the 124,443-record June 2020 OneMap-derived universe, OSM `addr:postcode` is not sufficient as a primary registry, OneMap Search is candidate validation/geocoding rather than national enumeration, and v2 requires candidate-source-first current free sources followed by bounded OneMap Search validation under token/rate controls. The human-approval blocker now names frozen v1 and the candidate-source-first v2 approval requirement. This is dry-run reporting only; it does not alter inputs, exports, public data, scoring, deployment, or locked weights.

2026-08-20 - P68 MCST proxy wording:
P19's private-strata source is BCA MCST constitution date, which is a useful open-data proxy for private strata onboarding but not a direct project completion or TOP date. User-facing and readiness copy should therefore describe the P19 denominator as `HDB completion and MCST proxy rows`, not generic `completions`. This is wording accuracy only; it does not alter the P19 measurement, frozen v1 universe, inputs, exports, public data, scoring, deployment, or locked weights.

2026-08-20 - P69 MCST terminology consistency:
Non-evidence tracked files should use the P68 wording consistently. Stale completion-only terminology was removed from `.agents/STATE.md` and the older P65 decision text; immutable `qa/verification/` history is left unchanged, and the old generic browser phrase remains only inside negative regression assertions. This is terminology consistency only; it does not alter the P19 measurement, inputs, exports, public data, scoring, deployment, or locked weights.

2026-08-20 - P70 API credential readiness:
Production readiness should expose whether local API credentials are present before any OneMap or LTA work starts. The readiness report now includes a non-secret `environment` block that reports only boolean presence and missing variable names for `LTA_DATAMALL_ACCOUNT_KEY`, `ONEMAP_EMAIL`, and `ONEMAP_PASSWORD`; missing values produce warnings but do not block static release checks. On dev-host-2.example at P70, all three variables are present. This is operational reporting only; it does not call APIs, alter inputs, exports, public data, scoring, deployment, or locked weights.

2026-08-20 - P71 batch-plan API credential readiness:
`pipeline.batch_plan` should load `.env` when invoked directly, matching other pipeline entrypoints, before reporting API credential readiness. Before P71, `scripts.production_readiness.environment_readiness()` saw all three credentials through imported pipeline dotenv side effects, but `pipeline.batch_plan.api_environment_readiness()` saw none because the module did not load `.env` itself. Batch planning now loads `.env`, emits a non-secret `api_environment` block, and warns on missing LTA/OneMap variables without leaking values. This is dry-run reporting only; it does not call APIs, alter inputs, exports, public data, scoring, deployment, or locked weights.

2026-08-20 - P72 night-lighting overlay release guard:
Because the browser exposes `/data/lamp_posts_v1/` as the night-lighting layer, production readiness must verify that the local deploy source contains a valid lamp overlay artifact before release. The guard checks the gitignored public artifact's manifest, source identity, nonzero point count, tile index length, referenced tile files, and tile byte totals, and blocks readiness if the artifact is missing or internally inconsistent. The current local artifact passes with 700 tiles and 126,144 lamp points. This is static release gating only; it reads but does not modify `web/public/data/`, does not call APIs, does not alter inputs, exports, scoring, deployment, or locked weights.

2026-08-20 - P73 night-lighting source disclosure:
The night-lighting layer note should name the lamp-post evidence scale and source date, not only say that the layer is map evidence outside the locked score. The browser now states that the LTA lamp-post layer has 126,144 points and that the source was last modified on 7 Jul 2026, while retaining the locked-score separation. The committed test suite uses temporary lamp-overlay fixtures rather than requiring the gitignored `web/public/data/lamp_posts_v1/` artifact to exist in a fresh clone; the local artifact proof remains in readiness evidence. This is browser copy and test hardening only; it reads but does not modify `web/public/data/`, does not alter inputs, exports, scoring, deployment, or locked weights.

2026-08-20 - P74 visible night-lighting layer status:
The night-lighting overlay status should be visible when the layer is on, not only present in the screen-reader map summary and debug output. The map now renders the existing status text for zoom-in, loading, unavailable, empty, and in-view states as a small overlay status, while keeping the same text in the non-visual map summary. This is browser UI only; it does not alter the lamp artifact, inputs, exports, scoring, deployment, or locked weights.

2026-08-20 - P75 local data artifact documentation:
The README should state that fresh clones lack gitignored local payloads and that the night-lighting layer depends on the separate local `web/public/data/lamp_posts_v1/` artifact. It now documents the active score bundle path, the lamp overlay artifact shape and source date, the requirement to run production readiness before any publish attempt, and the rule that existing public data directories must not be mutated to repair missing artifacts. A focused README test guards the universe-source policy and local lamp overlay deployment contract. This is documentation and test coverage only; it does not alter inputs, public data, exports, scoring, deployment, or locked weights.

2026-08-20 - P76 source freshness in production readiness:
Production readiness should surface the same manifest-only source freshness policy as `run.py check --freshness-only`, because release review needs to see stale and unknown-age sources without running any fetch, ingest, network build, scoring, export, or upstream probe. The readiness report now includes a non-blocking `source_freshness` block and unresolved warning when local `raw/manifest.json` and `pipeline/config/sources.yaml` show stale, unknown-policy, or unknown-age sources. Missing local freshness inputs remain non-blocking for fresh clones, because the signal is release context rather than data-corruption proof. Current dev-host-2.example status is 12 current, 6 stale, 2 manual, and 1 unknown-age source. This is operational reporting only; it reads but does not modify inputs, public data, exports, scoring, deployment, or locked weights.

2026-08-20 - P77 exposed-gap total disclosure:
The route evidence panel should summarize the total open-air burden, not only name the longest individual exposed gap. The browser now shows total exposed metres, recorded exposed-gap count, and whether the visible list is complete or only the longest three gaps. This keeps the covered-walkway/exposure-gaps artifact as the headline while avoiding a long uncontrolled list in the score card. This is browser presentation only; it does not alter inputs, public data, exports, scoring, deployment, or locked weights.

2026-08-20 - P78 score-coverage wording:
The title-card score-coverage line should explain missing full scores in user-facing route-evidence language rather than internal score-state shorthand. It now says `full route scores`, `with partial route evidence`, `beyond current transit range`, and `awaiting scoring`, preserving the same manifest-derived counts. This is browser copy only; it does not alter manifests, inputs, public data, exports, scoring, deployment, or locked weights.

2026-08-20 - P79 transit-target availability labels:
The MRT/LRT and bus target tabs should tell users whether that target already has route evidence before they switch modes. The transit target control now labels each option as `selected route`, `route evidence`, or `no route evidence` based on the existing record and route-option paths. This is browser presentation only; it does not alter routing, inputs, public data, exports, scoring, deployment, or locked weights.

2026-08-20 - P80 night-lighting zoom disclosure:
The night-lighting layer note should tell users that lamp points load only after the overlay is enabled and the map is zoomed into a neighbourhood. The browser note now says to switch on and zoom in before expecting points, while preserving the source count, source date, and locked-score separation. This is browser copy only; it does not alter the lamp artifact, inputs, public data, exports, scoring, deployment, or locked weights.

2026-08-20 - P81 snap-connector wording:
Route details should explain endpoint connector distance in user-facing graph language, not vague map language. The browser now labels the value `Snap connector` and explains that it is the short link from the postal or transit point onto the walking graph. This is browser presentation only; it does not alter route geometry, inputs, public data, exports, scoring, deployment, or locked weights.

2026-08-20 - P82 alternate-stop distance delta:
The nearby-transit picker should make alternate-stop tradeoffs concrete when a user selects a non-best stop. Its comparison note now keeps the straight-line caveat and adds the metre delta, for example `42% farther than best (+42 m straight-line)`. This is browser presentation only; it does not alter candidate ranking, routing, inputs, public data, exports, scoring, deployment, or locked weights.

2026-08-20 - P83 planning-area rank disclosure:
The rank panel should say that its comparison set is the selected postal's planning area, because `fetchRankRecordsForPostalArea()` loads the area shard and split shard parts rather than a national ranking. The visible helper, loading text, empty state, and screen-reader rank status now say `planning-area`. This is browser presentation only; it does not alter ranking order, scoring, exports, inputs, public data, deployment, or locked weights.

2026-08-20 - P84 preview bundle-score disclosure:
Clicked-stop previews should identify the score limitation as a bundle status, not just say `Not scored`. The preview summary now shows `Bundle score: Preview only`, matching the existing note that a clicked-stop OneMap preview is not an authoritative SHIOK score until the offline scoring pipeline includes it. This is browser presentation only; it does not alter live-route scoring logic, published scores, inputs, exports, public data, deployment, or locked weights.

2026-08-20 - P85 locked-score badge label:
The header score badge should identify its number as the locked score instead of displaying a bare 0-to-100 value. The badge now includes a small `Locked score` label while keeping the number visually smaller than the shelter evidence headline. This is browser presentation only; it does not alter scores, ranking, inputs, exports, public data, deployment, or locked weights.

2026-08-20 - P86 search postal hint:
The search input should tell users that direct postal lookup expects a six-digit postal code. The visible placeholder and accessible label now say `Search address or 6-digit postal` while leaving OneMap address search and direct postal behavior unchanged. This is browser copy only; it does not alter search behavior, inputs, scoring, exports, public data, deployment, or locked weights.

2026-08-20 - P87 search no-results guidance:
Address search should not fail silently when OneMap returns zero results. After a submitted address search with no results, the UI now shows a non-alerting guidance message suggesting a six-digit postal code and noting that newer completions may still be outside the frozen score bundle. This is browser behavior/copy only; it does not alter OneMap query behavior, inputs, scoring, exports, public data, deployment, or locked weights.

2026-08-20 - P88 sheltered route label:
The selected higher-shelter route should not be labeled simply `Covered`, because a route can still be partly exposed. User-facing route labels now say `Sheltered`, `Sheltered route`, and `Sheltered walk`, while the measured coverage percentage remains the source of truth. This is browser copy only; it does not alter route selection behavior, geometry, scoring, exports, public data, deployment, or locked weights.

2026-08-20 - P89 bundle score availability wording:
The manifest-derived score-coverage disclosure should read as availability context for the frozen bundle, not as the product headline. It now starts `Bundle score availability` while preserving the same manifest-derived counts and missing-score breakdown. This is browser copy only; it does not alter manifest parsing, counts, scoring, exports, inputs, public data, deployment, or locked weights.

2026-08-20 - P90 night-lighting score separation:
The night-lighting overlay status should repeat that lamp points are map evidence outside the locked score, not only the title-card layer note. Every non-off night-lighting status now ends with `Map evidence only; not part of the locked score.` This is browser copy only; it does not alter lamp overlay loading, tiles, inputs, exports, public data, scoring, deployment, or locked weights.

2026-08-20 - P91 route-display announcement:
The score-card live region should announce the default route display with the user-facing route concept, not the internal `shiokest` mode token. It now announces `Route display sheltered` for the selected higher-shelter route while keeping `shortest` and `both routes` distinct. This is browser accessibility copy only; it does not alter route selection, geometry, scoring, exports, public data, deployment, or locked weights.

2026-08-20 - P92 map summary sheltered-route wording:
The map's non-visual route summaries should use the same `sheltered route` language as the score card and route controls. Screen-reader map labels and summaries now say `sheltered route`, `shortest and sheltered routes`, and `sheltered-route segments` instead of `covered route` / `covered-route segments`. This is browser accessibility copy only; it does not alter map layers, route IDs, geometry, scoring, exports, public data, deployment, or locked weights.

2026-08-20 - P93 score reason sheltered-route wording:
The score-card reason chips should not describe the selected higher-shelter route as a `covered route`, because the measured route can still contain exposed gaps. The sheltered-percentage reason now says `sheltered on sheltered route`, matching the route controls, live region, and map summaries. This is browser copy only; it does not alter score reasons selection, scores, geometry, exports, public data, deployment, or locked weights.

2026-08-20 - P94 bundle-score reason copy:
The score-card reason chips should describe unavailable scores in product terms, not implementation terms. Awaiting-score records now say `Awaiting offline bundle scoring`; unavailable route/score records say `Bundle score unavailable`; and partial breakdown records say `Bundle score incomplete`. This is browser copy only; it does not alter score-state classification, scoring, route evidence, exports, public data, deployment, or locked weights.

2026-08-20 - P95 offline-bundle state notes:
Score-state notes should use the same bundle-scoring language as the reason chips. Clicked-stop previews now say they are not authoritative until an offline bundle includes them, and `NOT_YET_SCORED` records say they are awaiting offline bundle scoring instead of needing pipeline scoring evidence. This is browser copy only; it does not alter score-state classification, preview routing, scoring, exports, public data, deployment, or locked weights.

2026-08-20 - P96 live-preview provenance copy:
Client-side clicked-stop preview records should carry the same offline-bundle language as the browser notes. Their provenance reason now says `SHIOK scores come from offline bundle scoring` instead of `offline pipeline bundle`. This is preview-record copy only; it does not alter live route segmentation, score-state classification, authoritative bundle data, exports, public data, deployment, or locked weights.

2026-08-20 - P97 sheltered-language follow-through:
Tracked support files should not keep the old `covered route` framing after the browser moved to `sheltered route`. Browser smoke checks now expect `Sheltered` / `Sheltered route`, attribution describes bridge/underpass geometry as sheltered-route connectors, the section 10 proposal uses `Sheltered walk`, and the heat-presentation analysis refers to covered-walkway shelter rather than a covered route. This is docs/test/proposal copy only; it does not alter route IDs, map layers, scoring, exports, public data, deployment, or locked weights.

2026-08-20 - P98 locked-score breakdown copy:
The score-card breakdown should be framed as route evidence plus the locked score, not as a generic score/composite breakdown. The aria label now says `Route evidence and locked score breakdown`, partial records say `Partial bundle score`, missing totals say `No locked score`, and the bus fallback caveat says `Locked score caveat`. This is browser/proposal copy only; it does not alter score-state classification, displayed values, ranking, scoring, exports, public data, deployment, or locked weights.

2026-08-20 - P99 locked-score sort copy:
The locked-score row should not describe the release sorting value as a `locked composite` in user-facing copy. It now says `Use this locked score to sort the current bundle`, and the section 10 proposal says `locked score` instead of `locked composite score` / `Locked composite`. This is browser/proposal copy only; it does not alter displayed values, ranking behavior, scoring, exports, public data, deployment, or locked weights.

2026-08-20 - P100 measured universe caveat:
The title-card address-universe caveat should state that measured recent-source misses exist, because the browser already shows the P19 8-of-976 HDB completion and MCST proxy miss count on the next line. This keeps the frozen v1 disclosure empirical instead of speculative. This is browser copy only; it does not alter search behavior, scoring, exports, inputs, public data, deployment, or locked weights.

2026-08-20 - P101 measured no-results copy:
Submitted address searches with no OneMap result should use the same measured frozen-universe limitation as the title card. The no-results status now says the frozen score bundle has measured recent-source misses while still advising users to try a 6-digit postal code. This is browser copy only; it does not alter OneMap query behavior, search routing, scoring, exports, inputs, public data, deployment, or locked weights.

2026-08-20 - P102 frozen-v1 awaiting-score copy:
The not-yet-scored postal state should use the same frozen v1 address-universe framing as the title card and outside-bundle state. It now says the postal is in the frozen v1 address universe but the current offline bundle has not scored it yet, with compact labels No full score in this bundle and Awaiting bundle score. This is browser copy only; it does not alter state classification, search behavior, scoring, exports, inputs, public data, deployment, or locked weights.

2026-08-20 - P103 published-bundle preview authority copy:
Live clicked-stop preview copy should describe authoritative SHIOK scores as coming from the published score bundle rather than from offline bundle scoring. The rendered preview note now says a clicked-stop route is not authoritative until it is included in a published score bundle, while the live preview provenance reason says authoritative scores come from the published score bundle. This is browser/provenance-copy only; it does not alter live preview route calculations, score values, state classification, scoring, exports, inputs, public data, deployment, or locked weights.

2026-08-20 - P104 published-bundle awaiting-score copy:
The not-yet-scored postal note should use the same published-bundle authority framing as clicked-stop previews. It now says the postal is in the frozen v1 address universe but the current published bundle has not scored it yet, replacing the remaining live current offline bundle phrase. This is browser copy only; it does not alter state classification, search behavior, scoring, exports, inputs, public data, deployment, or locked weights.

2026-08-20 - P105 no-transit range copy:
No-transit reason chips should describe the current product limitation directly instead of using vague threshold language. Candidate-selection failures now say Outside current transit-candidate limits, and no-walk cases say nearby transit may still exist beyond the 1.2 km scoring range. This is browser copy only; it does not alter transit candidate selection, routing, state classification, scoring, exports, inputs, public data, deployment, or locked weights.

2026-08-20 - P106 live announcement no-full-score copy:
The score-card live region should use the same null-score language as the visible score-state copy. It now announces null locked scores as `no full score in this bundle` instead of `not scored`. This is accessibility/browser copy only; it does not alter state classification, score values, ranking, scoring, exports, inputs, public data, deployment, or locked weights.

2026-08-20 - P107 no-transit route-evidence copy:
The graph-disconnected no-transit note should describe missing bundle route evidence, not the internal walking graph. It now says transit candidates exist but this bundle has no connected walking route evidence yet. This is browser copy only; it does not alter routing, graph construction, transit candidate selection, state classification, scoring, exports, inputs, public data, deployment, or locked weights.

2026-08-20 - P108 snap connector route-evidence copy:
The snap connector route-detail note should use route-evidence language rather than saying the connector links onto the walking graph. It now says the short link connects the postal or transit point onto mapped walking-route evidence. This is browser copy only; it does not alter connector computation, route geometry, state classification, scoring, exports, inputs, public data, deployment, or locked weights.

2026-08-20 - P109 not-yet-scored heading copy:
The not-yet-scored detail heading should use the same published-bundle state language as the reason chips and live region. It now says No full score in this bundle instead of Location Evidence Missing. This is browser copy only; it does not alter state classification, route evidence, score values, ranking, scoring, exports, inputs, public data, deployment, or locked weights.

2026-08-20 - P110 locked-score no-full-score value:
The locked-score row should use bundle-level null language instead of the generic Not scored value. Null locked scores now render as No full score, while null subscore rows still render as Not scored to avoid inventing component evidence. This is browser copy only; it does not alter state classification, score values, ranking, scoring, exports, inputs, public data, deployment, or locked weights.

2026-08-20 - P111 no-transit stop range copy:
The no-transit candidate-selection state should name the user-visible transit stop or exit and the 1.2 km scoring range instead of exposing `candidate` limits. It now says no transit stop is within scoring range and that no qualifying MRT/LRT exit or bus stop was found within 1.2 km, while the graph-disconnected state remains separate as missing connected walking-route evidence. This is browser copy only; it does not alter transit candidate selection, routing, state classification, scoring, exports, inputs, public data, deployment, or locked weights.

2026-08-20 - P112 direct-bus option copy:
The direct-bus fallback note should describe fallback evidence as user-facing bus options, not scoring candidates. It now says direct bus options were found while preserving the route-not-verified caveat and the locked-score bus-term caveat. This is browser copy only; it does not alter direct-bus fallback detection, bus scoring, routing, score values, exports, inputs, public data, deployment, or locked weights.

2026-08-20 - P113 bus fallback route-access copy:
The direct-bus fallback warning should keep its conservative meaning without exposing walking-network implementation language. It now says nearby bus service is not route-verified and that walking-route access was not verified, preserving the 0 bus subscore and locked-score caveats. This is browser copy only; it does not alter fallback detection, routing, bus scoring, score values, exports, inputs, public data, deployment, or locked weights.

2026-08-20 - P114 transit-stop-found copy:
The graph-disconnected no-transit reason chip should say a transit stop or exit was found, not a transit candidate. This keeps the user-facing fact separate from the unresolved walking-route connection. This is browser copy only; it does not alter transit candidate selection, routing, state classification, scoring, exports, inputs, public data, deployment, or locked weights.

2026-08-20 - P115 transit-stops-exist copy:
The graph-disconnected no-transit note should keep the same stop/exit language as its reason chip. It now says transit stops or exits exist but the bundle has no connected walking-route evidence yet, instead of saying transit candidates exist. This is browser copy only; it does not alter transit candidate selection, routing, state classification, scoring, exports, inputs, public data, deployment, or locked weights.

2026-08-20 - P116 bundle generated date:
The title card should distinguish source data age from static bundle build age. It now shows both route evidence `data_as_of` and manifest `generated_at`, so users can see when the evidence was current and when this published bundle was produced. This is browser copy/formatting only; it reads existing manifest metadata and does not alter data fetching, scoring, exports, inputs, public data, deployment, or locked weights.

2026-08-20 - P117 source freshness counts:
The title-card source freshness disclosure should give the measured freshness audit counts, not only a qualitative current/stale summary. It now reports 12 current, 6 stale, 2 manual, and 1 unknown-age source, while naming the stale source classes. This is browser copy only; it does not alter freshness classification, data fetching, scoring, exports, inputs, public data, deployment, or locked weights.

2026-08-20 - P118 unknown-age source copy:
The source freshness line should clarify that the single unknown-age source is a candidate address source, not one of the core shelter, bus, night-lighting, or route-evidence sources. This keeps the freshness caveat accurate without overstating uncertainty in the current published evidence. This is browser copy only; it does not alter freshness classification, data fetching, scoring, exports, inputs, public data, deployment, or locked weights.

2026-08-20 - P119 stale source names:
The source freshness disclosure should name the exact stale sources instead of grouping them as generic greenery or boundary references. It now lists traffic signals, planning area boundary, NParks nature ways, tracks, heritage trees, and heritage road green buffers. This is browser copy only; it does not alter freshness classification, data fetching, scoring, exports, inputs, public data, deployment, or locked weights.

2026-08-20 - P120 component-score copy:
The score card should use user-facing `component score` language instead of `sub-score` in rendered partial-score, bus-fallback, and rank-panel copy. This keeps the locked-score explanation understandable without exposing implementation vocabulary. This is browser copy only; it does not alter score values, ranking behavior, scoring, exports, inputs, public data, deployment, or locked weights.

2026-08-20 - P121 greenery-proxy route detail:
The route-detail strip should call the NParks-derived helper value `Greenery proxy`, not `Shade proxy`, because the source is sparse greenery evidence rather than direct measured shade on the route. This keeps the detail strip aligned with the title-card and score-card copy while avoiding a stronger shelter claim than the data supports. This is browser copy only; it does not alter score values, route geometry, scoring, exports, inputs, public data, deployment, or locked weights.

2026-08-20 - P122 data-freshness title copy:
The title-card freshness disclosure should read as product-facing data freshness, not as an internal `Source freshness audit`, while preserving the measured 12 current, 6 stale, 2 manual, and 1 unknown-age source counts and naming all stale sources. This is browser copy only; it does not alter freshness classification, data fetching, scoring, exports, inputs, public data, deployment, or locked weights.

2026-08-20 - P123 preview shelter-evidence label:
Clicked-stop preview metrics should say `Shelter evidence` instead of `Sheltered evidence`, matching the route-evidence framing and avoiding an awkward adjective for a measured evidence value. This is browser copy only; it does not alter preview routing, route segmentation, score values, exports, inputs, public data, deployment, or locked weights.

2026-08-20 - P124 preview bundle-inclusion copy:
Clicked-stop preview copy should explain the concrete limitation: a selected stop may have route evidence, but it is not part of the published score bundle yet. The rendered note and preview provenance reason now use published-bundle language instead of `authoritative SHIOK score` phrasing. This is browser/provenance-copy only; it does not alter live preview routing, route segmentation, score values, exports, inputs, public data, deployment, or locked weights.

2026-08-20 - P125 OSM postcode coverage measurement:
Live Overpass measurement found 25,879 valid six-digit Singapore `addr:postcode` values in OSM, of which 25,873 overlap the frozen 124,443-postal v1 universe. That is 20.791045% coverage of v1, leaving 98,570 v1 postals absent from OSM address tags. OSM remains valuable as the geometry source it already is, but this measurement supports not using OSM `addr:postcode` as the primary Singapore address registry for postal-universe v2. This is evidence only; it does not alter inputs, scoring, exports, public data, deployment, or locked weights.

2026-08-20 - P126 readiness citation for refreshed OSM measurement:
Production-readiness policy copy should cite the fresh P125 live Overpass measurement rather than the older P63 measurement when explaining why OSM `addr:postcode` is not a complete postal registry. The measured count and policy are unchanged: 25,873 frozen v1 postals overlap live OSM, so postal-universe v2 remains candidate-source-first with bounded OneMap Search validation. This is reporting copy and test coverage only; it does not alter inputs, scoring, exports, public data, deployment, or locked weights.

2026-08-20 - P127 batch-plan OSM coverage fields:
The dry-run batch planner should expose the measured OSM `addr:postcode` coverage as structured source-policy fields, not only as a prose insufficiency verdict. It now reports the P125 measurement label, 25,879 valid distinct OSM postcodes, 25,873 overlapping frozen v1 postals, 124,443 frozen v1 postals, 20.791045% coverage, and the `not sufficient as primary registry` verdict. This is dry-run reporting only; it does not alter inputs, scoring, exports, public data, deployment, or locked weights.

2026-08-20 - P128 readiness OSM coverage fields:
Production readiness should expose the measured OSM `addr:postcode` coverage as structured source-policy fields, not only as prose inside the postal-universe caveat. Readiness now reuses the batch planner's P125 measurement block: 25,879 valid distinct OSM postcodes, 25,873 overlapping frozen v1 postals, 124,443 frozen v1 postals, 20.791045% coverage, and the `not sufficient as primary registry` verdict. This is release-reporting only; it does not alter inputs, scoring, exports, public data, deployment, or locked weights.

2026-08-20 - P129 exposure hero total gaps:
The route evidence hero should carry both headline shelter facts: the covered-walkway ratio and the exposure-gap burden. It now states total exposed metres and the recorded exposed-gap count before naming the longest exposed gap, while the detailed gap list remains below with coordinates. This is browser presentation only; it does not alter route geometry, exposure-gap data, score values, scoring, exports, public data, deployment, or locked weights.

2026-08-20 - P130 shelter source labels:
The route source strip should use product-facing shelter-evidence labels rather than internal source-class wording. It now labels `lta_covered_linkway` as `LTA covered linkway`, `osm_covered` as `OSM shelter tags`, `inferred_hdb_void_deck` as `HDB void-deck inference`, and generic covered segments as `Mapped shelter`; the strip's accessible name is `Shelter source evidence`. This is browser copy and test coverage only; it does not alter route classification, map styling, route geometry, scoring, exports, public data, deployment, or locked weights.

2026-08-20 - P131 shelter-map title:
The app's first brand signal should describe the user-facing artifact rather than the secondary score. The visible H1 and document metadata title now say `S.H.I.O.K. Shelter Map` instead of `S.H.I.O.K. Index`, while the subtitle remains `Shelter-first walks to transit` and the locked SHIOK score remains visible as a secondary route-evidence field. This is browser naming only; it does not alter scoring, ranking, route geometry, exports, public data, deployment, or locked weights.

2026-08-20 - P132 empty-state shelter map prompt:
The first route-evidence panel a user sees should name the actual artifacts the shelter map provides before any search. The no-selection status now says `No shelter map route selected`, and the empty prompt asks users to search a Singapore postal code to inspect sheltered walk evidence, exposed gaps, and night lighting near transit. This is browser copy only; it does not alter search behavior, route geometry, scoring, exports, public data, deployment, or locked weights.

2026-08-20 - P133 shelter-map footer:
The page footer should match the shelter-map framing established by the app title and first-use prompt. It now says `Source-derived shelter map evidence` instead of generic route-evidence wording, while preserving the source-derived evidence caveat. This is browser copy only; it does not alter search behavior, route geometry, scoring, exports, public data, deployment, or locked weights.

2026-08-20 - P134 README shelter-map title:
The repository README should use the same shelter-map framing as the browser title. Its heading now says `S.H.I.O.K. Shelter Map` instead of `S.H.I.O.K. Index`, while the existing intro continues to state that the app leads with covered-walkway ratio and exposed gaps and keeps the locked SHIOK score secondary. This is documentation and test coverage only; it does not alter browser behavior, scoring, exports, public data, deployment, or locked weights.

2026-08-20 - P135 README shelter-map status:
The README status line should describe the current live artifact in the same terms as the product title. It now says the project is a `live static shelter-map pilot over a 124,443-record source-derived universe` instead of the generic `static-first pilot` wording. This is documentation and test coverage only; it does not alter browser behavior, scoring, exports, public data, deployment, or locked weights.

2026-08-20 - P136 empty map summary shelter copy:
The non-visual map summary should use the same shelter-map framing as the visible empty route panel. Before a postal is selected it now tells users to search for a postal code to show shelter map evidence, exposed gaps, and nearby transit, instead of generic route evidence. This is browser accessibility copy only; it does not alter map rendering, route geometry, scoring, exports, public data, deployment, or locked weights.

2026-08-20 - P137 map aria shelter label:
The map container's accessible label should call the product surface a shelter map, matching the H1, footer, empty prompt, and non-visual summary. It now announces an empty map as a Singapore shelter map and selected routes as a shelter map for the chosen route labels, while preserving MRT/LRT and bus-stop context. This is browser accessibility copy only; it does not alter map rendering, route geometry, score values, scoring, exports, public data, deployment, or locked weights.

2026-08-20 - P138 live-region shelter map panel:
The screen-reader live region for a loaded postal should announce the selected detail surface as the shelter map panel, not a generic route-evidence panel. It now says the shelter map panel loaded while preserving transit target, locked score, selected stop, route display, and active-route details. This is browser accessibility copy only; it does not alter score-card state, route geometry, score values, scoring, exports, public data, deployment, or locked weights.

2026-08-20 - P139 shelter-map panel region:
The score-card region's accessible name should match the shelter-map product frame in every render state. Empty, outside-bundle, and loaded selections now expose `aria-label="Shelter map panel"` instead of `Route evidence panel`, and the browser-smoke selector follows that label. This is browser accessibility naming and test-selector maintenance only; it does not alter score-card state, route geometry, score values, scoring, exports, public data, deployment, or locked weights.

2026-08-20 - P140 missing-address shelter-map bundle:
Missing-address user states should describe the frozen/current artifact as a shelter-map bundle, not a score bundle, because the user is searching the shelter map first and the locked score is secondary. The no-results search hint and outside-bundle live-region announcement now say shelter-map bundle, while score-bundle language remains where copy specifically discusses preview score inclusion. This is browser copy and test coverage only; it does not alter search behavior, score lookup, route geometry, score values, scoring, exports, public data, deployment, or locked weights.

2026-08-20 - P141 outside shelter-map bundle copy:
The visible outside-bundle detail panel should use the same shelter-map bundle language as the no-results hint and live-region announcement. It now says `Outside shelter-map bundle` and explains that no shelter map route is published for the postal in the frozen June 2020 address universe. This is browser copy and test coverage only; it does not alter search behavior, score lookup, route geometry, score values, scoring, exports, public data, deployment, or locked weights.

2026-08-20 - P142 heat proxy temperature caveat:
The first-viewport heat caveat should explicitly say what the app does not know. It now says `Heat proxy: shelter plus sparse NParks greenery, not measured temperature`, preserving the source inputs while making clear that the value is not observed thermal comfort. This is browser copy and test coverage only; it does not alter heat proxy computation, route geometry, score values, scoring, exports, public data, deployment, or locked weights.

2026-08-20 - P143 shelter-map data-age label:
The first-viewport data-age line should describe the product evidence as shelter-map evidence, not generic route evidence. It now says `Shelter map evidence as of ...; bundle generated ...`, preserving the distinction between source evidence age and static bundle generation date. This is browser copy and test coverage only; it does not alter manifest parsing, source freshness, route geometry, score values, scoring, exports, public data, deployment, or locked weights.

2026-08-20 - P144 shelter-map breakdown label:
The secondary breakdown and reason group should use the shelter-map evidence frame while keeping the locked score visibly secondary. The region now says `Shelter map evidence and locked score`, with matching accessible labels for the breakdown and reason chips. This is browser copy/accessibility naming and test coverage only; it does not alter score rows, ranking, route geometry, score values, scoring, exports, public data, deployment, or locked weights.

2026-08-20 - P145 planning-area comparison label:
The planning-area rank panel should read as a local comparison aid rather than a primary ranking surface. Its accessible name is now `Planning-area comparison` and its heading is `Compare nearby records`, while the select control still says `Rank records by` because that control changes the rank metric. This is browser copy/accessibility naming and test coverage only; it does not alter ranking data fetches, rank metrics, score values, scoring, exports, public data, deployment, or locked weights.

2026-08-20 - P146 shelter-map reason chips:
Generic reason chips inside the shelter-map evidence reason group should use the same shelter-map evidence wording as the group label. Preview, unavailable, and available chips now say `Shelter map evidence ...`, while state-specific walking-route and score-bundle caveats stay precise. This is browser copy and test coverage only; it does not alter score-state classification, route geometry, score values, scoring, exports, public data, deployment, or locked weights.

2026-08-20 - P147 preview shelter-map evidence copy:
Clicked-stop preview copy should use shelter-map evidence language while preserving the published-score-bundle caveat. The preview badge and note now say shelter map evidence, not route evidence, and still warn that the clicked-stop preview is not part of the published score bundle. This is browser copy and test coverage only; it does not alter clicked-stop routing, preview scoring, route geometry, score values, scoring, exports, public data, deployment, or locked weights.

2026-08-20 - P148 transit-target shelter-map route labels:
Transit-target tabs should describe whether a shelter-map route exists for each mode, not whether generic route evidence exists. MRT/LRT and bus availability labels now say `shelter map route` or `no shelter map route`, while the best-transit tab still says `selected route`. This is browser copy and test coverage only; it does not alter transit-mode selection, route options, route geometry, score values, scoring, exports, public data, deployment, or locked weights.
2026-08-20 - P149 preview live status shelter-map framing:
The clicked-stop preview branch now announces `Preview shelter map evidence selected.` in the score-card live region. This is a copy/accessibility-only change: no scoring logic, export, rescore, input, or locked weight file changed.

2026-08-20 - P150 preview legend shelter-map framing:
The clicked-stop preview map legend now labels the preview line as `Shelter map preview` instead of `Preview route`. This keeps the visible map legend aligned with the preview badge and live status while preserving the published-score-bundle caveat. This is browser copy and test coverage only; it does not alter clicked-stop routing, preview geometry, score values, scoring, exports, public data, deployment, or locked weights.

2026-08-20 - P151 selected-route map summary shelter-map framing:
The non-visual selected-route map summary now starts `Shelter map for ...` instead of `Route evidence for ...`, matching the map container label and empty-map summary. This is accessibility copy and test coverage only; it does not alter map rendering, route geometry, score values, scoring, exports, public data, deployment, or locked weights.

2026-08-20 - P152 graph-disconnected shelter-map route note:
Graph-disconnected no-transit notes now say `this shelter-map bundle has no connected walking route yet` instead of generic walking-route evidence language. This keeps the user-facing limitation attached to the current shelter-map bundle while preserving the distinction from no transit stop within scoring range. This is browser copy and test coverage only; it does not alter route connectivity, transit candidate selection, state classification, scoring, exports, public data, deployment, or locked weights.

2026-08-20 - P153 score-coverage shelter-map wording:
The manifest-derived bundle availability line now says `full scores` and `partial shelter-map evidence` instead of `full route scores` and `partial route evidence`. This keeps the score availability disclosure secondary while aligning the partial-record explanation with the shelter-map product frame. This is browser copy and test coverage only; it does not alter manifest counts, score values, scoring, exports, public data, deployment, or locked weights.

2026-08-20 - P154 live preview provenance shelter-map wording:
Live clicked-stop preview records now store `Clicked transit POI has shelter map evidence only; published scores come from the score bundle.` as their provenance reason. This keeps generated preview records aligned with the shelter-map evidence frame while preserving that clicked-stop previews are not published score-bundle records. This is browser provenance copy and test coverage only; it does not alter live route segmentation, preview geometry, score values, scoring, exports, public data, deployment, or locked weights.

2026-08-20 - P155 snap connector shelter-map route wording:
The snap-connector helper now says the connector is the short link onto `the shelter-map route` instead of mapped walking-route evidence. This is browser copy and test coverage only; it does not alter endpoint connector distance, route geometry, score values, scoring, exports, public data, deployment, or locked weights.

2026-08-20 - P156 full-batch one-attempt planning scope:
The dry-run batch planner now emits `full_batch_release_scope` to record that the expensive full batch is approved in principle but not approved to run, is one attempt only, requires each change to pass the 1,200-record subset first, and must bundle the bus remodel, `NO_TRANSIT_IN_RANGE` partial-score fix, network conflation repair, and any approved postal-universe v2 promotion. This is planning/reporting only; it does not run geocoding, scoring, export, deployment, public data writes, input rebuilds, or locked weight changes.

2026-08-20 - P157 production-readiness full-batch scope:
Production readiness now preserves `full_batch_release_scope` from the dry-run batch planner in its summarized `batch_plan` section, so release review carries the same one-attempt full-batch boundary and explicit owner-approval requirement. This is readiness reporting and test coverage only; it does not run geocoding, scoring, export, deployment, public data writes, input rebuilds, or locked weight changes.

2026-08-20 - P158 README full-batch approval boundary:
The README now carries the same full-batch boundary that `pipeline.batch_plan` and production readiness report: before any full geocode, scoring, or release batch, run `python scripts/production_readiness.py` and `python run.py batch-plan`; the next full-batch release is approved in principle but not approved to run; it is one attempt only; explicit owner approval is required before execution; and the batch must bundle the bus remodel, `NO_TRANSIT_IN_RANGE` partial-score fix, network conflation repair, and any approved postal-universe v2 promotion after each change passes on the 1,200-record subset. This is documentation and test coverage only; it does not run geocoding, scoring, export, deployment, public data writes, input rebuilds, or locked weight changes.

2026-08-20 - P159 night-lighting route-detail cue:
The selected shelter-map panel now includes `Night lighting` as a subtle route-detail item with value `Map layer`, and states that LTA lamp-post points are map evidence outside the locked score. This keeps the objective's second evidence layer visible in the route workflow without turning lighting into a score component. This is browser copy and test coverage only; it does not alter lamp data, map tiles, scoring, exports, public data, deployment, or locked weights.

2026-08-20 - P160 exposed-gap coordinate summary:
The selected shelter-map panel now labels the gap list as `Exposed gaps on this walk` and summarizes how many recorded gaps include map coordinates before listing each gap's length and coordinate. This makes the coordinate-backed exposure-gap artifact explicit in the main workflow. This is browser copy and test coverage only; it does not alter route geometry, exposure-gap data, scoring, exports, public data, deployment, or locked weights.

2026-08-20 - P161 locked-score reason chips:
Reason chips for missing or incomplete score states now say `Locked score unavailable` and `Locked score incomplete` instead of generic bundle-score wording. This keeps the secondary score label consistent with the rest of the shelter-map panel while preserving bundle-state copy where the UI is specifically discussing published-bundle inclusion. This is browser copy and test coverage only; it does not alter scoring state, score values, exports, public data, deployment, or locked weights.

2026-08-21 - P162 direct-bus fallback shelter-map wording:
Direct-bus fallback copy now says the `Shelter-map route` was not verified instead of generic walking-route access. This keeps the fallback caveat aligned with the shelter-map product frame while preserving the settled P7/P10 meaning: direct bus service evidence can exist, but the bus component remains 0 until a trusted shelter-map route to the DataMall stop is proven. This is browser copy and test coverage only; it does not alter fallback detection, scoring, exports, public data, deployment, or locked weights.

2026-08-21 - P163 night-lighting layer state in route details:
The selected shelter-map panel's night-lighting route detail now reflects whether the LTA lamp-post map layer is on or off instead of always saying `Map layer`. This makes the second evidence layer state visible in the main route workflow while keeping lamp points outside the locked score. This is browser UI copy/state wiring and test coverage only; it does not alter lamp data, scoring, exports, public data, deployment, or locked weights.

2026-08-21 - P164 outside-bundle universe caveat:
Outside-bundle copy now says no shelter-map route is published for the searched postal and separately states that the current bundle is tied to the frozen June 2020 address universe. This avoids implying that an arbitrary OneMap search result is inside the frozen v1 universe when the bundle has no record for it. This is browser copy and test coverage only; it does not alter search behavior, bundle membership, scoring, exports, public data, deployment, or locked weights.

2026-08-21 - P165 no-results search caveat:
The no-results search feedback now separates a OneMap lookup failure from the frozen shelter-map bundle's measured recent-source misses. It says no OneMap address result was found for the search, suggests trying a 6-digit postal code, and then separately reminds users that the frozen bundle has measured recent-source misses. This is browser copy and test coverage only; it does not alter search behavior, scoring, exports, public data, deployment, or locked weights.

2026-08-21 - P166 short-query search guidance:
The short-query validation error now distinguishes OneMap address search from direct postal lookup: users should enter at least 3 characters for OneMap search, or use a 6-digit postal code. This keeps search guidance aligned with the app's two lookup paths. This is browser copy and test coverage only; it does not alter search behavior, scoring, exports, public data, deployment, or locked weights.

2026-08-21 - P167 no-results live-region parity:
The hidden search-results live region should announce the same no-result state as the visible search feedback after a search attempt. It now names the OneMap address lookup failure and the 6-digit postal fallback instead of returning an empty status while a separate visible status box carries the message. This is browser accessibility copy and test coverage only; it does not alter search behavior, scoring, exports, public data, deployment, or locked weights.

2026-08-21 - P168 locked-score sort copy:
The selected shelter-map panel should not tell users to start with the locked score. The locked-score row now says to start with the shelter trace and exposed gaps, using the locked score only as the current-bundle sorting index; the planning-area comparison copy also states that shelter evidence remains the primary view. This is browser copy and test coverage only; it does not alter ranking data, sort logic, score values, scoring, exports, public data, deployment, or locked weights.

2026-08-21 - P169 walk-display accessibility label:
The selected-route display control and score-card live region should describe the user action as choosing the walk display, not a generic route display. The visible buttons remain Sheltered/Both/Shortest, while the non-visual group label and live status now say `Walk display`. This is browser accessibility copy and test coverage only; it does not alter route selection, map rendering, route geometry, score values, scoring, exports, public data, deployment, or locked weights.

2026-08-21 - P170 published-walk reset copy:
The selected-stop reset control should send users back to the published walk, not to a `Scored route`. The custom-stop reset button now says `Published walk`, and the score-card live region says `Published walk selected` for the default published route state. This is browser copy/accessibility and test coverage only; it does not alter stop selection behavior, route geometry, score values, scoring, exports, public data, deployment, or locked weights.

2026-08-21 - P171 walk-details accessibility label:
The subtle selected-walk detail strip should be named as walk details, not generic route details. Its visible contents remain greenery proxy, night lighting, snap connector, and their notes; only the accessible region label changes to `Walk details`. This is browser accessibility copy and test coverage only; it does not alter map rendering, route geometry, score values, scoring, exports, public data, deployment, or locked weights.

2026-08-21 - P172 walk-feedback note copy:
The traced correction editor should invite a walk note, not a route note. The textarea placeholder now says `Optional walk note`, keeping the user-submitted correction tied to the walked shelter evidence. This is browser copy and test coverage only; it does not alter feedback payload structure, route geometry, score values, scoring, exports, public data, deployment, or locked weights.

2026-08-21 - P173 walk-feedback action copy:
The traced correction actions should describe walk feedback, not generic route feedback. The overflow menu now says `Suggest better walk` and `Copy walk QA JSON`, while the exported payload shape and QA JSON behavior are unchanged. This is browser copy and test coverage only; it does not alter feedback payload structure, route geometry, score values, scoring, exports, public data, deployment, or locked weights.

2026-08-21 - P174 empty shelter-map walk status:
The empty score-card live region should say no shelter-map walk is selected, not no route is selected. This keeps the pre-search screen-reader status aligned with the shelter-first walk workflow. This is browser accessibility copy and test coverage only; it does not alter search behavior, route geometry, score values, scoring, exports, public data, deployment, or locked weights.

2026-08-21 - P175 selected-walk live fallback:
The score-card live region should fall back to `walk active` when no selected-walk label is available, not `route active`. This preserves the shelter-map walk framing even in defensive helper calls that do not pass a selected route label. This is browser accessibility copy and test coverage only; it does not alter route selection, map rendering, route geometry, score values, scoring, exports, public data, deployment, or locked weights.

2026-08-21 - P176 selected-walk panel wording:
The selected shelter-map panel should describe its active evidence as a selected walk, not a generic selected route. The exposure hero aria label now says `Walk shelter evidence`, the no-gap fallback says `selected walk`, the access row note says `Selected walk distance`, and the Best transit tab says `selected walk`. This is browser copy and accessibility test coverage only; it does not alter transit selection, route geometry, score values, scoring, exports, public data, deployment, or locked weights.

2026-08-21 - P177 walk comparison copy:
The alternate-path comparison in the selected shelter-map panel should speak as a walk comparison, not a route comparison. The rendered comparison note now uses `Walk comparison`, `Shortest walk`, and `Sheltered walk`, and the same-route note says `Shortest same as sheltered walk.` This is browser copy and accessibility test coverage only; it does not alter route-mode logic, geometry, score values, scoring, exports, public data, deployment, or locked weights.

2026-08-21 - P178 bus fallback walk verification copy:
Direct-bus fallback and bus-caveat copy should describe the missing proof as unverified shelter-map walk access, not generic route verification. Reason chips now say `Nearby bus service not walk-verified`, shelter reasons say `sheltered on selected walk`, and the bus caveat/note says bus evidence was not connected to a verified shelter-map walk. This is browser copy and test coverage only; it does not alter bus fallback detection, transit selection, score values, scoring, exports, public data, deployment, or locked weights.

2026-08-21 - P179 same-walk display announcement:
The walk-display live-region helper should announce the same shortest/sheltered geometry as `shortest same as sheltered walk`, not `shortest same as sheltered route`. This keeps same-path screen-reader copy aligned with the selected-walk framing while leaving route-mode logic and geometry unchanged. This is browser accessibility copy and test coverage only; it does not alter route selection, map rendering, route geometry, score values, scoring, exports, public data, deployment, or locked weights.

2026-08-21 - P180 README freshness-only command:
The README should tell operators how to run the manifest-only source freshness gate without fetching or mutating inputs. It now documents `uv run python run.py check --freshness-only`, because bare system `python run.py check --freshness-only` can fail before reaching freshness logic when the system interpreter lacks project dependencies. This is documentation and test coverage only; it reads but does not modify `raw/`, does not probe upstream APIs, and does not alter inputs, scoring, exports, public data, deployment, or locked weights.

2026-08-21 - P181 score-source hash policy in readiness:
Production readiness should expose the score-source hash policy by key name, not only by count. The active policy has 13 score-affecting source keys and excludes `leaf_area_index`; readiness now reports expected, present, missing, unexpected, and non-score reference source hashes so a future bundle that leaks reference-only inputs into score provenance is visible without blocking verified legacy artifacts. This is readiness reporting and test coverage only; it does not alter source manifests, scoring, exports, public data, deployment, or locked weights.

2026-08-21 - P195 locked-score availability wording:
The manifest-derived score availability disclosure should use the same `Locked score` label as the rest of the shelter-first browser copy. It now starts `Locked score availability` instead of `Bundle score availability` while preserving the same manifest-derived counts and missing-score breakdown. This is browser copy and test coverage only; it does not alter manifest parsing, counts, scoring, exports, inputs, public data, deployment, or locked weights.

2026-08-21 - P196 preview locked-score metric label:
Clicked-stop shelter-map previews should use the same `Locked score` label as other score-facing browser copy. The preview metric now says `Locked score: Preview only` instead of `Bundle score: Preview only`, while the nearby note still explains that clicked-stop previews are not part of the published score bundle yet. This is browser copy and test coverage only; it does not alter preview routing, score values, exports, inputs, public data, deployment, or locked weights.

2026-08-21 - P197 partial and awaiting locked-score labels:
Partial and not-yet-scored browser states should name the secondary score as the locked score rather than as a bundle score. Partial records now say `Partial locked score`, and not-yet-scored records say `Awaiting locked score` while still keeping the `No full score in this bundle` context. This is browser copy and smoke-test alignment only; it does not alter score-state classification, scoring, exports, inputs, public data, deployment, or locked weights.

2026-08-21 - P198 locked-score availability helper naming:
The browser helper that formats the manifest-derived full-score disclosure should be named for the product concept it renders: locked-score availability, not generic score coverage. The helper module and test now use `locked-score-availability` and `formatLockedScoreAvailabilityLine`, while preserving the rendered copy and manifest-derived count logic. This is web code/test naming only; it does not alter browser output, manifest parsing, counts, scoring, exports, inputs, public data, deployment, or locked weights.

2026-08-21 - P203 OneMap candidate validation controls:
The postal-universe v2 source policy should name the current OneMap operational controls, not just say `rate controls`. Current OneMap documentation inspected in P203 says Search is a keyword endpoint, token-backed API access requires tokens refreshed every 72 hours, token-authenticated users have a higher API call limit capped at 250, and higher limits require SLA case-by-case discussion. Therefore v2 remains candidate-source-first: current free datasets propose candidate rows, then bounded OneMap Search validates/geocodes those candidates under explicit token, refresh, and limit controls. This is reporting/documentation/test coverage only; it does not call OneMap, build a scraper, mutate inputs, score, export, deploy, or alter locked weights.

2026-08-21 - P206 rebuildable network debug is not a readiness blocker:
Production readiness and the dry-run batch plan should judge island network QA from the durable `conflation_qa_island.json` metrics, not from the presence of the rebuildable compact `island_debug.geojson` diagnostic artifact. The debug GeoJSON remains required by stricter execution-time checks such as network preflight/full-batch execution, but a missing debug file alone should not make the release report say island network QA failed when the QA JSON has zero real disconnections, no flags, valid residual classifications, and loaded production source metrics. This is readiness/planning policy and test coverage only; it does not rebuild debug artifacts, run network/scoring/export, mutate inputs, public data, or locked weights.

2026-08-21 - P207 production-readiness progress:
The production-readiness CLI should emit stage markers to stderr while preserving JSON on stdout, because the real report can spend minutes inside bundle validation/audit work. The markers identify the active stage before each major read-only check and do not change the report schema or operator gating logic. This is CLI observability and test coverage only; it does not alter readiness criteria, scoring, exports, inputs, public data, deployment, or locked weights.

2026-08-21 - P208 static-artifact validation progress:
Static artifact validation should expose its own sub-stages because it scans and validates the 4,848 JSON artifacts in the active bundle before the rest of production readiness can proceed. `validate_static_artifacts` now accepts an optional progress callback and production readiness prefixes those events on stderr, showing the recursive scan count, file-size check, score-shard validation, geometry-shard validation, and transit-artifact validation without changing validation semantics or JSON report output. This is operator observability and test coverage only; it does not alter artifacts, scoring, exports, inputs, public data, deployment, or locked weights.

2026-08-21 - P209 static-artifact shard progress:
The production-readiness static-artifact stage should show bounded movement while validating large score and geometry shard sets. The active bundle has 304 score shards, so `validate_static_artifacts` now reports total shard counts and emits progress every 25 score shards and every 250 geometry shards, plus final counts. This is operator observability and test coverage only; it does not alter validation semantics, artifacts, scoring, exports, inputs, public data, deployment, or locked weights.

2026-08-21 - P210 local Vercel link readiness policy:
A missing local `.vercel/project.json` link is checkout/deploy context, not a bundle defect. Production readiness should warn that the local Vercel project is not linked, while keeping deploy/repoint guarded by explicit owner approval; it should still block when a local Vercel project is linked and its configured root directory is not `web`, because that is contradictory deploy configuration. This is readiness reporting and test coverage only; it does not link Vercel, deploy, repoint, score, export, mutate public data, or alter locked weights.

2026-08-21 - P211 first-view covered-walkway artifact copy:
The first view should name the product's unique evidence directly instead of only saying `Shelter-first walks to transit`. The title-card subtitle now says users can see covered-walkway ratio and exposed gaps to transit, and the empty shelter-map panel tells users to search a postal code to inspect the covered-walkway ratio, exposed gaps, and night lighting. This is browser copy and test coverage only; it does not alter search behavior, route geometry, score values, scoring, exports, public data, deployment, or locked weights.

2026-08-21 - P212 loaded-card covered-walkway ratio wording:
The loaded shelter-map panel should use the same covered-walkway ratio wording as the first view. The selected-walk summary metric and preview metric now label the percentage as `Covered-walkway ratio`, and the route-reason chip reports the percentage as covered-walkway ratio rather than generic `sheltered` copy. This is browser copy and test coverage only; it does not alter route geometry, score values, scoring, exports, public data, deployment, or locked weights.

2026-08-21 - P213 walk-comparison covered-walkway ratio wording:
The alternate-walk comparison should name the same measured field as the summary grid: covered-walkway ratio. The comparison sentence now says the alternate walk has a higher/lower covered-walkway ratio in percentage points, instead of saying it is more/less sheltered. This is browser copy and test coverage only; it does not alter route comparison logic, route geometry, score values, scoring, exports, public data, deployment, or locked weights.

2026-08-21 - P214 map empty-summary covered-walkway ratio wording:
The non-visual map empty summary should name the same headline evidence as the first view and loaded card. It now tells users to search for covered-walkway ratio, exposed gaps, night lighting, and nearby transit, instead of the generic shelter-map evidence phrase. This is browser accessibility copy and test coverage only; it does not alter map data, route geometry, score values, scoring, exports, public data, deployment, or locked weights.

2026-08-21 - P215 footer covered-walkway evidence wording:
The persistent footer should reinforce the headline artifact instead of reverting to generic shelter-map evidence wording. It now says the page is source-derived covered-walkway and exposure-gap evidence. This is browser copy and test coverage only; it does not alter route geometry, score values, scoring, exports, public data, deployment, or locked weights.

2026-08-21 - P216 shelter-map walk wording:
Rendered product copy should use walk language for the user-facing transit path, reserving route language for internal geometry and compatibility names. Transit-target availability labels, the outside-bundle message, and the snap-connector helper now say `shelter-map walk` instead of `shelter map route`. This is browser copy and test coverage only; it does not alter route geometry, score values, scoring, exports, public data, deployment, or locked weights.

2026-08-21 - P217 map legend sheltered-walk wording:
The inline map legend should match the user-facing walk display controls and selected-walk panel. The main sheltered-line legend now says `Sheltered walk` instead of `Sheltered route`, while direct-bus and preview labels keep their existing specialized wording. This is browser copy and test coverage only; it does not alter map geometry, score values, scoring, exports, public data, deployment, or locked weights.

2026-08-21 - P218 non-visual map sheltered-walk wording:
Non-visual map summaries should use the same walk language as the visible controls and panel copy. The map aria label and screen-reader text now announce `sheltered walk`, `shortest walk`, and `sheltered-walk segments` instead of route wording. This is browser accessibility copy and test coverage only; it does not alter map geometry, score values, scoring, exports, public data, deployment, or locked weights.

2026-08-21 - P219 disconnected transit shelter-map walk wording:
No-transit disconnected states should describe the missing artifact as a shelter-map walk, not a generic transit or walking route. The no-transit title and reason chip now say `Shelter-map walk not connected yet`, matching the existing explanatory note that transit stops or exits exist but the shelter-map bundle has no connected shelter-map walk yet. This is browser copy and test coverage only; it does not alter candidate selection, routing, score values, scoring, exports, public data, deployment, or locked weights.

2026-08-21 - P220 both-walks live-region wording:
The walk-display live region should describe the Both mode as two walks, not routes. `routeDisplayAnnouncement("both")` now returns `both walks`, matching the Walk display control and the shelter-map walk framing. This is browser accessibility copy and test coverage only; it does not alter display mode behavior, map geometry, score values, scoring, exports, public data, deployment, or locked weights.

2026-08-21 - P221 Section 10 proposal walk wording:
The Section 10 presentation proposal is review copy, so it should use the same walk language as the product UI. The proposal now says selected walk distance, asks whether the walk works for the user, and labels the primary visual as a shelter-map walk instead of route wording. This is proposal copy and test coverage only; it does not alter app behavior, score values, scoring, exports, public data, deployment, or locked weights.

2026-08-21 - P222 Section 10 proposal walk-trace wording:
The Section 10 proposal goal and current-state critique should frame the defended artifact as the shelter-map walk trace, not a generic routed trace or route exposure. The proposal now says shelter-map walk trace, walk distance, and walk exposure in its overview/current-state text. This is proposal copy and test coverage only; it does not alter app behavior, score values, scoring, exports, public data, deployment, or locked weights.

2026-08-21 - P223 clicked-stop walk-preview loading wording:
Clicked-stop loading copy should keep the same walk-preview framing as the preview panel. The loading note now says the selected stop is shown as a straight-line preview until the walk preview returns, instead of saying until a route returns. This is browser copy and test coverage only; it does not alter live preview behavior, OneMap calls, scoring, exports, public data, deployment, or locked weights.

2026-08-21 - P224 beyond-range shelter-map walk wording:
When a postal has connected transit evidence beyond the 1.2 km scoring range, the UI should describe the found artifact as a connected shelter-map walk rather than generic routed transit. The no-transit title still distinguishes `Transit beyond scoring range`, while the explanatory note and reason chip now say the closest connected shelter-map walk is beyond range. This is browser copy and test coverage only; it does not alter `nearest_routed_m`, no-transit classification, score values, scoring, exports, public data, deployment, or locked weights.

2026-08-21 - P225 no-connected-walk fallback title:
The generic no-transit fallback title now says `No connected [transit target] shelter-map walk within range` instead of `No routed [transit target] within range`. More specific states still take precedence for disconnected graph evidence, no selected candidates, and beyond-range connected walks. This is browser copy and test coverage only; it does not alter `nearest_routed_m`, no-transit reason selection, score values, scoring, exports, public data, deployment, or locked weights.

2026-08-21 - P226 browser-smoke sheltered-walk marker:
Browser smoke should detect scored shelter-map panels using the current rendered `Sheltered walk` copy, not the retired `Sheltered route` phrase. The QA summary now exposes `walk_mode_present` while preserving `route_mode_present` as a compatibility key backed by the same current walk wording. This is browser QA alignment and test coverage only; it does not alter app rendering, route geometry, score values, scoring, exports, public data, deployment, or locked weights.

2026-08-21 - P227 browser-smoke shelter-map panel aliases:
Browser-smoke JSON should expose the current product surface as a shelter-map panel, not only through legacy `route_evidence_*` field names. The smoke output now adds `shelter_map_panel_loaded` and `shelter_map_panel_excerpt` while preserving the older route-evidence and score-panel keys for compatibility. This is browser QA output alignment and test coverage only; it does not alter rendered UI, route geometry, score values, scoring, exports, public data, deployment, or locked weights.

2026-08-21 - P228 agent doc shelter-map frame:
`CLAUDE.md` is part of the agent handoff surface and should not teach new sessions the retired comfort-score-first product frame. It now opens with S.H.I.O.K. Shelter Map, covered-walkway ratio, exposed gaps, night-lighting map evidence, and the locked SHIOK score as secondary; the clicked-stop helper is described as walk-preview evidence. This is documentation and test coverage only; it does not alter runtime behavior, scoring, exports, inputs, public data, deployment, or locked weights.

2026-08-21 - P229 agent doc walk-display scope guard:
The `CLAUDE.md` scope guard now says walk display is shelter-map evidence only instead of route display being score evidence. This keeps future agent sessions aligned with the current browser terminology and the settled distinction between displayed walks, static evidence, and the secondary locked score. This is documentation and test coverage only; it does not alter runtime behavior, routing, scoring, exports, inputs, public data, deployment, or locked weights.

2026-08-21 - P230 source-comment shelter-map language:
Stale maintained-source comments now say preview shelter-map evidence and sheltered/shortest walks instead of preview route evidence and sheltered/shortest routes. This keeps explanatory source comments aligned with the visible Shelter Map framing. This is comment and test coverage only; it does not alter runtime behavior, routing, scoring, exports, inputs, public data, deployment, or locked weights.

2026-08-21 - P231 source-config product name:
The `pipeline/config/sources.yaml` header now names S.H.I.O.K. Shelter Map instead of the retired S.H.I.O.K. Index framing. The freshness/source policy remains unchanged; this is config-comment and regression-test alignment only and does not alter input fetching, source URLs, source cadence thresholds, manifests, scoring, exports, public data, deployment, or locked weights.

2026-08-21 - P232 freshness snapshot wording:
The first-view data freshness sentence now says the 12-current/6-stale/2-manual/1-unknown-age counts are from the latest manifest-only check, and says the oldest current source was 112.5 days old at that check. This avoids presenting a fixed historical age as a live freshness age. This is browser copy and test coverage only; it does not alter freshness classification, raw manifests, source configs, data fetching, scoring, exports, public data, deployment, or locked weights.

2026-08-21 - P233 scoring module product name:
The `pipeline/scoring.py` module docstring now names S.H.I.O.K. Shelter Map and describes pure component-score functions plus locked score calculation instead of the retired Index/composite framing. This is documentation and regression-test alignment only; it does not alter score formulas, scoring behavior, exports, inputs, public data, deployment, or locked weights.

2026-08-21 - P234 editable pipeline header product name:
Editable pipeline package, fetch, and params headers now name S.H.I.O.K. Shelter Map instead of the retired S.H.I.O.K. Index frame. `pipeline/config/weights.yaml` still contains its locked PRD header and remains untouched by policy. This is documentation/config-comment and regression-test alignment only; it does not alter parameters, fetch behavior, scoring, exports, inputs, public data, deployment, or locked weights.

2026-08-21 - P235 freshness snapshot age:
The first-view freshness snapshot was refreshed from a zero-mutation `run.py check --freshness-only` measurement. The classification stayed 12 current, 6 stale, 2 manual, and 1 unknown-age source, while the oldest current source age moved from 112.5d to 112.6d for NParks Leaf Area Index. This is browser copy and test coverage only; it does not alter manifests, sources, inputs, scoring, exports, public data, deployment, or locked weights.

2026-08-21 - P236 README Leaf Area Index policy:
README onboarding now states that NParks Leaf Area Index can appear in source freshness as a tracked reference table, but is not route geometry, shade-proxy geometry, or score provenance. This keeps the P23/P181 non-score reference policy visible to operators before they interpret freshness output. This is documentation and test coverage only; it does not alter manifests, sources, shade geometry, scoring, exports, public data, deployment, or locked weights.

2026-08-21 - P237 README locked-score availability disclosure:
README onboarding now states that the active frozen bundle has 95,157 full scores out of 124,443 records and that 29,286 records, roughly a quarter, do not show a full locked score because they are partial, beyond current transit range, or awaiting scoring. This mirrors the browser's manifest-derived locked-score availability disclosure in primary operator documentation. This is documentation and test coverage only; it does not alter manifests, scoring, exports, public data, deployment, or locked weights.

2026-08-21 - P238 full-batch prerequisite evidence:
The dry-run batch plan and production readiness now carry structured prerequisite evidence for each bundled full-batch change: bus remodel, `NO_TRANSIT_IN_RANGE` partial-score fix, network conflation repair, and promoted postal-universe v2 if approved. This makes the one-attempt full-batch approval gate checkable before any expensive run. This is reporting and test coverage only; it does not run geocoding, scoring, export, deployment, public-data writes, input rebuilds, or locked weight changes.

2026-08-21 - P239 postal-universe version guard:
Postal-universe preparation now defaults to a numeric version tag (`v2`) and writes versioned universe/geocoded artifact paths. The wrapper refuses to run if any target versioned artifact already exists, and the Python postal-universe builder refuses to overwrite an existing output or summary path even when called directly. This enforces the v1/v2/v3 input-artifact rule without building, geocoding, scoring, exporting, deploying, mutating public data, or changing locked weights.

2026-08-21 - P240 postal-universe CLI early guard:
Direct postal-universe CLI calls now infer a versioned summary path from a versioned `--output`, validate output paths before loading source data, and return a clean JSON error when the default unversioned paths would be used. This prevents accidental source scans or late failures for unsafe unversioned artifact targets. This is CLI safety and test coverage only; it does not build a universe, geocode, score, export, deploy, mutate public data, or change locked weights.

2026-08-21 - P241 heat-presentation analysis output guard:
The heat/rain presentation helper should not rewrite historical evidence when someone reruns it. Its default output now resolves from the repository root to `qa/analysis/heat_presentation_investigation.json`, and `write_report` refuses to overwrite an existing output unless `--overwrite` is explicit. The helper's UI audit was also refreshed from stale fixed-line P5 strings to current shelter-map copy and now resolves entries by string location so future line shifts do not masquerade as product regressions. This is analysis-tool safety and test coverage only; it does not alter heat/rain scoring, inputs, exports, public data, deployment, or locked weights.

2026-08-21 - P242 dated freshness snapshot:
The browser freshness sentence should not describe a fixed snapshot as merely the `latest manifest-only check` without a date. The first view now says the counts are from the `21 Aug 2026 manifest-only check`, preserving the same measured 12 current, 6 stale, 2 manual, 1 unknown-age classification and NParks Leaf Area Index age of 112.6 days. This is browser honesty copy and test coverage only; it does not rerun freshness, fetch sources, alter manifests, inputs, scoring, exports, public data, deployment, or locked weights.

2026-08-21 - P243 readiness source-freshness timestamp:
Production readiness source-freshness evidence should carry the timestamp used for manifest-only classification. `source_freshness_readiness()` now resolves a single `checked_at` value, passes it to every per-source freshness status, and includes that ISO-8601 timestamp in the returned `source_freshness` block. This is readiness-reporting metadata and test coverage only; it does not fetch sources, alter manifests, inputs, scoring, exports, public data, deployment, or locked weights.

2026-08-21 - P244 readiness source-freshness summary timestamp:
Production readiness source-freshness evidence should not require raw JSON inspection to find the timestamp used for manifest-only classification. The reported-state summary now starts with the ISO-8601 `checked_at` timestamp, and missing/unreadable source-freshness states carry the same `checked_at` field for consistency. This is readiness-reporting metadata and test coverage only; it does not fetch sources, alter manifests, inputs, scoring, exports, public data, deployment, or locked weights.

2026-08-21 - P245 freshness CLI checked-at output:
The zero-mutation source-freshness CLI should name the timestamp used to compute source ages, matching the readiness evidence policy. `run_freshness_report()` now resolves one `checked_at` timestamp, passes it to every per-source status, and prints it in the first line of `run.py check --freshness-only` output. This is reporting metadata and test coverage only; it does not fetch sources, alter manifests, inputs, scoring, exports, public data, deployment, or locked weights.

2026-08-21 - P246 shelter-map user-agent identifiers:
Maintained pipeline HTTP user-agent identifiers should use the current S.H.I.O.K. Shelter Map product frame rather than the retired SHIOK Index / Singapore Walk-to-Transit Index names. Fetch, bus, bounded geocode, postal-universe, OneMap probe, OneMap validation, and data.gov.sg resolver callers now identify as `sgSHIOK-Shelter-Map...`, with regression coverage over those files. This changes only future request metadata if those tools are explicitly run; it does not call upstream APIs, fetch sources, alter manifests, inputs, scoring, exports, public data, deployment, or locked weights.

2026-08-21 - P247 README shelter-map bundle wording:
Operator onboarding should describe the active static artifact as the live shelter-map bundle, not primarily as a score bundle. README local-data wording and the web data-loader comment now use shelter-map bundle language while preserving the exact locked-score availability counts and the readiness requirement. This is documentation/comment and test coverage only; it does not alter runtime data loading, manifests, inputs, scoring, exports, public data, deployment, or locked weights.

2026-08-21 - P248 clicked-stop shelter-map bundle wording:
Clicked-stop previews should keep the shelter-map bundle frame even when explaining why preview evidence is not authoritative. The preview note now says the clicked stop is not part of the published shelter-map bundle yet, and the preview provenance reason says published locked scores come from the shelter-map bundle. The live-preview helper comment no longer overclaims full provenance for the legacy published bundle. This is browser copy/comment and test coverage only; it does not alter preview routing, score values, scoring, exports, inputs, public data, deployment, or locked weights.

2026-08-21 - P249 transit picker shelter-map bundle wording:
The transit-stop picker helper should describe the artifact limitation as a shelter-map bundle limitation, not a score-bundle limitation. Its source comment now says the current shelter-map bundle does not ship ranked candidate lists or per-stop route geometry, preserving the straight-line-distance limitation and behavior. This is browser comment/test coverage only; it does not alter nearest-stop ranking, map rendering, routing, score values, exports, inputs, public data, deployment, or locked weights.

2026-08-21 - P250 deployed-bundle audit CLI wording:
The current-bundle audit CLI is an operator-facing tool for the deployed shelter-map artifact, even though some fields inside that artifact are locked scores. Its argparse description now says `current deployed shelter-map bundle` instead of `current deployed score bundle`, with a focused test guard. This is CLI help text and test coverage only; it does not read bundles, run audits, mutate QA outputs, alter scoring, export, deploy, public data, inputs, or locked weights.

2026-08-21 - P251 freshness cadence interpretation:
README source-freshness guidance should explain that `current` is a local manifest freshness classification, not proof that no newer upstream geospatial release exists. The local-data section now states that LTA geospatial listings such as Covered Linkway use a quarterly cadence with a 120-day stale threshold, and that upstream should still be checked before an approved release batch. This is documentation and test coverage only; it does not probe upstream APIs, fetch sources, mutate manifests or inputs, score, export, deploy, public data, or locked weights.

2026-08-21 - P252 no-transit locked-score policy:
The full-batch prerequisite evidence now records that a future `NO_TRANSIT_IN_RANGE` partial-score fix must preserve the locked-score rule: missing or no-transit component terms remain zero-contribution under the locked weights, and any four-of-five presentation requires a new explicit display state rather than silent renormalisation. This is readiness/batch-plan reporting and test coverage only; it does not change score formulas, run scoring, export, mutate inputs, public data, deployment, or locked weights.

2026-08-21 - P253 transit picker shelter-map panel comment:
The transit-stop picker source comment now says the shelter-map panel announces the active stop's selected walk distance, instead of calling it the primary score card and routed distance. This keeps maintained web source aligned with the product frame where shelter-map evidence leads and the locked score is secondary. This is comment and test coverage only; it does not alter rendering, transit candidate ordering, route geometry, scoring, exports, public data, deployment, or locked weights.

2026-08-21 - P254 maintained web source shelter-map panel wording:
Remaining maintained web type/test comments that described the result surface as the score card now use shelter-map panel and selected-walk wording. This keeps developer-facing source aligned with the settled product hierarchy without changing rendered UI or test assertions. This is comment/test wording only; it does not alter runtime behavior, route geometry, scoring, exports, public data, deployment, or locked weights.

2026-08-21 - P255 freshness-only CLI manifest-only disclosure:
The zero-mutation `run.py check --freshness-only` output now prints `Manifest-only check: no upstream URLs were probed.` immediately after the checked timestamp. This keeps the command itself aligned with the README caveat that local freshness status does not prove no newer upstream release exists. This is CLI disclosure and test coverage only; it does not probe upstream APIs, fetch sources, mutate manifests or inputs, score, export, deploy, public data, or locked weights.

2026-08-21 - P256 readiness source-freshness scope fields:
Production-readiness source-freshness JSON now carries `scope: manifest_only` and `upstream_urls_probed: false` in reported, missing, and unreadable states. This makes the same no-upstream-probe limitation machine-readable for release-gate consumers, not only visible in CLI text and README prose. This is readiness reporting and test coverage only; it does not probe upstream APIs, fetch sources, mutate manifests or inputs, score, export, deploy, public data, or locked weights.

2026-08-21 - P257 readiness source-freshness human summary:
The production-readiness source-freshness human summary now starts `manifest-only source freshness checked at...` instead of the generic `source freshness checked at...`. This makes the no-upstream-probe limitation visible to text readers as well as JSON consumers. This is readiness wording and test coverage only; it does not probe upstream APIs, fetch sources, mutate manifests or inputs, score, export, deploy, public data, or locked weights.

2026-08-21 - P258 structured recent-source gap policy:
The P19 recent public-source miss measurement should be carried as structured policy data, not only prose. Dry-run batch planning and production readiness now expose `recent_public_source_gap_sample` beside OSM and OneMap controls: 976 HDB completion and BCA MCST proxy rows with postals from 2021-2026, 8 missing rows, 0.819672 percent missing, and the verdict that candidate-source-first v2 remains required. This is reporting/policy data only; it does not alter inputs, exports, public data, scoring, deployment, or locked weights.

2026-08-21 - P259 lamp overlay versioned output guard:
Lamp overlay generation should enforce the same numeric artifact-version policy as postal-universe work. `pipeline.lamp_overlay` now rejects output directory names that do not end in a positive numeric version tag such as `_v2`, and it does so before creating the directory. Existing non-empty-output protection remains in place. This is a generation-safety guard and test coverage only; it does not build a lamp artifact, mutate existing artifacts, alter public data, score, export, deploy, or touch locked weights.

2026-08-21 - P260 first-view freshness no-upstream-probe disclosure:
The first-view freshness sentence should not rely on `manifest-only check` alone to convey that no live upstream check happened. The browser now adds `No upstream URLs were probed.` to the same data freshness line, preserving the existing 12 current, 6 stale, 2 manual, 1 unknown-age counts and stale-source list. This is browser honesty copy and test coverage only; it does not probe upstream APIs, fetch sources, mutate manifests or inputs, score, export, deploy, public data, or touch locked weights.

2026-08-21 - P261 readiness structured universe policy:
Production readiness should expose the settled postal-universe policy as structured data, not only prose. Its `features.source_policy` block now includes `frozen_v1`, `v2`, and `onemap_search_role` beside the existing P19 sample, OSM coverage, and OneMap controls, matching the operational policy already emitted by dry-run batch planning. This is readiness reporting and test coverage only; it does not fetch sources, mutate manifests or inputs, score, export, deploy, public data, or touch locked weights.

2026-08-21 - P262 DataMall geospatial discovery drift:
A metadata-only DataMall geospatial discovery probe found that current authenticated discovery for Covered Linkway and pedestrian overhead bridge/underpass resolves to generic `dmgeospatial` S3 paths, while frozen v1 records dated `Mar2026` static URLs in `raw/manifest.json`; traffic signals still matches the frozen redacted base URL. This is not proof that bytes changed, because no source payload was downloaded and no input was rebuilt. It is a release-risk signal: any approved future release batch that refreshes LTA geospatial sources must do so as a new numbered input version and compare hashes/counts against frozen v1. Existing v1 artifacts remain untouched.

2026-08-21 - P263 DataMall signed URL regression:
Current DataMall geospatial fallback returns `dmgeospatial` S3 links with `X-Amz-*` presigned query parameters. `stable_manifest_url()` already strips those parameters before manifest persistence, and fetch tests now explicitly guard that current URL shape. This is provenance-safety test coverage only; it does not fetch sources, mutate manifests or inputs, score, export, deploy, public data, or touch locked weights.

2026-08-21 - P265 README DataMall discovery-only command:
README local-data guidance should name the safe command for checking current LTA DataMall geospatial discovery links, not just tell operators to check upstream. It now documents `uv run python run.py check --geospatial-discovery-only`, including that the command downloads no payloads, writes no manifest, and treats a changed discovery URL as a reason for a new numbered input version rather than an in-place repair. This is documentation and test coverage only; it does not fetch source payloads, mutate manifests or inputs, score, export, deploy, public data, or touch locked weights.

2026-08-21 - P266 structured DataMall discovery policy:
Dry-run batch planning and production readiness should carry the P262/P264 DataMall geospatial discovery drift as structured source-policy data, not only as README prose and CLI output. Their source-policy blocks now record the no-payload/no-manifest-write command, the two changed sources (`covered_linkway`, `overhead_bridge_underpass`), the matching `traffic_signals` source, and the rule that changed discovery URLs require a new numbered input version rather than an in-place repair. This is reporting/test coverage only; it does not probe upstream APIs, fetch source payloads, mutate manifests or inputs, score, export, deploy, public data, or touch locked weights.

2026-08-21 - P267 DataMall geospatial source notes:
`pipeline/config/sources.yaml` should not continue describing DataMall geospatial listing sources as unauthenticated public/static downloads after P262/P264 showed current discovery can require authenticated `GeospatialWholeIsland` fallback. The three DataMall geospatial source notes now describe the frozen-v1/current-discovery distinction and repeat that any refresh must be a new numbered input version rather than an in-place repair. This is maintained-source documentation and test coverage only; it does not change source keys, cadence, manifests, raw inputs, fetching behavior, scoring, export, deploy, public data, or locked weights.

2026-08-21 - P268 structured Leaf Area Index reference policy:
Dry-run batch planning and production readiness should expose the settled Leaf Area Index policy in structured source-policy data. `leaf_area_index` now appears as a non-score reference source: it is tracked for source freshness only, excluded from score source hashes, and cannot become route-level shade evidence without a separate species-located canopy inventory and approved model design. This is reporting/test coverage only; it does not alter manifests, source hashes, shade geometry, scoring, export, deploy, public data, or locked weights.

2026-08-21 - P269 structured night-lighting layer policy:
Dry-run batch planning and production readiness should expose the settled lamp-post policy in structured source-policy data: `lamp_posts` powers the separate `web/public/data/lamp_posts_v1/` night-lighting map layer, is not part of the locked score, is release-gated by production readiness, and future lamp overlay artifacts must use new numbered directories. This is reporting/test coverage only; it does not build or mutate lamp artifacts, public data, source manifests, scoring, export, deploy, or locked weights.

2026-08-21 - P270 structured source-freshness policy:
Dry-run batch planning and production readiness should expose the source-freshness check boundary in structured source-policy data. The manifest-only command is `uv run python run.py check --freshness-only`; it probes no upstream URLs, writes no manifest, and reports release context rather than corruption or hash-repair status. A stale result means plan a versioned refresh, not an in-place frozen-v1 mutation. This is reporting/test coverage only; it does not probe upstream APIs, fetch sources, mutate manifests or inputs, score, export, deploy, public data, or locked weights.

2026-08-21 - P271 bus-connector diagnostic shelter-map wording:
Bus-connector diagnostics should tell operators to refresh a targeted shelter-map bundle, not a targeted score bundle, before promoting recovered rows into active validation failures. The diagnostic still concerns score-bearing rows, but the current artifact is the shelter-map bundle with locked scores inside it; using score-bundle language weakens the settled shelter-first operator frame. This is diagnostic copy and test coverage only; it does not run diagnostics, score, export, deploy, mutate public data, mutate inputs, or touch locked weights.

2026-08-21 - P272 P10 provenance coverage Leaf Area Index wording:
The P10 provenance coverage helper should no longer describe shade/greenery source hashes as possibly `hash-shipped but unconsumed`, because Leaf Area Index now has an explicit settled policy: it is a freshness-only non-score reference, while scored shade/greenery inputs remain identified through source hashes when present. This is analysis-helper wording and static test coverage only; it does not run the helper, probe sources, mutate manifests or inputs, score, export, deploy, mutate public data, or touch locked weights.

2026-08-21 - P273 P19 gap-measurement cache status:
The P19 postal-universe gap measurement should have a cheap read-only status mode before any operator decides to call APIs or update resumable QA caches. `scripts/analysis/p19_universe_gap_measurement.py --cache-status-only` now reports existing `qa/p19` cache/report presence, byte sizes, HDB geocode query count, Overpass postcode count, summary timestamp, and detail row counts, while declaring `will_call_apis: false` and `will_write_files: false` and exiting before loading the postal universe. This is measurement tooling and test coverage only; it does not call data.gov.sg, OneMap, or Overpass, does not mutate `qa/p19`, inputs, public data, scoring, exports, deployments, or locked weights.

2026-08-21 - P274 P19 cache status in source-policy surfaces:
Dry-run batch planning and production readiness should point operators at the read-only P19 cache-status check wherever they report the recent public-source gap sample. The shared `RECENT_PUBLIC_SOURCE_GAP_SAMPLE` policy now includes the `--cache-status-only` command, declares that it calls no APIs and writes no files, and names the cached summary/detail paths. This is reporting/test coverage only; it does not run the P19 measurement, call data.gov.sg, OneMap, or Overpass, mutate `qa/p19`, mutate inputs, score, export, deploy, public data, or touch locked weights.

2026-08-21 - P275 README P19 cache-status command:
Operator onboarding should name the safe way to inspect the cached P19 postal-universe gap measurement, not only state the 8-of-976 result. The README universe-status section now points to `uv run python scripts/analysis/p19_universe_gap_measurement.py --cache-status-only` and states that it does not call data.gov.sg, OneMap, or Overpass. This is documentation/test coverage only; it does not run the measurement, call APIs, mutate `qa/p19`, mutate inputs, score, export, deploy, public data, or touch locked weights.

2026-08-21 - P276 README uv operator commands:
Operator onboarding should run readiness and batch-plan commands inside the project environment, matching the existing `uv run` guidance for freshness and P19 cache-status checks. README local-data guidance now says `uv run python scripts/production_readiness.py` and `uv run python run.py batch-plan` instead of bare system `python`, avoiding missing-dependency failures before operators reach the intended safety checks. This is documentation/test coverage only; it does not run readiness, batch planning, geocoding, scoring, export, deploy, mutate inputs, public data, or locked weights.

2026-08-21 - P277 P19 gap status runner task:
The cached P19 postal-universe gap measurement should be reachable through the project task runner, not only a long analysis-script invocation. `uv run python run.py p19-gap-status` now delegates to `scripts.analysis.p19_universe_gap_measurement --cache-status-only`, preserving the no-API/no-write boundary while making the measurement status discoverable beside other safe checks. This is operator tooling/reporting/test coverage only; it does not call APIs, mutate `qa/p19`, load or mutate inputs, score, export, deploy, public data, or locked weights.

2026-08-21 - P278 measured address-universe caveat:
The first-view address-universe caveat should carry the measured P19 gap count, not only the vague statement that recent-source misses exist. The title card now says the frozen v1 universe is from a June 2020 OneMap-derived postal scrape and that a 2021-2026 public-source sample found 8 missing rows out of 976. The detailed HDB completion and BCA MCST proxy line remains below it. This is browser copy and test coverage only; it does not alter search behavior, manifests, inputs, public data, scoring, export, deploy, or locked weights.

2026-08-21 - P279 full locked score availability copy:
The first-view availability disclosure should keep the secondary metric explicitly named as the locked score even inside the count phrase. The formatter now says `full locked scores` and `full locked score` instead of generic `full scores` and `full score`, while preserving the same manifest-derived counts and breakdown for partial shelter-map evidence, beyond-range rows, and awaiting-score rows. This is browser copy and test coverage only; it does not alter manifests, score values, inputs, public data, scoring, export, deploy, or locked weights.

2026-08-21 - P280 selected-card full locked score copy:
Selected-card empty score states should use the same locked-score frame as the first-view availability disclosure. The awaiting-score card title, reason chip, live announcement, and browser-smoke detector now say `No full locked score in this bundle` instead of generic `No full score in this bundle`, keeping missing locked-score availability separate from shelter-map evidence availability. This is browser copy/test/smoke coverage only; it does not alter route evidence, score values, manifests, inputs, public data, scoring, export, deploy, or locked weights.

2026-08-21 - P281 README full locked score copy:
README local-data guidance should use the same locked-score availability language as the browser first view. The active bundle description now says `95,157 full locked scores out of 124,443 records` instead of generic `full scores`, while preserving the same missing-count breakdown and deployment/artifact constraints. This is documentation and test coverage only; it does not alter manifests, score values, inputs, public data, scoring, export, deploy, or locked weights.

2026-08-21 - P282 README task-runner surface:
README's repo map should reflect the current `run.py` operator surface, not only the old compact task list. The `run.py` line now separates safe reports (`check --freshness-only`, `check --geospatial-discovery-only`, `p19-gap-status`, `readiness`, `batch-plan`) from gated pipeline tasks (`ingest`, `network`, `score`, `export`, `validate`, `publish`, `test`) while preserving the publish-validate guard. This is documentation and test coverage only; it does not run or alter reports, inputs, scoring, export, public data, deploy, or locked weights.

2026-08-21 - P283 README legacy provenance reproducibility:
README ground rules should not overclaim that every published score is reproducible from hashed inputs and tagged code, because the active published bundle is an accepted legacy artifact that predates record-level scoring-input and network provenance. The ground-rule summary now states the narrower verified fact: published score values, coordinates, and route origins have been independently verified, while the legacy bundle lacks the later provenance fields. This is documentation and test coverage only; it does not alter manifests, score values, inputs, public data, scoring, export, deploy, or locked weights.

2026-08-21 - P284 CLAUDE task-runner surface:
`CLAUDE.md` is part of the agent startup surface, so its repo-layout `run.py` description should match README's safe-report/gated-task split. The doc now names safe reports (`check --freshness-only`, `check --geospatial-discovery-only`, `p19-gap-status`, `readiness`, `batch-plan`) and describes the remaining runner surface as gated pipeline tasks instead of the old compact task list. This is agent-facing documentation and test coverage only; it does not run or alter reports, inputs, scoring, export, public data, deploy, or locked weights.

2026-08-21 - P285 README runner readiness command:
Operator documentation should invoke production readiness through the project task runner now that `run.py readiness` is documented as a safe report. README publish and full-batch planning guidance now uses `uv run python run.py readiness` instead of calling `scripts/production_readiness.py` directly, and `tests/test_run.py` guards that the task dispatches to `scripts.production_readiness` with `PYTHONHASHSEED=0`. This is documentation and task-runner test coverage only; it does not run readiness, scoring, export, deploy, public data, or locked weights.

2026-08-21 - P286 agent runner command:
Agent-facing operator guidance should use the uv-managed task runner command consistently. `CLAUDE.md` now documents `uv run python run.py <task>`, `uv run python run.py test`, and `uv run python run.py publish`, with test coverage rejecting the older bare `python run.py ...` guidance. This is documentation and test coverage only; it does not execute tasks, alter the runner, change scoring, mutate exports, touch public data, or modify locked weights.

2026-08-21 - P287 runner help command:
The task runner's own help text should match the uv-managed invocation shown in README and `CLAUDE.md`. `run.py` now advertises `Usage: uv run python run.py <task> [options]`, with a focused test rejecting the older bare-system-Python usage line. This is command-help text and test coverage only; it does not execute tasks, change runner dispatch, score, export, deploy, mutate public data, or touch locked weights.

2026-08-21 - P288 runner help safe gates:
The task runner help should make the safe-report boundary visible before an operator chooses a task. `run.py --help` now separates safe reports (`check --freshness-only`, `check --geospatial-discovery-only`, `p19-gap-status`, `readiness`, `batch-plan`) from gated pipeline tasks (`ingest`, `network`, `score`, `score-batch`, `export`, `export-transit`, `validate`, `publish`). This is command-help text and test coverage only; it does not execute tasks, change dispatch, score, export, deploy, mutate public data, or touch locked weights.

2026-08-21 - P289 runner help task headline:
The task runner help should not make the argparse choice list compete with the curated safe-report/gated-task split. The parser now uses `task` as the positional metavar and exposes a testable `build_parser()` helper, so `run.py --help` leads with `usage: run.py [-h] task` and the safe/gated sections carry the task taxonomy. This is help formatting and test coverage only; it does not execute tasks, change dispatch, score, export, deploy, mutate public data, or touch locked weights.

2026-08-21 - P290 title-card gap copy:
The browser title card should state the frozen address universe and the measured recent-source gap without repeating the same 8-of-976 fact twice. The first freshness line now says the address universe is frozen v1 from a June 2020 OneMap-derived postal scrape, and the next line names the P19 recent public-source check with 8 missing rows out of 976 HDB completion and MCST proxy rows from 2021-2026. This is browser copy and test coverage only; it does not alter search, manifests, inputs, scoring, exports, public data, deployment, or locked weights.

2026-08-21 - P291 no-results gap copy:
The address-search no-results message should use the same measured frozen-bundle limitation as the title card instead of vague `measured recent-source misses` wording. It now says the frozen shelter-map bundle's recent public-source check found 8 missing rows out of 976 while preserving the separate OneMap lookup failure and 6-digit postal-code suggestion. This is browser copy and test coverage only; it does not alter OneMap search behavior, scoring, inputs, exports, public data, deployment, or locked weights.

2026-08-21 - P292 night-lighting tooltip:
The night-lighting layer's hover title should use the same user-facing layer name as the visible control instead of leading with raw lamp-post terminology. The button title now starts with `Night lighting`, then names the LTA lamp-post source and repeats that the layer is map evidence outside the locked score. This is browser copy and test coverage only; it does not alter lamp data, map loading, scoring, exports, public data, deployment, or locked weights.

2026-08-21 - P293 night-lighting detail state:
The selected-walk details strip should describe night lighting as a map-layer state, not as an ambiguous `Layer on/off` route detail. The value now says `Map layer on` or `Map layer off`, preserving the note that LTA lamp-post points are map evidence outside the locked score. This is browser copy and test coverage only; it does not alter lamp data, map loading, scoring, exports, public data, deployment, or locked weights.

2026-08-21 - P294 footer night-lighting evidence:
The first-view footer should name the night-lighting layer alongside covered-walkway and exposure-gap evidence, because night lighting is the settled second map layer even though it remains outside the locked score. The footer now says `Source-derived covered-walkway, exposure-gap, and night-lighting map evidence.` This is browser copy and test coverage only; it does not alter lamp data, map loading, scoring, exports, public data, deployment, or locked weights.

2026-08-21 - P295 night-lighting rendered test:
Rendered accessibility coverage should guard the P293 `Map layer on` wording for selected-walk night-lighting state, not the retired ambiguous `Layer on` wording. This is test coverage and evidence only; it does not alter browser copy, lamp data, map loading, scoring, exports, public data, deployment, or locked weights.

2026-08-21 - P296 README routed-walk framing:
README opening copy should match the settled shelter-map frame and CLAUDE.md by saying the app leads with exposed gaps on real routed walks, not generic routed paths. This is documentation and test coverage only; it does not alter browser copy, scoring, exports, public data, deployment, or locked weights.

2026-08-21 - P297 OneMap search input label:
The first-view search input should state that address search uses OneMap while 6-digit postal lookup remains direct. The placeholder and accessible label now say `Search OneMap address or 6-digit postal`, reducing ambiguity between OneMap lookup and the frozen shelter-map bundle. This is browser copy and test coverage only; it does not alter search behavior, scoring, exports, public data, deployment, or locked weights.

2026-08-21 - P298 empty-search prompt:
The empty shelter-map panel should match the search input's OneMap-address/direct-postal behavior instead of telling users only to find a postal code. It now says `Find an address or postal code` and names `OneMap address or 6-digit postal code` in the helper text. This is browser copy and test coverage only; it does not alter search behavior, scoring, exports, public data, deployment, or locked weights.

2026-08-21 - P299 map empty-search summary:
The map's non-visual empty summary should match the visible search behavior by naming OneMap address search and direct 6-digit postal lookup. It now says `Search a OneMap address or 6-digit postal code` before listing covered-walkway ratio, exposed gaps, night lighting, and nearby transit. This is browser copy and test coverage only; it does not alter map data, search behavior, scoring, exports, public data, deployment, or locked weights.

2026-08-21 - P300 OneMap search error copy:
Search error copy should distinguish OneMap lookup failures from direct postal lookup and frozen-bundle availability. The selected-result postal error now says `Selected OneMap result has no usable postal code`, and the generic search fallback says `Failed to search OneMap address`. This is browser copy and test coverage only; it does not alter search behavior, scoring, exports, public data, deployment, or locked weights.

2026-08-21 - P301 shelter-map load error copy:
The selected-postal load fallback should name shelter-map data rather than internal score data, because the first-view product promise is covered-walkway, exposure-gap, night-lighting, and transit evidence with the locked score secondary. The non-Error fallback now says `Failed to load shelter-map data`; thrown fetch errors still pass through unchanged. This is browser copy and test coverage only; it does not alter loading behavior, search, scoring, exports, public data, deployment, or locked weights.

2026-08-21 - P302 OneMap busy-search copy:
The OneMap rate-limit branch should name OneMap search rather than saying generic search is busy, because direct 6-digit postal lookup is local to the frozen shelter-map bundle while address lookup depends on OneMap. The 429 fallback now says `OneMap search is busy. Please try again in a moment.` This is browser copy and test coverage only; it does not alter OneMap request behavior, search, scoring, exports, public data, deployment, or locked weights.

2026-08-21 - P303 planning-area empty rank copy:
The planning-area comparison empty state should say that comparable full locked scores are absent, not generic scored records, because the panel ranks full-score rows while the selected postal may still have shelter-map evidence. The empty state now says `No comparable full locked scores in this planning area.` This is browser copy and test coverage only; it does not alter rank loading, score values, scoring, exports, public data, deployment, or locked weights.

2026-08-21 - P304 planning-area comparison header:
The rank panel header should say `Compare planning-area records` instead of `Compare nearby records`, because the panel loads planning-area ranks rather than a distance-nearby sample. This is browser copy and rendered test coverage only; it does not alter rank loading, score values, scoring, exports, public data, deployment, or locked weights.

2026-08-21 - P305 awaiting locked-score state note:
The `NOT_YET_SCORED` state note should describe user-visible availability, not internal pipeline scoring status. It now says the postal is in the frozen v1 address universe but this shelter-map bundle has no published full locked score for it yet. This is browser copy and rendered test coverage only; it does not alter score states, score values, scoring, exports, public data, deployment, or locked weights.

2026-08-21 - P306 partial locked-score state note:
The `SCORED_PARTIAL` state note should not imply that missing component scores mean the selected postal lacks shelter-map evidence. It now says shelter-map evidence may still be present while one or more component scores are unavailable and locked weights count missing terms as zero. This is browser copy and rendered test coverage only; it does not alter score states, score values, scoring, exports, public data, deployment, or locked weights.

2026-08-21 - P307 no-transit qualifying-stop copy:
The short `NO_TRANSIT_IN_RANGE` copy for `no_transit_candidates_selected` should not sound like no transit exists near the postal. The title/reason now say `No qualifying transit stop within 1.2 km`, while the detailed note continues to name the 1.2 km scoring range and qualifying MRT/LRT exit or bus stop criteria. This is browser copy and test coverage only; it does not alter candidate selection, score states, score values, scoring, exports, public data, deployment, or locked weights.

2026-08-21 - P308 preview reason map-evidence copy:
The live OneMap clicked-stop preview reason should say `Map evidence only` instead of `Not scored in the current bundle`, because the preview intentionally displays covered-walkway evidence for a stop that is outside the published locked-score bundle. This is browser copy and rendered test coverage only; it does not alter live preview geometry, score states, score values, scoring, exports, public data, deployment, or locked weights.

2026-08-21 - P309 README P125 OSM measurement label:
README universe-status onboarding should cite the P125 live Overpass measurement by name when explaining why OSM `addr:postcode` is not the primary address registry. The counts are unchanged: OSM covers only 25,873 of 124,443 frozen postals, so v2 remains candidate-source-first with bounded OneMap Search validation. This is documentation and test coverage only; it does not call APIs, mutate cached P125/P19 evidence, alter inputs, scoring, exports, public data, deployment, or locked weights.

2026-08-21 - P310 CLAUDE universe-source policy:
Agent-facing startup guidance should carry the measured postal-universe policy, not only the product frame and runner commands. `CLAUDE.md` now records frozen v1 as 124,443 records, P19's 8-of-976 recent public-source gap, P125's 25,873 frozen-postal OSM overlap, and the candidate-source-first v2 policy with bounded OneMap Search validation. This is documentation and test coverage only; it does not call APIs, mutate cached evidence, alter inputs, scoring, exports, public data, deployment, or locked weights.

2026-08-21 - P311 runner P19 safe-report boundary:
`run.py --help` should make the `p19-gap-status` safety boundary visible, not only list the task name. The help now states that `p19-gap-status` reads cached P19 measurement status only, calls no APIs, and writes no files. This is task-runner help text and test coverage only; it does not run P19 status, call data.gov.sg, OneMap, or Overpass, mutate QA caches, alter inputs, scoring, exports, public data, deployment, or locked weights.

2026-08-21 - P312 runner safe-report descriptions:
The safe-report section of `run.py --help` should describe why each report is safe, not only name the tasks. The help now states the no-upstream/no-write boundary for `check --freshness-only`, the metadata-only/no-payload/no-manifest boundary for `check --geospatial-discovery-only`, the no-scoring/no-deploy boundary for `readiness`, and the no-scoring dry-run boundary for `batch-plan`. This is runner help text and test coverage only; it does not execute any report, API probe, scoring, export, ingest, network build, public-data mutation, deployment, or locked-weight change.

2026-08-21 - P313 shelter-panel component wording:
The shelter panel should not frame secondary evidence rows as standalone component scores when the product framing is shelter evidence first and the locked score secondary. The planning-area alternate rank mode now says `component evidence view`, and the bus fallback caveat says the `locked bus term remains 0` rather than `this component score remains 0`. This is web copy and test coverage only; it does not change score values, ranking inputs, exports, public data, pipeline inputs, or locked weights.

2026-08-21 - P314 heat reason evidence wording:
The shelter panel's reason chips should frame heat as evidence, not as an independent score headline. The high-side heat reason now says `Stronger heat-proxy evidence` instead of `Better heat-proxy score`, matching the existing `Low heat-proxy evidence` low-side reason and the four-row shelter-map presentation. This is web copy and test coverage only; it does not change score values, score reasons selection, ranking inputs, exports, public data, pipeline inputs, or locked weights.

2026-08-21 - P315 bus reason service-evidence wording:
The shelter panel's bus reason chips should frame bus as service evidence, not as an unqualified connectivity verdict. The bus low/high reason labels now say `Limited bus-service evidence` and `Stronger bus-service evidence`, while the direct-bus fallback path still uses `Nearby bus service not walk-verified`. This is web copy and test coverage only; it does not change score values, reason selection, routing, ranking inputs, exports, public data, pipeline inputs, or locked weights.

2026-08-21 - P316 empty map night-lighting label:
The route map's empty-state non-visual label should name night-lighting evidence as part of the map scope, not only transit POIs. The no-route map aria label now says `Singapore shelter map with MRT stations, LRT stations, bus stops, and night-lighting evidence`, while route-specific summaries and the live night-lighting overlay status remain unchanged. This is accessibility copy and test coverage only; it does not change map data, lamp tiles, routes, scores, exports, public data, pipeline inputs, or locked weights.

2026-08-21 - P317 partial locked-score term wording:
The partial locked-score note should describe missing locked-weight terms, not standalone component scores. Partial records now say `one or more locked terms are unavailable; locked weights count missing terms as zero`, while preserving the warning that shelter-map evidence may still be present. This is web copy and test coverage only; it does not change score state logic, score values, missing-term handling, exports, public data, pipeline inputs, or locked weights.

2026-08-21 - P318 no-subscore reason term wording:
When a record has shelter-map paths but no subscore block, the shelter-panel reason chip should say `Locked terms unavailable` rather than `Locked score incomplete`. This keeps the reason aligned with the partial locked-score note and avoids implying that the shelter-map evidence itself is incomplete. This is web copy and test coverage only; it does not change score state logic, score values, missing-term handling, exports, public data, pipeline inputs, or locked weights.

2026-08-21 - P319 bus rank option service-evidence wording:
The planning-area rank dropdown should use the same bus-service evidence wording as the shelter panel, not the older `Bus connectivity` label. The bus rank option now says `Bus-service evidence`; it still ranks by the existing locked bus subscore field and does not change rank calculations. This is web copy and test coverage only; it does not change score values, ranking inputs, ranking order, exports, public data, pipeline inputs, or locked weights.

2026-08-21 - P320 planning-area rank labels as evidence views:
The planning-area rank dropdown should present non-overall rank modes as evidence views, not as independent component-score names. The option labels now read `Rain-shelter evidence`, `Transit-access evidence`, `Bus-service evidence`, `Heat-proxy evidence`, and `Crossing-friction evidence`; the `Locked SHIOK score` option remains the overall sort. This is web copy and test coverage only; it does not change rank calculations, score values, ranking inputs, ranking order, exports, public data, pipeline inputs, or locked weights.

2026-08-21 - P321 planning-area rank helper evidence wording:
The planning-area rank helper should match the rank menu's evidence-view framing. When the panel is open on a non-overall metric, it now says `Planning-area evidence view; locked SHIOK score is unchanged.` instead of `Planning-area component evidence view; locked SHIOK score is unchanged.` This is web copy and test coverage only; it does not change rank calculations, score values, ranking inputs, ranking order, exports, public data, pipeline inputs, or locked weights.

2026-08-21 - P322 planning-area rank select accessibility label:
The planning-area rank select's screen-reader label should describe the same evidence-view surface sighted users see. It now says `Choose planning-area evidence view` instead of `Rank records by`, while the visible dropdown options and rank calculations remain unchanged. This is web accessibility copy and test coverage only; it does not change rank calculations, score values, ranking inputs, ranking order, exports, public data, pipeline inputs, or locked weights.

2026-08-21 - P323 display-row unavailable fallback wording:
Unavailable display-row metadata should name the missing thing rather than generic score availability. The bus row fallback now says `Bus evidence unavailable` instead of `No bus score`, and the locked score row fallback now says `No full locked score` instead of `No locked score`. This is web copy and test coverage only; it does not change row inclusion, score values, ranking inputs, exports, public data, pipeline inputs, or locked weights.

2026-08-21 - P324 outside-bundle empty-state recent-source caveat:
The outside-bundle empty state should connect the frozen June 2020 address-universe limitation with the measured recent-source check, without claiming the searched postal is definitely a known miss. It now says the current bundle is tied to the frozen June 2020 address universe and that the recent public-source check found 8 missing rows out of 976. This is web copy and test coverage only; it does not change lookup logic, score values, exports, public data, pipeline inputs, or locked weights.

2026-08-21 - P325 outside-bundle live-region caveat:
The outside-bundle live-region announcement should carry the same frozen-universe and recent-source caveat as the visible empty state. It now says the selected postal is outside the shelter-map bundle tied to the frozen June 2020 address universe and that the recent public-source check found 8 missing rows out of 976, instead of only saying it is not in the current shelter-map bundle. This is web accessibility copy and test coverage only; it does not change lookup logic, score values, exports, public data, pipeline inputs, or locked weights.

2026-08-21 - P326 search no-results live-region recent-source caveat:
The OneMap address-search no-results live-region announcement should carry the same recent-source caveat as the visible no-results box. It now says no OneMap address result was found, suggests a 6-digit postal code, and separately notes the frozen shelter-map bundle's recent public-source check found 8 missing rows out of 976. This is web accessibility copy and test coverage only; it does not change search logic, API calls, score values, exports, public data, pipeline inputs, or locked weights.

2026-08-21 - P327 missing locked-term display copy:
Missing shelter/access display-row values should be framed as unavailable evidence or unavailable locked terms, not as generic "Not scored" component rows. The four-row shelter-map breakdown now renders missing per-term values as "Unavailable", uses "Shelter evidence unavailable" and "Access term unavailable" for the row metadata, and keeps the full locked-score fallback as "No full locked score". This is web copy and test coverage only; it does not change score values, row inclusion, ranking logic, exports, public data, pipeline inputs, or locked weights.

2026-08-21 - P328 outside-bundle empty-state bundle naming:
The outside-bundle visible empty state should name the shelter-map bundle explicitly, matching the surrounding product framing and the non-visual announcement. It now says "this shelter-map bundle is tied to the frozen June 2020 address universe" instead of "the current bundle is tied..." while preserving the 8-of-976 recent public-source caveat. This is web copy and test coverage only; it does not change lookup logic, score values, exports, public data, pipeline inputs, or locked weights.

2026-08-21 - P329 locked transit range copy:
NO_TRANSIT_IN_RANGE copy should describe the 1.2 km constraint as a locked release transit range, not as the "current scoring range". The affected empty-state notes and reason chips now say "locked transit range" / "locked 1.2 km transit range" while preserving the same 1.2 km threshold and fallback behavior. This is web copy and test coverage only; it does not change transit selection, route lookup, score values, exports, public data, pipeline inputs, or locked weights.

2026-08-21 - P330 transit range heading cleanup:
NO_TRANSIT_IN_RANGE headings and no-candidate notes should not retain "scoring range" wording after the release range was reframed as locked. The far-connected-walk heading now says "Transit beyond locked range", and the no-candidate note says the postal has no qualifying MRT/LRT exit or bus stop within the locked 1.2 km transit range. This is web copy and test coverage only; it does not change transit selection, route lookup, score values, exports, public data, pipeline inputs, or locked weights.

2026-08-21 - P331 locked-score sort target copy:
The locked-score display row should say the locked score sorts the published shelter-map bundle, not the generic current bundle. This keeps the secondary score row tied to the frozen release artifact while preserving the same score value, row order, and locked-score availability behavior. This is web copy and test coverage only; it does not change score values, ranking logic, exports, public data, pipeline inputs, or locked weights.

2026-08-21 - P332 locked-score availability transit-range copy:
The first-view locked-score availability disclosure should use the same locked transit-range wording as the selected-card NO_TRANSIT_IN_RANGE states. Records in NO_TRANSIT_IN_RANGE now appear as "beyond locked transit range" instead of "beyond current transit range" while preserving the manifest-derived counts and roughly-a-quarter disclosure. This is web copy and test coverage only; it does not change manifest parsing, state counts, score values, exports, public data, pipeline inputs, or locked weights.

2026-08-21 - P333 rain/heat locked-release copy:
The shelter-exposure display row should describe the rain/heat overlap as a property of this locked release, not as a vague current condition. It now says "In this locked release, rain shelter and heat comfort share mostly the same covered-walkway evidence." This is web copy and test coverage only; it does not change row inclusion, score values, ranking logic, exports, public data, pipeline inputs, or locked weights.

2026-08-21 - P334 README locked transit range wording:
README onboarding should mirror the browser's locked-score availability wording. The active-bundle limitation now says non-full records may be "beyond locked transit range" instead of "beyond current transit range", matching the selected-card and first-view app copy. This is documentation and test coverage only; it does not change manifest parsing, state counts, score values, exports, public data, pipeline inputs, or locked weights.

2026-08-21 - P335 Section 10 proposal stale-current wording:
The committed Section 10 presentation proposal should not preserve stale "current" language after P18 landed the four-row shelter-first presentation. The proposal now describes the old rows as the prior/pre-P18 state, uses the same locked-release rain/heat overlap sentence as the app, and says the locked score sorts the published shelter-map bundle. This is documentation and test coverage only; it does not change app rendering, score values, exports, public data, pipeline inputs, or locked weights.

2026-08-21 - P336 heat presentation audit string alignment:
The heat-presentation analysis helper should audit the current app copy, not retired strings from earlier presentation phases. Its UI audit entries now use "Stronger heat-proxy evidence" and the locked-release rain/heat overlap sentence, and tests reject the old "Better heat-proxy score" and "currently share" strings. This is analysis metadata and test coverage only; it does not run bundle analysis, alter app rendering, score values, exports, public data, pipeline inputs, or locked weights.

2026-08-21 - P337 readiness help published-bundle wording:
The safe-report help for `run.py readiness` should name the published shelter-map bundle rather than the generic current bundle. The docstring and help output now say readiness validates the published shelter-map bundle and release gates without scoring or deploying. This is operator help text and test coverage only; it does not run readiness, alter release gates, score values, exports, public data, pipeline inputs, or locked weights.

2026-08-21 - P338 audit bundle help published-bundle wording:
The read-only active-bundle audit helper should use the same published shelter-map bundle wording as the rest of the operator surface. Its CLI description and `--state-only` help now name the published shelter-map bundle instead of the current bundle. This is operator help text and test coverage only; it does not run the audit, alter reports, score values, exports, public data, pipeline inputs, or locked weights.

2026-08-21 - P339 targeted refresh absent-postal wording:
The targeted bundle refresh helper should name the published shelter-map bundle when selected postals are absent from the source bundle. Its early validation error now says none of the selected postals exist in the published shelter-map bundle instead of the current bundle. This is operator error text and test coverage only; it does not run refresh, scoring, export, alter reports, public data, pipeline inputs, or locked weights.

2026-08-21 - P340 compare-targeted published-bundle wording:
The targeted comparison operator surface should name the published shelter-map bundle rather than an active/static/current bundle. `run.py` and `scripts/compare_targeted_scores.py` now describe compare-targeted as comparing a targeted score report against the published shelter-map bundle. This is operator help text and test coverage only; it does not run comparison, scoring, export, alter reports, public data, pipeline inputs, or locked weights.

2026-08-21 - P341 P10 analysis legacy-bundle wording:
Reusable P10 analysis helpers should call the pre-provenance release the legacy published bundle, not the active bundle, because the later release standard distinguishes legacy provenance policy from artifact defects. The coordinate identity helper docstring and provenance coverage output now use legacy published bundle wording. This is analysis-script wording and test coverage only; it does not run analysis, alter reports, score values, exports, public data, pipeline inputs, or locked weights.

2026-08-21 - P342 readiness locked-term status wording:
Production readiness should describe missing `subscore_status` capabilities as missing locked-term status in operator warnings, because the browser and docs now present the five weighted terms as locked terms rather than independent component scores. The underlying manifest field remains `subscore_status`; only the warning text changed. This is readiness copy and test coverage only; it does not run readiness, alter gates, score values, exports, public data, pipeline inputs, or locked weights.

2026-08-21 - P343 Section 10 proposal locked-term wording:
The Section 10 proposal should use the same locked-term language as the app and readiness surfaces. It now says the prior five rows were locked-term rows rather than component-score rows, preserving the proposal's argument that the release should not present those terms as five independent measurements. This is proposal wording and test coverage only; it does not change app rendering, score values, exports, public data, pipeline inputs, or locked weights.

2026-08-21 - P344 freshness age threshold copy:
The browser freshness line should not freeze a decimal day age that drifts within the same dated manifest-only check. The latest zero-mutation freshness run still reports 12 current sources, 6 stale, 2 manual, and 1 unknown-age candidate source, with NParks Leaf Area Index as the oldest current source at 112.9 days of a 120-day threshold. The UI now says that source is just under its 120-day quarterly threshold instead of preserving the earlier 112.6-day number. This is web copy, evidence, and test coverage only; it does not probe upstream URLs, mutate inputs, alter source manifests, score, export, deploy, public data, or locked weights.

2026-08-21 - P345 recent-source gap percentage copy:
The browser and README recent-source disclosure should show the measured P19 miss rate, not only the raw 8-of-976 count. The copy now says `8 missing rows out of 976 (0.82%) HDB completion and MCST proxy rows from 2021-2026 with postals`, matching P19's `row_miss_rate: 0.008197` / batch-plan `missing_pct: 0.819672`. This is web and documentation copy with tests only; it does not call APIs, mutate QA caches, alter inputs, score, export, deploy, public data, or locked weights.

2026-08-21 - P346 locked-score availability exact share:
The browser's manifest-derived locked-score availability line should quantify the no-full-score share instead of only saying `roughly a quarter`. For the current manifest counts, 29,286 non-full records out of 124,443 is 23.5%, so the browser line now says `23.5%, roughly a quarter` and README mirrors `23.5% or roughly a quarter`. This is web/docs copy and tests only; it does not alter manifests, score values, scoring, exports, public data, pipeline inputs, or locked weights.

2026-08-21 - P348 greenery proxy source boundary:
The selected walk details should separate the sparse NParks route-geometry greenery proxy from NParks Leaf Area Index and measured thermal evidence. The browser now adds a detail-strip note that greenery proxy is sparse NParks route geometry for heat only, not measured temperature or Leaf Area Index. This is browser copy and test coverage only; it does not alter shade geometry, source manifests, freshness policy, scoring, exports, public data, deployment, or locked weights.

2026-08-21 - P349 shelter-first live announcement:
The score-card live region should follow the same hierarchy as the visual presentation: shelter evidence first, locked score second. Screen-reader status now announces covered-walkway ratio and exposed-gap total before the locked score, preserving the same visible layout and score values. This is browser accessibility copy and test coverage only; it does not alter rendering order, scoring, exports, public data, inputs, deployment, or locked weights.

2026-08-21 - P350 shelter-first share metadata:
Link previews should carry the same shelter-first product frame as the first view instead of relying on generic metadata fallbacks. The Next metadata now sets Open Graph and Twitter summary fields with the covered-walkway exposure-gap, night-lighting, and secondary locked-score description. This is browser metadata and test coverage only; it does not alter app rendering, scoring, exports, public data, inputs, deployment, or locked weights.

2026-08-21 - P351 transit picker straight-line caveat:
The nearby-transit comparison note should not imply the auto-picked stop is objectively best before shelter-map evidence is loaded for another selected stop. It now says a non-auto-picked stop is farther than the auto-picked stop on straight-line distance only, and that shelter evidence updates after selection. This is browser copy and test coverage only; it does not alter candidate selection, routing, scoring, exports, public data, inputs, deployment, or locked weights.

2026-08-21 - P352 shelter-map smoke locked-score check:
Browser-smoke scored-state output should expose a shelter-map-named locked-score check instead of forcing operators to read the legacy score-denominator key as canonical. The JSON now includes `shelter_map_has_locked_score` while retaining `score_has_max_denominator` as a compatibility alias for older QA artifacts and scripts. This is operator QA output naming and test coverage only; it does not alter browser rendering, score values, scoring, exports, public data, inputs, deployment, or locked weights.

2026-08-21 - P353 planning-area rank loading copy:
The visible planning-area rank loading row should name the selected evidence view, matching the live-region announcement. It now renders `Loading planning-area {rankMetricLabel} ranks.` instead of the generic `Loading planning-area ranks...`, so users see whether the panel is loading locked-score ranks or a specific evidence view. This is browser copy and test coverage only; it does not alter rank data, scoring, exports, public data, inputs, deployment, or locked weights.

2026-08-21 - P354 Leaf Area Index source note:
`pipeline/config/sources.yaml` should use the same Leaf Area Index policy as README, readiness, and batch-plan: LAI is a tracked freshness reference table only, not route-level geometry, shade-proxy geometry, score provenance, or rain shelter geometry. This aligns source metadata with the settled P23/P181 policy. It does not fetch sources, mutate inputs, alter shade proxy geometry, scoring, exports, public data, deployment, or locked weights.

2026-08-21 - P355 P19 cache status age:
The read-only P19 cache-status output should report the age of its cached Overpass query and summary measurement, not only their timestamps. `uv run python run.py p19-gap-status` now adds `age_days` for those cached files while preserving `will_call_apis: false` and `will_write_files: false`. This is operator measurement-status reporting and test coverage only; it does not call data.gov.sg, OneMap, or Overpass, mutate `qa/p19`, load or mutate inputs, score, export, deploy, public data, or touch locked weights.

2026-08-21 - P356 P19 cache-age help:
Operator help and README onboarding should advertise that `p19-gap-status` reports cache ages, not only cached measurement status. The no-API/no-write boundary remains explicit in both surfaces. This is documentation and task-runner help text only; it does not run the P19 measurement, call data.gov.sg, OneMap, or Overpass, mutate `qa/p19`, load or mutate inputs, score, export, deploy, public data, or touch locked weights.

2026-08-21 - P357 P19 cache-age structured policy:
Structured source-policy reports should expose that `p19-gap-status` reports cache ages, not only that it is safe. The shared `recent_public_source_gap_sample` block now includes `cache_status_reports_age_days: true` alongside the existing no-API/no-write flags, so batch-plan and production readiness consumers can discover the age signal. This is reporting metadata and test coverage only; it does not run the P19 measurement, call data.gov.sg, OneMap, or Overpass, mutate `qa/p19`, load or mutate inputs, score, export, deploy, public data, or touch locked weights.

2026-08-21 - P358 P19 missing-postal status:
The read-only P19 cache-status command should expose which cached recent-source postals are missing from frozen v1, not only the aggregate 8-of-976 count. Its summary file status now includes `missing_postals_by_source` for HDB 2021-2026 geocoded rows and MCST 2021-2026 proxy rows, read from the existing cached summary. This is measurement-status reporting and test coverage only; it does not call data.gov.sg, OneMap, or Overpass, mutate `qa/p19`, load or mutate inputs, score, export, deploy, public data, or touch locked weights.

2026-08-21 - P359 P19 missing-postal structured policy:
Structured source-policy reports should carry the exact cached P19 missing-postal lists, not only the aggregate 8-of-976 miss count. The shared `recent_public_source_gap_sample` block now includes `missing_postals_by_source` for the HDB and MCST source groups surfaced by P358 status output. This is reporting metadata and test coverage only; it does not run the P19 measurement, call data.gov.sg, OneMap, or Overpass, mutate `qa/p19`, load or mutate inputs, score, export, deploy, public data, or touch locked weights.

2026-08-21 - P360 known P19 miss browser copy:
When a selected postal is one of the eight cached P19 recent-source misses, the browser should say that directly instead of showing only the aggregate 8-of-976 caveat. Generic no-result and other outside-bundle states keep the aggregate recent-source copy. This is web copy and test coverage only; it reads no protected data, runs no measurement, score, export, deploy, ingest, or network task, and does not touch locked weights.

2026-08-21 - P361 known P19 miss source-group coverage:
Known-miss browser copy must be tested for both cached P19 source groups, not only the HDB completion/geocoded branch. The focused render test now covers the MCST 2021-2026 proxy-row label as well. This is test coverage and evidence only; it does not change runtime behavior, read protected payloads, run measurements, score, export, deploy, ingest, network, or touch locked weights.

2026-08-21 - P362 known P19 miss public wording:
Browser copy for a known P19 missing postal should describe the public product limitation, not the cache implementation. The known-miss branch now says the postal is one of the 8 recent public-source postals missing from frozen v1, while keeping the HDB/MCST source-group label. This is web copy and test coverage only; it does not read protected payloads, run measurements, score, export, deploy, ingest, network, or touch locked weights.

2026-08-21 - P363 P19 known-miss drift guard:
The TypeScript browser list of known P19 missing postals must stay byte-for-byte aligned with the structured Python source-policy block. A focused batch-plan test now parses `web/app/page.tsx` and compares its known-miss postal/source mapping to `RECENT_PUBLIC_SOURCE_GAP_SAMPLE["missing_postals_by_source"]`, while also rejecting internal cache wording in browser source. This is test coverage and evidence only; it does not change runtime behavior, read protected payloads, run measurements, score, export, deploy, ingest, network, or touch locked weights.

2026-08-21 - P364 locked-score visual hierarchy guard:
The browser test for the locked score staying visually secondary should compare the actual CSS font sizes for the shelter exposure hero and locked-score badge, not only assert loose `font-size` substrings exist somewhere in the stylesheet. This is test coverage and evidence only; it does not change runtime behavior, score, export, deploy, ingest, network, public data, protected QA, or locked weights.

2026-08-21 - P365 unavailable locked-score copy:
When a record has no full locked score, the breakdown row should not repeat `No full locked score` as both value and metadata. The value remains the user-facing missing-score state, while the row metadata now says `Release sorting index unavailable`, and the live-region sentence says `Locked score unavailable in this bundle.` This is browser copy and accessibility test coverage only; it does not score, export, deploy, ingest, network, mutate public data or protected QA, or touch locked weights.

2026-08-21 - P366 locked-score manifest count guard:
The generated-data web test should prove the first-view locked-score availability disclosure from the actual configured bundle manifest, not only from a synthetic helper fixture. The test now pins the published manifest state counts, verifies they sum to the 124,443 record count, and checks the formatted availability line from that manifest. This is test coverage and evidence only; it does not mutate public data, score, export, deploy, ingest, network, or touch locked weights.

2026-08-21 - P367 title-card date-format guard:
The title-card shelter-map evidence date and bundle-generated date should be tested as formatted user-visible values, not only as source-code expressions. The formatter test pins the current manifest timestamps to the Singapore-rendered dates `2 Aug 2026` and `5 Aug 2026`, and preserves the `Unavailable` fallback when manifest dates are absent. This is web test coverage only; it does not mutate public data, score, export, deploy, ingest, network, or touch locked weights.

2026-08-21 - P368 walk QA issue label:
The copied walk QA JSON should use a walk-framed primary issue label. The browser payload now emits `issue: "user_reported_better_walk"` while preserving `route_mode` as a compatibility alias for the existing payload shape. Historical QA GeoJSON evidence still contains the old `user_reported_better_walk_route` label and is intentionally left untouched. This is browser payload copy and test coverage only; it does not mutate QA evidence, score, export, deploy, ingest, network, or touch locked weights.

2026-08-21 - P369 greenery proxy walk-adjacent copy:
The selected-walk details should not describe the heat greenery proxy as generic route geometry. The note now says `walk-adjacent greenery geometry`, keeping the feature framed as walk evidence while preserving the settled boundary that it is heat-only, sparse NParks geometry, not measured temperature and not Leaf Area Index. This is browser copy and test coverage only; it does not mutate shade geometry, source manifests, scoring, exports, public data, deployment, or locked weights.

2026-08-21 - P370 title-card night-lighting subtitle:
The first-view subtitle should name night lighting as the second map-evidence layer, not only the covered-walkway ratio and exposed gaps. The title card now says `See covered-walkway ratio, exposed gaps, and night lighting near transit`, matching the settled shelter-first product framing while keeping the locked score secondary. This is browser copy and test coverage only; it does not mutate lamp artifacts, public data, scoring, exports, deployment, or locked weights.

2026-08-21 - P373 P125 cached OSM status command:
Operators should be able to reprint the cached P125 OSM `addr:postcode` coverage measurement without rerunning Overpass or relying on an untracked absolute-path QA scratch script. `uv run python run.py p125-osm-status` now reads `qa/p125/overpass_sg_addr_postcode.json`, `qa/p125/overpass_sg_addr_postcode.query`, and the frozen v1 postal-universe parquet, reports coverage and safety flags, and declares `will_call_apis: false` / `will_write_files: false`. This is read-only reporting and test coverage only; it does not call Overpass, mutate cached P125/P19 evidence, alter inputs, scoring, exports, public data, deployment, or locked weights.

2026-08-21 - P374 P125 status in structured source policy:
The structured batch-plan and production-readiness source-policy blocks should expose the same safe P125 status command as README and run.py, not only the static P125 coverage numbers. `osm_addr_postcode_registry` now includes `cache_status_command: uv run python run.py p125-osm-status`, no-API/no-write flags, cached query/output paths, and the 23 invalid distinct OSM postcode tag count. This is reporting metadata and test coverage only; it does not call Overpass, mutate cached P125/P19 evidence, alter inputs, scoring, exports, public data, deployment, or locked weights.

2026-08-21 - P375 P125 cache-age reporting:
The P125 OSM status command should report the age of its cached Overpass query/output and frozen v1 universe file, matching the operational cache-age behavior already exposed for P19. `uv run python run.py p125-osm-status` now includes `mtime_utc` and `age_days` for existing files, and the structured P125 source-policy block declares `cache_status_reports_age_days: true`. This is read-only reporting and test coverage only; it does not call Overpass, mutate cached P125/P19 evidence, alter inputs, scoring, exports, public data, deployment, or locked weights.

2026-08-21 - P376 P19 missing-row status:
The P19 recent public-source gap measurement should expose the actual cached missing rows, not only the aggregate 8-of-976 count and missing postcodes. `uv run python run.py p19-gap-status` now derives a read-only `missing_row_detail` block from `qa/p19/universe_gap_measurement_detail.json`, naming the six HDB 2026 block rows and two MCST proxy rows absent from frozen v1, plus the source and year distribution. The structured P19 source-policy block declares `cache_status_reports_missing_rows: true`. This is reporting and test coverage only; it does not call data.gov.sg, OneMap, or Overpass, does not mutate P19 caches/evidence, and does not alter inputs, scoring, exports, public data, deployment, or locked weights.

2026-08-21 - P377 P19 missing-development clusters:
The P19 gap status should make the small recent-source miss signal judgeable at development level, because users and future v2 planning care whether missing rows are isolated or clustered. `uv run python run.py p19-gap-status` now derives `missing_development_clusters` from the cached P19 detail rows, showing that the eight missing rows collapse to four developments: SUN PLAZA SPRING (3 HDB rows), YISHUN BEACON (3 HDB rows), CANAAN (1 MCST proxy row), and MYRA (1 MCST proxy row). The structured P19 source-policy block declares `cache_status_reports_missing_development_clusters: true`. This is cache-derived reporting and test coverage only; it does not call APIs, mutate cached P19 evidence, build v2, score, export, deploy, or alter locked weights.

2026-08-21 - P378 P19 HDB cluster coordinates:
The P19 missing-development summary should locate the HDB clusters when cached OneMap geocode results already provide coordinates. `uv run python run.py p19-gap-status` now enriches HDB missing-development clusters with `coordinate_source`, `coordinate_count`, centroid, and bbox from `qa/p19/hdb_2021_2026_onemap_geocode_cache.json`. SUN PLAZA SPRING resolves to centroid 1.3584495, 103.9490744 and YISHUN BEACON resolves to centroid 1.4237757, 103.8363103; MCST proxy clusters remain unlocated because P19 did not cache geocodes for those rows. The structured P19 source-policy block declares `cache_status_reports_hdb_cluster_coordinates: true`. This is read-only cache-derived reporting and test coverage only; it does not call OneMap, mutate P19 caches/evidence, build v2, score, export, deploy, or alter locked weights.

2026-08-21 - P379 MCST missing-row location probe:
The two P19 MCST proxy rows absent from frozen v1 were checked with a bounded OneMap Search probe written to a new numbered `qa/p379/` cache/report, leaving the original P19 evidence untouched. Neither proxy postal was located by OneMap Search using the recorded location string or postal-only fallback. CANAAN's recorded `11 MATTAR ROAD 378720` query returned `11 MATTAR ROAD SINGAPORE 387720`, indicating a proxy postal mismatch or stale MCST row rather than a locatable missing v1 postal at 378720. MYRA's `9 MEYAPPA CHETTIAR ROAD 935456` and `935456` searches returned no candidates. This makes the P19 actionable gap narrower: the two HDB clusters are coordinate-backed; the two MCST proxy rows remain unlocated proxy evidence requiring separate source validation before any v2 promotion. This does not build v2, mutate P19 evidence, score, export, deploy, or alter locked weights.

2026-08-21 - P380 MCST proxy probe in source policy:
Structured source-policy reports should distinguish the coordinate-backed HDB P19 gap from the unvalidated MCST proxy rows. The shared P19 policy block now names the P379 MCST location probe, its cache/report paths, the 0 located / 2 unlocated result, CANAAN's conflicting candidate postal 387720 versus recorded 378720, and the no-score/no-export/no-P19-mutation boundary. This is reporting metadata and test coverage only; it does not call OneMap, mutate P19/P379 caches, build v2, score, export, deploy, or alter locked weights.

2026-08-21 - P381 MCST proxy browser caveat:
Browser outside-bundle copy should not present P19 MCST proxy rows as confirmed missing frozen-v1 postals after P379 showed they are unvalidated proxy evidence. HDB known-miss postals keep the confirmed recent-source missing-postal wording, while MCST proxy postals now say the row is unvalidated source-quality evidence rather than a confirmed missing address, naming MYRA's no-match result and CANAAN's postal conflict where applicable. This is browser copy and test coverage only; it does not mutate inputs, QA evidence, public data, scoring, exports, deployment, or locked weights.

2026-08-21 - P382 P19 aggregate caveat:
The aggregate recent-source gap copy should preserve the 8-of-976 measurement while exposing the evidence split discovered after P377-P379. Browser, README, CLAUDE, and production-readiness text now say the sample found 6 coordinate-backed HDB missing rows plus 2 unvalidated MCST proxy rows out of 976 (0.82%) public-source rows with postals. This is copy, documentation, readiness reporting, and test coverage only; it does not mutate inputs, QA evidence, public data, scoring, exports, deployment, or locked weights.

2026-08-21 - P383 P19 status MCST probe:
`p19-gap-status` should report the same MCST proxy validation boundary that structured source policy advertises. The cache-status command now reads the existing P379 report/cache and emits a `mcst_proxy_location_probe` block with report/cache presence, 0 located / 2 unlocated rows, unlocated developments, conflicting candidate postals, and the no-score/no-export/no-P19-mutation flags. This is read-only status reporting and test coverage only; it does not call OneMap, mutate P19/P379 caches, build v2, score, export, deploy, or alter locked weights.

2026-08-21 - P384 P19 evidence split in source policy:
Structured source-policy consumers should not have to infer the P19 evidence split from prose or nested status reports. The shared recent-public-source gap block now includes `evidence_split`: 6 coordinate-backed HDB missing rows, 2 unvalidated MCST proxy rows, 6 confirmed missing-address rows, and 2 source-quality-warning rows. This is reporting metadata and test coverage only; it does not mutate inputs, QA evidence, public data, scoring, exports, deployment, or locked weights.

2026-08-21 - P385 P19 status evidence split:
`p19-gap-status` should expose the same evidence split as batch-plan and readiness, not require operators to infer it from development clusters and the MCST probe. The cache-status report now includes top-level `evidence_split` derived from existing cached P19/P379 status blocks: 6 coordinate-backed/confirmed HDB missing rows and 2 unvalidated/source-quality MCST proxy rows. This is read-only reporting and test coverage only; it does not call APIs, mutate P19/P379 caches, build v2, score, export, deploy, or alter locked weights.

2026-08-21 - P386 readiness P19 evidence split:
Production readiness should expose the P19 evidence split as a direct feature field, not only buried inside the full source-policy block. `features.recent_public_source_gap_evidence_split` now aliases the structured source-policy split so operators can read the confirmed-address versus source-quality-warning counts without traversing nested policy metadata. This is readiness reporting and test coverage only; it does not mutate inputs, QA evidence, public data, scoring, exports, deployment, or locked weights.

2026-08-21 - P387 P19 status help evidence split:
Operator help should advertise that `p19-gap-status` reports the P19 evidence split, not only missing rows, MCST probe and cache ages. `run.py --help` and README now name the evidence split in the read-only P19 status command description. This is documentation/help text and test coverage only; it does not call APIs, mutate inputs or QA evidence, score, export, deploy, or alter locked weights.

2026-08-21 - P388 lamp overlay runner boundary:
`lamp-overlay` already existed as a `run.py` dispatch path for `pipeline.lamp_overlay`, but the visible runner help did not name it in the gated pipeline task list. The help text and README now expose it as a gated, owner-approved replacement-artifact command that must write a new numeric directory such as `web/public/data/lamp_posts_v2` and must not mutate `lamp_posts_v1`. This is operator documentation and test coverage only; it does not run the builder, write public data, score, export, deploy, or touch locked weights.

2026-08-21 - P389 structured lamp overlay replacement policy:
Batch-plan and production-readiness source policy should expose the same lamp-overlay replacement boundary as the runner and README. The structured `night_lighting_layer` policy now names the owner-approved replacement command example, marks replacement as owner-approval-required, and declares existing artifact mutation forbidden. This is reporting/test coverage only; it does not run the builder, write public data, score, export, deploy, or touch locked weights.

2026-08-21 - P390 night-lighting map legend:
The night-lighting overlay is the settled second map layer, so when it is enabled the visible map legend should name the lamp-post points instead of leaving them only in the toggle/status copy. The inline legend now adds `LTA lamp points` only while the lamp overlay is enabled, using the same yellow lamp marker color as the layer control. This is browser copy/styling and test coverage only; it does not rebuild the lamp artifact, write public data, score, export, deploy, or touch locked weights.

2026-08-21 - P391 distinct bus-stop map color:
The transit POI layer should let users visually distinguish MRT/LRT access points from bus stops while comparing walks to transit. Bus-stop dots and labels now use a distinct purple, and the inline legend bus dot matches that color; MRT/LRT dots remain hot pink. This is browser map styling and test coverage only; it does not mutate transit data, score, export, deploy, public data, or locked weights.

2026-08-21 - P392 exposed-gap legend wording:
The map legend should name the red dashed layer as `Exposed gaps`, not merely `Exposed`, because the exposure-gaps array with per-gap length and coordinates is the product's headline artifact. This is browser copy and test coverage only; it does not mutate route geometry, scoring, exports, public data, deployment, or locked weights.

2026-08-21 - P393 HDB shelter legend wording:
The map legend should name HDB inferred shelter as `HDB void-deck shelter` rather than `HDB inferred`, because users need to understand the physical shelter evidence instead of an implementation category. The source strip still keeps the more technical `HDB void-deck inference` label for evidence provenance. This is browser copy and test coverage only; it does not mutate route geometry, scoring, exports, public data, deployment, or locked weights.

2026-08-21 - P394 bridge shelter label:
Bridge and underpass route segments should be labelled as `Bridge/underpass shelter` in the visible map legend and source strip, because the product surface is explaining shelter evidence rather than infrastructure categories alone. This is browser copy and test coverage only; it does not mutate route geometry, scoring, exports, public data, deployment, or locked weights.

2026-08-21 - P395 access-walk source labels:
Route source-strip connector layers should render as `Postal access walk`, `Transit access walk`, and `Bus-stop access walk` instead of connector jargon. These labels describe the walk segment a resident sees while keeping the underlying source-layer identifiers unchanged for compatibility. This is browser copy and test coverage only; it does not mutate route geometry, scoring, exports, public data, deployment, or locked weights.

2026-08-21 - P396 access-link walk detail:
The selected-walk details strip should label the endpoint snap distance as `Access link` rather than `Snap connector`, because the latter is graph implementation jargon. The note now says it is the short walk from the postal or transit point onto the shelter-map walk. This is browser copy and test coverage only; it does not mutate route geometry, scoring, exports, public data, deployment, or locked weights.

2026-08-21 - P397 shortest-walk labels:
The walk display control and map legend should say `Shortest walk` instead of bare `Shortest`, because the user is comparing walks to transit rather than abstract route modes. The same-route legend state now says `Shortest walk (same)`. This is browser copy and test coverage only; it does not mutate route geometry, scoring, exports, public data, deployment, or locked weights.

2026-08-21 - P398 walk-display button labels:
The walk display segmented control should use parallel walk labels: `Sheltered walk`, `Both walks`, and `Shortest walk`. This keeps the control aligned with the shelter-first framing and avoids bare route-mode shorthand. This is browser copy and test coverage only; it does not mutate route geometry, scoring, exports, public data, deployment, or locked weights.

2026-08-21 - P399 direct-bus line label:
Direct bus fallback labels should say `Direct bus line estimate` rather than `Direct bus estimate`, because these records use a direct line to a bus stop while shelter-map walk verification is still pending. The existing caveat that the locked bus term remains 0 stays unchanged. This is browser copy and smoke/test coverage only; it does not mutate transit data, route geometry, scoring, exports, public data, deployment, or locked weights.

2026-08-21 - P400 OneMap preview walk label:
Clicked-stop live preview metrics should say `OneMap preview walk` rather than generic `Preview walk`, because that selected-stop path is fetched from OneMap and is not part of the published shelter-map bundle. This is browser copy and test coverage only; it does not mutate live-preview routing, score values, exports, public data, deployment, or locked weights.

2026-08-21 - P401 selected transit stop badge:
The selected-stop badge should say `Viewing selected transit stop` rather than `Viewing selected stop`, because the selection changes the transit target used for the shelter-map walk comparison. This is browser copy and test coverage only; it does not mutate transit candidates, route geometry, scoring, exports, public data, deployment, or locked weights.

2026-08-21 - P402 transit-target availability labels:
Transit target availability labels should say `current walk`, `published walk`, and `no published walk` instead of `selected walk`, `shelter-map walk`, and `no shelter-map walk`. This keeps the picker aligned with the published-bundle boundary while still showing which transit target has a usable walk. This is browser copy and test coverage only; it does not mutate transit target selection, route geometry, scoring, exports, public data, deployment, or locked weights.

2026-08-21 - P403 selected transit stop preview copy:
OneMap preview status and preview-only caveat copy should say `selected transit stop` and `clicked transit stop` rather than generic stop wording. This keeps selected-stop preview copy aligned with the transit-target badge and makes clear that the clicked item changes the transit target, not the origin postal. This is browser copy and test coverage only; it does not mutate live-preview routing, transit candidates, route geometry, scoring, exports, public data, deployment, or locked weights.

2026-08-21 - P404 walk display live-region labels:
The score-card live-region walk-display text should announce `sheltered walk` and `shortest walk` instead of bare `sheltered` and `shortest`, matching the visible walk display controls. Same-route shortest mode now announces `shortest walk same as sheltered walk`. This is accessibility copy and test coverage only; it does not mutate route geometry, scoring, exports, public data, deployment, or locked weights.

2026-08-21 - P405 exposure-gap live-region summary:
The score-card live region should announce the longest exposed gap as well as total exposed distance and gap count, because the longest gap is visible in the shelter evidence hero and is the most actionable part of the exposure-gaps array for non-visual users. This is accessibility copy and test coverage only; it does not mutate route geometry, scoring, exports, public data, deployment, or locked weights.

2026-08-21 - P406 traced walk segment counter:
The traced-correction feedback editor should count `walk segments` rather than generic `segments`, because the control is for user-suggested walking evidence corrections and now consistently uses walk-framed labels. This is browser copy and test coverage only; it does not mutate feedback JSON compatibility fields, route geometry, scoring, exports, public data, deployment, or locked weights.

2026-08-21 - P407 traced walk segment selector labels:
The traced-correction feedback editor should label each segment selector as `Walk segment N` rather than generic `Segment N`, matching the walk-framed counter and correction actions. This is browser copy and test coverage only; it does not mutate feedback JSON compatibility fields, route geometry, scoring, exports, public data, deployment, or locked weights.

2026-08-21 - P408 traced walk count grammar:
The traced-correction feedback editor should pluralize point and walk-segment counts correctly, because `2 points / 1 walk segments` is visibly unpolished in the user feedback flow. The counter now renders `1 point / 0 walk segments`, `2 points / 1 walk segment`, and plural segments beyond that. This is browser copy and test coverage only; it does not mutate feedback JSON compatibility fields, route geometry, scoring, exports, public data, deployment, or locked weights.

2026-08-21 - P409 custom transit stop live-region wording:
The score-card live region should say `Custom transit stop selected` rather than generic `Custom stop selected`, matching the visible selected-transit-stop badge and clarifying that the user changed the transit target for the walk comparison. This is accessibility copy and test coverage only; it does not mutate live-preview routing, transit candidates, route geometry, scoring, exports, public data, deployment, or locked weights.

2026-08-21 - P410 transit target picker heading:
The nearby-transit picker should introduce its selectable chips as `Nearby transit targets`, not just `Nearby transit` or `Nearby transit stops`, because choosing a chip changes the transit target for the shelter-map walk comparison. This is browser copy and test coverage only; it does not mutate transit candidates, live-preview routing, route geometry, scoring, exports, public data, deployment, or locked weights.

2026-08-21 - P411 planning-area empty evidence copy:
The planning-area comparison empty state should match the selected comparison view. `No comparable full locked scores in this planning area` is accurate for the locked-score view but misleading after the user switches to rain-shelter, access, bus, heat, or crossing evidence. Non-overall evidence views now say `No comparable planning-area records for ...`, preserving the locked-score wording only for the locked-score sort. This is browser copy and test coverage only; it does not alter ranking data, ranking order, score values, exports, public data, deployment, or locked weights.

2026-08-21 - P412 published bundle caveats:
User-facing caveats about absent walks, disconnected transit, and missing full locked scores should name the `published shelter-map bundle`, not generic `this shelter-map bundle` or the unqualified bundle. The app is explaining what the shipped static artifact lacks, not a mutable local pipeline state. This is browser copy and test coverage only; it does not alter search behavior, route geometry, score values, exports, public data, deployment, or locked weights.

2026-08-21 - P413 published bundle missing-score wording:
Missing locked-score status should say `published shelter-map bundle`, including the live-region phrase and not-yet-scored visible reasons. Bare `in this bundle` copy is less precise than the settled published-artifact framing. This is browser copy, smoke-script alignment, and test coverage only; it does not alter score states, score values, search behavior, route geometry, exports, public data, deployment, or locked weights.

2026-08-21 - P414 transit candidate source contract:
The client-side nearest-transit helper should describe candidate-list limits as a property of the `published shelter-map bundle`, not the `current` bundle. These comments guide future browser work around straight-line candidate chips versus routed per-candidate evidence, so they should use the same artifact boundary as user-facing caveats. This is source-contract wording and test coverage only; it does not alter candidate derivation, transit selection, route geometry, scoring, exports, public data, deployment, or locked weights.

2026-08-21 - P415 outside-bundle heading:
The outside-bundle empty-state heading should say `Outside published shelter-map bundle`, matching the body copy and the settled published-artifact boundary. The previous `Outside shelter-map bundle` heading was accurate but less precise after P412/P413 moved the surrounding caveats to published-bundle wording. This is browser copy and test coverage only; it does not alter search behavior, route geometry, score values, exports, public data, deployment, or locked weights.
2026-08-21 - P416 footer headline evidence copy:

The page footer now says "Source-derived covered-walkway ratio, exposed gaps, and night-lighting map evidence." The prior "covered-walkway, exposure-gap" wording used an implementation-style singular adjective and did not match the settled product framing that the ratio and per-gap exposure evidence are the headline.

2026-08-21 - P417 shared metadata evidence framing:

The site metadata description now says "covered-walkway ratio, exposed gaps, night-lighting evidence" instead of "covered-walkway exposure gaps." Metadata is the share-card/search-snippet surface, so it should name the same distinct evidence artifacts as the first-view title and footer rather than compressing the ratio and gap evidence into one phrase.

2026-08-21 - P418 map accessible label headline evidence:

The empty-map aria label now names covered-walkway ratio and exposed gaps before transit stops and night-lighting evidence. Non-visual users should hear the same shelter-first evidence framing as sighted users before search, not only a transit-POI inventory.

2026-08-21 - P419 night lighting public copy:

Shared metadata, the first-view footer, and the empty-map aria label now use `night lighting evidence` instead of `night-lighting evidence`. The rest of the visible product surface already used plain `night lighting`, and the non-hyphenated noun phrase is clearer for users while preserving internal lamp-layer identifiers.

2026-08-21 - P420 docs night lighting public copy:

README and CLAUDE now use plain `night lighting` in the product introduction, local artifact description, and replacement-overlay boundary. This keeps documentation aligned with the browser copy from P419 while preserving the `lamp-overlay` task name, `lamp_posts_v1/` artifact path, and internal layer identifiers.

2026-08-21 - P421 structured night lighting policy copy:

The structured batch-plan/readiness source-policy role for `night_lighting_layer` now says `separate night lighting map layer`, matching browser and documentation copy. Machine-facing keys, `lamp-overlay`, `lamp_posts_v1/`, source identity, release gates, and scoring policy remain unchanged.

2026-08-21 - P422 night lighting layer note:

The visible note under the `Night lighting` map-layer control now starts with `Night lighting layer` instead of `LTA lamp-post layer`, while still naming the 126,144 LTA lamp-post points and source date. The control should present the user-facing layer first and the raw source second.

2026-08-21 - P423 HDB missing-row copy:

Known HDB outside-bundle postals now say they are one of the 6 coordinate-backed HDB missing rows from frozen v1, instead of one of 8 recent public-source postals. The 2 MCST proxy rows remain explicitly unvalidated source-quality evidence, so the browser copy preserves the P19/P379 evidence split at the individual-postal level.

2026-08-21 - P450 Section 10 reference status:

The tracked Section 10 presentation document now describes the P18 shelter-first browser layout as an implemented reference rather than a proposal-only artifact. The product direction is settled: lead with shelter-map walk exposure, keep the locked score visible but secondary, and treat the prior five locked-term rows as pre-P18 context. This is documentation/test alignment only; it does not change app rendering, scoring, exports, public data, deployment, or locked weights.

2026-08-21 - P455 DataMall discovery drift first-view copy:

The first-view Covered Linkway freshness caveat now carries the safe 21 Aug 2026 metadata-only DataMall discovery result: current shelter-layer discovery URLs differ from frozen v1, while no payload bytes were downloaded or compared. This distinction matters because the manifest-only freshness line truthfully says no upstream URLs were probed, but the separate discovery-only check is still a refresh signal. Frozen v1 remains untouched; any approved refresh must be a new numbered input version.

2026-08-21 - P456 named DataMall discovery drift copy:

The first-view DataMall discovery caveat should name the two drifted shelter layers rather than saying only `shelter-layer discovery URLs`. The measured discovery-only report named Covered Linkway and pedestrian bridge/underpass as changed, with traffic signals still matching, so the browser now says current Covered Linkway and bridge/underpass discovery URLs differ from frozen v1. This remains a copy/test clarification only; it does not fetch payloads, mutate inputs, score, export, deploy, or alter locked weights.

2026-08-21 - P457 dated P19 public-source check copy:

The cached P19 recent public-source miss measurement was generated on 16 Aug 2026, so browser caveats should not describe it only as `recent`. First-view, search no-result, outside-bundle, and known HDB missing-row copy now name the `16 Aug 2026 public-source check` while preserving the measured 6 coordinate-backed HDB rows, 2 unvalidated MCST proxy rows, 976-row denominator, and 0.82% rate. This is copy/test clarity only; it does not call APIs, mutate P19 evidence, alter inputs, score, export, deploy, or touch locked weights.

2026-08-21 - P459 dated P19 structured source policy:

Dry-run batch planning and production readiness should carry the cached P19 measurement date as structured data, not only in prose. The `recent_public_source_gap_sample` policy now names `P19 16 Aug 2026 public-source gap sample` and records `generated_at_utc: 2026-08-16T02:08:55.624822+00:00`. This is reporting/test alignment only; it does not call APIs, mutate P19 evidence, alter inputs, score, export, deploy, or touch locked weights.

2026-08-21 - P460 dated DataMall discovery source policy:

Dry-run batch planning and production readiness should carry the local check date for the DataMall geospatial discovery drift, matching the browser's first-view caveat. The `datamall_geospatial_discovery` policy now records `checked_at_local_date: 2026-08-21` while preserving the no-payload/no-manifest-write command, the changed Covered Linkway and bridge/underpass sources, and the new-numbered-input-version rule. This is reporting/test alignment only; it does not probe DataMall, fetch payloads, mutate manifests or inputs, score, export, deploy, public data, or touch locked weights.

2026-08-21 - P461 selected-stop preview source contract:

Transit-stop picker source comments should match the current selected-stop behavior. The published bundle still lacks a ranked per-stop candidate list, so chip comparisons remain straight-line only; however, selecting a candidate may update the displayed walk using precomputed candidate geometry or a live OneMap preview. The obsolete statement that the map route line stays on the auto-picked best transit stop is removed and guarded by tests. This is source-contract/test alignment only; it does not change runtime behavior, call OneMap, mutate public data, score, export, deploy, or touch locked weights.

2026-08-21 - P462 walk heat evidence copy:

The first-view Leaf Area Index caveat should use the settled walk-evidence frame instead of saying `route heat evidence`. The browser now says walk heat evidence uses shelter plus sparse walk-adjacent greenery geometry, while preserving that LAI is freshness-only and not measured temperature. This is browser copy/test coverage only; it does not alter heat scoring, inputs, exports, public data, deployment, or locked weights.

2026-08-21 - P463 clicked-stop preview scope guard:

Agent-facing scope guards should not forbid the clicked-stop OneMap preview surface that already exists. `CLAUDE.md` now says there is no turn-by-turn navigation, and that clicked-stop OneMap walk previews are evidence only and must not become live navigation or mutate locked scores. This preserves the static shelter-map product boundary while removing the contradictory `no live routing UI` phrase. This is documentation/test coverage only; it does not change browser behavior, call OneMap, score, export, deploy, public data, or touch locked weights.

2026-08-21 - P464 dated README DataMall discovery guidance:

README operator guidance should carry the same dated DataMall geospatial discovery result now shown in the browser and readiness policy. It now says the 21 Aug 2026 metadata-only check found Covered Linkway and bridge/underpass discovery URLs differ from frozen v1, while traffic signals still matched, and preserves the no-payload/no-manifest-write command plus the new-numbered-input-version rule. This is documentation/test alignment only; it does not call DataMall, download payloads, mutate manifests or inputs, score, export, deploy, public data, or touch locked weights.

2026-08-21 - P465 browser DataMall matched-source boundary:

The first-view Covered Linkway freshness caveat should not make DataMall geospatial discovery drift look broader than measured. Browser copy now says the 21 Aug 2026 metadata-only check found Covered Linkway and bridge/underpass discovery URLs differ from frozen v1, while traffic signals still matched. This keeps the user-facing caveat aligned with README and readiness structured policy. It is copy/test alignment only; it does not call DataMall, download payloads, mutate manifests or inputs, score, export, deploy, public data, or touch locked weights.

2026-08-21 - P466 README legacy Leaf Area Index hash boundary:

README operator guidance should distinguish the legacy published bundle from the future score-provenance policy. The current published manifest carries `leaf_area_index` as a source hash, but P23/P181 settled that LAI is a non-score reference table and future score provenance excludes it. README now says the published legacy bundle may carry LAI as a non-score reference source hash, while LAI remains outside route geometry, shade-proxy geometry, and score evidence. This is documentation/test alignment only; it does not mutate public data, source manifests, score provenance, scoring, exports, deployment, or locked weights.

2026-08-21 - P467 OSM postcode total in product copy:

The P125 Overpass measurement should be described as a distinct-postcode measurement, not only as a frozen-v1 overlap count. README and browser first-view copy now state that P125 found 25,879 valid distinct OSM `addr:postcode` values, of which 25,873 overlap the 124,443 frozen v1 postals and 6 are valid OSM-only postcodes. This keeps the OSM source policy empirical while preserving the conclusion that OSM remains geometry evidence rather than the address registry. This is copy/test alignment only; it does not call Overpass, mutate cached P125 evidence, alter inputs, score, export, deploy, public data, or touch locked weights.

2026-08-21 - P468 readiness OSM postcode total:

Production-readiness human policy text should match the structured P125 OSM source-policy block. It now says P125 found 25,879 valid distinct live OSM `addr:postcode` values and 25,873 overlapping frozen postals, rather than only saying OSM covers 25,873 frozen postals. This is readiness copy/test alignment only; it does not call Overpass, mutate cached P125 evidence, alter inputs, score, export, deploy, public data, or touch locked weights.

2026-08-21 - P469 agent OSM postcode total:

Agent-facing startup guidance should carry the same P125 OSM measurement as README, browser copy, and readiness. `CLAUDE.md` now says P125 found 25,879 valid distinct live OSM `addr:postcode` values, 25,873 overlapping frozen v1, and 6 valid OSM-only postcodes, while preserving that OSM is geometry evidence rather than the primary address registry. This is documentation/test alignment only; it does not call Overpass, mutate cached P125 evidence, alter inputs, score, export, deploy, public data, or touch locked weights.

2026-08-21 - P470 lamp-post attribution status:

`ATTRIBUTION.md` should reflect the current shipped night lighting layer, not the older P1 audit state. Lamp posts now reach shipped artifacts through the separate `web/public/data/lamp_posts_v1/` night lighting map layer, so the attribution table lists `lamp_posts` as an LTA Singapore Open Data Licence source and the candidate-source note no longer says lamp posts are unshipped. `NOTICE` remains untouched because repo integrity pins its historical blob. This is attribution/documentation/test alignment only; it does not build lamp artifacts, mutate public data, score, export, deploy, or touch locked weights.

2026-08-21 - P471 NOTICE lamp-post attribution:

The public NOTICE attribution block should advance when the shipped source set advances. `NOTICE` now uses the S.H.I.O.K. Shelter Map name and lists `lamp_posts` as an LTA Singapore Open Data Licence source, matching the shipped `lamp_posts_v1` night lighting map layer. The repo-integrity expected NOTICE blob is intentionally updated to `5ccfd88ea706cb129bc602346d8db34fc8005781` so the sync-bot guard protects the newer attribution block rather than the older pre-night-lighting one. This is attribution/tripwire/test alignment only; it does not build lamp artifacts, mutate public data, score, export, deploy, or touch locked weights.

2026-08-22 - P473 P19 MCST probe safe default:

`run.py p19-mcst-locations` should be safe to inspect like the other P19/P125 status commands. The task runner now invokes `scripts.analysis.p19_mcst_missing_locations --cache-status-only`, which reads the existing P379 MCST probe cache/report and reports `will_call_apis: false` and `will_write_files: false` instead of defaulting to the write-capable OneMap probe. The underlying script still supports explicit direct refresh/probe runs, but operator policy and docs now mark the runner path as a read-only status command. This is measurement-tooling safety and documentation only; it does not call OneMap, mutate P19/P379 evidence, build v2, score, export, deploy, or touch locked weights.

2026-08-22 - P474 P379 direct-script safe default:

The P379 MCST probe script itself should be safe when invoked directly, not only through `run.py`. `scripts.analysis.p19_mcst_missing_locations` now defaults to the same cache-status-only report as the runner and requires explicit `--probe` before it may call OneMap or write the P379 cache/report. `--refresh-cache` is now documented as a `--probe` modifier. This preserves the ability to run the bounded two-row probe intentionally while making accidental direct script invocation read-only by default. This is measurement-tooling safety only; it does not call OneMap, mutate P19/P379 evidence, build v2, score, export, deploy, or touch locked weights.

2026-08-22 - P475 check task safe boundary:

The task runner should not let the short command `run.py check` look like a safe report while dispatching the upstream network/hash probe. `run.py check` now requires exactly one of `--freshness-only` or `--geospatial-discovery-only`; bare and ambiguous invocations fail before spawning `pipeline.fetch`. The deliberate low-level probe remains available as `uv run python -m pipeline.fetch check` for maintainers who explicitly choose it. This is operator-safety tooling only; it does not call upstream APIs, fetch payloads, mutate manifests or inputs, score, export, deploy, public data, protected QA evidence, or locked weights.

2026-08-22 - P476 readiness gate summary:

The readiness CLI should have a concise release-gate view because the full report is intentionally large: it validates thousands of existing static artifact files and then emits deeply nested batch, bundle, provenance, source-policy, and feature metadata. `scripts.production_readiness --gate-summary` now prints only the same computed gate verdict, checks, warnings, errors, and release-gate summary without changing any gate logic. This is operator-output ergonomics only; it does not skip validation, waive OneMap, mutate inputs or public data, score, export, deploy, protected QA evidence, or locked weights.

2026-08-22 - P477 readiness summary discoverability:

The concise readiness gate summary should be discoverable from the task runner and README, not only from the underlying module help. `run.py --help` and README now name `readiness --gate-summary`, and the task-runner test suite proves the flag is forwarded to `scripts.production_readiness`. This is operator documentation and routing coverage only; it does not change readiness gate logic, skip validation, mutate inputs or public data, score, export, deploy, protected QA evidence, or locked weights.

2026-08-22 - P478 P19 structured source labels:

The structured P19 source-policy block should carry the same private-strata caveat as the human-facing copy. Its source labels now say `HDB completion geocoded rows` and `BCA MCST constitution-date proxy rows`, with explicit limitations that HDB postals come from OneMap geocoding and BCA MCST constitution date is onboarding proxy evidence rather than TOP or completion date. This is structured reporting and test coverage only; it does not mutate P19/P379 evidence, call APIs, build v2, score, export, deploy, public data, protected QA evidence, or locked weights.

2026-08-22 - P479 freshness timestamp timezone:

The browser source-freshness date should not present a UTC measurement date as if it were an unspecified local date. `run.py check --freshness-only` prints an ISO UTC timestamp; the current check time was `2026-08-21T16:47:08.896536+00:00`, which is 22 Aug in Singapore. The first-view browser copy now says `21 Aug 2026 UTC manifest-only check`. This is browser copy and test coverage only; it does not rerun freshness, probe upstream APIs, mutate manifests or inputs, score, export, deploy, public data, protected QA evidence, or locked weights.

2026-08-22 - P480 Leaf Area Index freshness framing:

The first-view freshness line should not make NParks Leaf Area Index sound like a core route-evidence freshness boundary. The manifest-only freshness report still names `leaf_area_index` as the oldest current source, but browser copy now leads with the count summary and explicitly calls Leaf Area Index a freshness-only reference table near its 120-day threshold. The separate LAI caveat remains in place. This is browser copy and test coverage only; it does not rerun freshness beyond the zero-mutation report, probe upstream APIs, mutate manifests or inputs, score, export, deploy, public data, protected QA evidence, or locked weights.

2026-08-22 - P481 README frozen-v1 status:

The README status line should name the frozen v1 universe before the reader reaches the longer universe-policy section. It now says the project is a live static shelter-map pilot over the frozen v1 124,443-record universe instead of the vaguer source-derived universe. This is documentation and test coverage only; it does not alter browser rendering, scoring, exports, inputs, public data, deployment, protected QA evidence, or locked weights.

2026-08-22 - P482 README universe provenance wording:

The README universe section should describe what v1 is made from instead of repeating `source-derived set`. It now says frozen v1 is 124,443 records built around a June 2020 OneMap-derived postal scrape plus later local route and source evidence. This is documentation and test coverage only; it does not alter browser rendering, scoring, exports, inputs, public data, deployment, protected QA evidence, or locked weights.

2026-08-22 - P483 browser OSM coverage check date:

The browser OSM postcode coverage line should not present a cached Overpass measurement as an undated live fact. P125 evidence records the Overpass OSM base timestamp as `2026-08-20T13:44:51Z`, so the first-view copy now starts `20 Aug 2026 OSM addr:postcode check`. This is browser copy and test coverage only; it does not call Overpass, mutate caches or inputs, score, export, deploy, public data, protected QA evidence, or locked weights.

2026-08-22 - P484 dated P125 policy surfaces:

Operator-facing docs and structured readiness/batch-plan policy should date the cached P125 Overpass postcode measurement instead of saying `live OSM` or `P125 live Overpass`. README, CLAUDE, production readiness, and batch-plan policy now name the P125 20 Aug 2026 Overpass check while preserving the measured counts. This is documentation, reporting copy, and test coverage only; it does not call Overpass, mutate caches or inputs, score, export, deploy, public data, protected QA evidence, or locked weights.

2026-08-22 - P485 P19 sample boundary wording:

P19 is a sampled 976-row public-source gap check, not a complete current-source census. Browser, README, CLAUDE, readiness, and batch-plan wording now call it a sampled check or a sampled current-source gap while preserving the 6 coordinate-backed HDB rows, 2 unvalidated MCST proxy rows, and 0.82% arithmetic. This is documentation, browser copy, reporting copy, and test coverage only; it does not call APIs, mutate P19/P379 caches or inputs, score, export, deploy, public data, protected QA evidence, or locked weights.

2026-08-22 - P486 browser P19 sample label:

The browser's P19 first-view label should carry the same sample boundary as the body copy. It now says `16 Aug 2026 public-source sample` instead of `16 Aug 2026 public-source check`, including the known-postal outside-bundle copy. This is browser copy and test coverage only; it does not call APIs, mutate P19/P379 caches or inputs, score, export, deploy, public data, protected QA evidence, or locked weights.

2026-08-22 - P487 freshness manual-source summaries:

The manifest-only freshness report should name manual-policy sources the same way it already names stale and unknown-age sources. `run.py check --freshness-only` now prints `Manual sources: train_station_codes, osm_extract` for the current local manifest, and the broader fetch check path uses the same summary helper. This is operator reporting and test coverage only; it does not probe upstream APIs, fetch, ingest, score, export, deploy, mutate manifests or inputs, public data, protected QA evidence, or locked weights.

2026-08-22 - P488 runner surface docs alignment:

README and `CLAUDE.md` should describe the same task split as `run.py --help`. They now include `readiness --gate-summary` in safe reports, include `score-batch` and `export-transit` in gated pipeline tasks, and describe `test` as a local test task rather than a gated pipeline task. This is documentation and test coverage only; it does not execute runner tasks beyond `--help`, call APIs, mutate inputs, score, export, deploy, public data, protected QA evidence, or locked weights.

2026-08-22 - P489 night lighting operator wording:

Readiness and analysis surfaces should use the same `night lighting` wording as the browser and docs. The heat-presentation UI audit now points at the current metadata string, and production readiness warning/error text says `night lighting` instead of `night-lighting`. This is operator/audit wording and test coverage only; it does not change the lamp overlay artifact, map rendering, inputs, scoring, exports, deployment, public data, protected QA evidence, or locked weights.

2026-08-22 - P490 heat-presentation audit line references:

The heat-presentation analysis should identify the exact current browser lines it audits, not only search for matching strings somewhere in the file. The UI audit line references now match current `web/app/layout.tsx`, `web/app/page.tsx`, and `web/lib/transit-popup.ts`, and the focused test asserts both string resolution and exact-line matches. This is analysis metadata and test coverage only; it does not change browser rendering, inputs, scoring, exports, deployment, public data, protected QA evidence, or locked weights.

2026-08-22 - P491 P19 sample wording alignment:

README, `CLAUDE.md`, and production readiness should use the same `public-source sample` wording as the browser for the 16 Aug 2026 P19 measurement. The headline source-policy text no longer calls the sampled measurement a `check`, while retaining the 6 coordinate-backed HDB missing rows, 2 unvalidated MCST proxy rows, 976-row denominator, and 0.82% miss-rate context. This is documentation/reporting copy and test coverage only; it does not call APIs, mutate P19/P379 caches, inputs, scoring, exports, public data, protected QA evidence, deployment, or locked weights.

2026-08-22 - P492 P19 browser sample identifier:

Browser source should not name the 16 Aug 2026 P19 sample label as a `check` identifier after the product copy moved to `public-source sample`. `RECENT_PUBLIC_SOURCE_CHECK_LABEL` is renamed to `RECENT_PUBLIC_SOURCE_SAMPLE_LABEL` while preserving the rendered text and the measured P19 counts. This is browser source/test naming only; it does not change rendered copy, call APIs, mutate P19/P379 caches, inputs, scoring, exports, public data, protected QA evidence, deployment, or locked weights.

2026-08-22 - P493 P19 release-policy status:

The cached P19 gap status report should expose the same release-policy classification as the browser/readiness copy: the measurement is the `16 Aug 2026 public-source sample`, coordinate-backed HDB rows are confirmed address-universe gaps, and unlocated MCST proxy rows are source-quality warnings. The read-only `p19-gap-status` output now derives a `release_policy` block from existing cached detail and P379 probe status without calling APIs or writing files. This is reporting/test coverage only; it does not mutate P19/P379 caches, inputs, scoring, exports, public data, protected QA evidence, deployment, or locked weights.

2026-08-22 - P494 P125 OSM source-policy status:

The cached P125 OSM addr:postcode status and shared source-policy block should state OSM's product role explicitly: geometry evidence and coverage cross-check, not the address registry. The direct `p125-osm-status` output and the batch-plan/readiness policy now carry `source_role`, `registry_policy`, and the full verdict `not sufficient as primary Singapore address registry` while preserving the measured 25,879 valid distinct OSM postcodes, 25,873 overlap, 6 OSM-only postcodes, and 20.791045% v1 coverage. This is reporting/test coverage only; it does not call Overpass, mutate P125 caches, inputs, scoring, exports, public data, protected QA evidence, deployment, or locked weights.

2026-08-22 - P495 P125 operator-help wording:

Runner help and README should describe `p125-osm-status` the same way as the structured P125 policy: a cached OSM addr:postcode coverage cross-check and registry-policy report, not a generic address-coverage measurement. The command documentation now states that it reports OSM as geometry evidence and coverage cross-check rather than the address registry, while retaining its no-API/no-write boundary. This is documentation/help/test coverage only; it does not call Overpass, mutate P125 caches, inputs, scoring, exports, public data, protected QA evidence, deployment, or locked weights.

2026-08-22 - P496 P125 structured measurement label:

The P125 structured `measurement` label should not lag behind the settled OSM release policy. It now says `P125 20 Aug 2026 Overpass addr:postcode coverage cross-check`, matching the adjacent `source_role`, `registry_policy`, and verdict fields that classify OSM addr:postcode data as geometry evidence and a coverage cross-check rather than the address registry. This is reporting/test coverage only; it does not call Overpass, mutate P125 caches, inputs, scoring, exports, public data, protected QA evidence, deployment, or locked weights.

2026-08-22 - P497 P125 copy cross-check wording:

User-facing and agent-facing P125 copy should use the same release-policy label as the structured status report. README, `CLAUDE.md`, production-readiness copy, and browser first-view source copy now describe the P125 result as an Overpass/OSM addr:postcode coverage cross-check, while preserving the measured 25,879 valid distinct OSM postcodes, 25,873 overlap, 6 OSM-only postcodes, and the statement that OSM is geometry evidence rather than the address registry. This is copy/test coverage only; it does not call Overpass, mutate P125 caches, inputs, scoring, exports, public data, protected QA evidence, deployment, or locked weights.

2026-08-22 - P498 Overture unknown-age freshness naming:

The browser and README freshness caveat should name the source with unknown age rather than hiding it behind `1 candidate address source`. The zero-mutation freshness report names `overture_addresses_sg_candidate`, so README now records that the Overture Maps Addresses Singapore candidate has no timestamp in the cached manifest, and the browser first-view freshness line names `Overture Maps Addresses - Singapore candidate` directly. This is copy/test coverage only; it does not probe upstream APIs, mutate manifests or inputs, score, export, public data, protected QA evidence, deployment, or locked weights.

2026-08-22 - P499 source-freshness warning names:

Readiness warnings should be readable without forcing the operator to map source keys back through `sources.yaml`. Source-freshness warnings now keep structured `by_status` keys unchanged but include each non-current source's display name in the human warning string, for example `overture_addresses_sg_candidate (Overture Maps Addresses — Singapore candidate)`. This is operator reporting/test coverage only; it does not probe upstream APIs, mutate manifests or inputs, score, export, public data, protected QA evidence, deployment, or locked weights.

2026-08-22 - P500 non-score source hash warning labels:

Readiness score-provenance warnings should name known non-score reference source hashes without changing gate semantics. The active legacy bundle still reports structured `non_score_reference_source_hashes: ["leaf_area_index"]` and `unexpected_source_hashes: ["leaf_area_index"]`, but the human warning now says `leaf_area_index (NParks Leaf Area Index)` so operators can understand the LAI caveat without looking up the key. This is operator reporting/test coverage only; it does not mutate manifests, inputs, scoring, exports, public data, protected QA evidence, deployment, or locked weights.

2026-08-22 - P501 P19 stale test literals:

Active tests should not preserve old exact P19 `8 missing rows` copy after the product wording moved to 6 coordinate-backed HDB missing rows plus 2 unvalidated MCST proxy warnings. Web and docs tests now rely on positive assertions for the current 6+2 copy and broader stale-label checks, while historical `decisions.md` entries remain append-only history. This is test/evidence cleanup only; it does not mutate P19/P379 evidence, inputs, scoring, exports, public data, protected QA evidence, deployment, or locked weights.

2026-08-22 - P502 freshness summary source names:

The manifest-only freshness report should include source display names in grouped stale/manual/unknown-age summaries, not only source keys. This keeps `run.py check --freshness-only` actionable as an operator report without requiring the user to cross-reference `pipeline/config/sources.yaml`. This is operator reporting/test coverage only; it does not probe upstream APIs, mutate manifests or inputs, score, export, public data, protected QA evidence, deployment, or locked weights.

2026-08-22 - P503 UI freshness source names:

The browser first-view data-freshness line should use the same source display names as the manifest-only freshness report when listing stale sources. The stale list now names Traffic Signals, Planning Area Boundaries (MP2019 No Sea), NParks Nature Ways, NParks Tracks, NParks Heritage Trees, and NParks Heritage Road Green Buffers instead of a lowercased shorthand. This is copy/test coverage only; it does not probe upstream APIs, mutate manifests or inputs, score, export, public data, protected QA evidence, deployment, or locked weights.

2026-08-22 - P504 README freshness summary names:

README operator guidance should document that `run.py check --freshness-only` grouped action summaries include source display names, for example `traffic_signals (Traffic Signals)`, so the docs match the P502 CLI output and P503 first-view copy. This is docs/test coverage only; it does not probe upstream APIs, mutate manifests or inputs, score, export, public data, protected QA evidence, deployment, or locked weights.

2026-08-22 - P505 agent-doc freshness summary names:

Agent-facing docs should carry the same freshness-report boundary as README: `run.py check --freshness-only` is zero-mutation, reads only the local manifest and source config, probes no upstream APIs, and its grouped action summaries include source display names. This is docs/test coverage only; it does not probe upstream APIs, mutate manifests or inputs, score, export, public data, protected QA evidence, deployment, or locked weights.

2026-08-22 - P506 structured freshness policy named summaries:

The shared batch-plan/readiness source-freshness policy should machine-record that grouped freshness summaries include source display names. `SOURCE_FRESHNESS_POLICY` now carries `grouped_summaries_include_source_names: true`, matching the CLI, README, agent docs, and browser copy. This is structured reporting/test coverage only; it does not probe upstream APIs, mutate manifests or inputs, score, export, public data, protected QA evidence, deployment, or locked weights.

2026-08-22 - P507 run help freshness summary names:

`run.py --help` should carry the same freshness-only contract as the CLI output and docs: the report reads `raw/manifest.json`, probes no upstream URLs, writes no manifest, and groups action summaries with source names. This is runner help/test coverage only; it does not probe upstream APIs, mutate manifests or inputs, score, export, public data, protected QA evidence, deployment, or locked weights.

2026-08-22 - P508 fetch help freshness summary names:

The lower-level `pipeline.fetch check --help` text should match the public runner help because `run.py check --help` delegates there. Its `--freshness-only` help now states that the report avoids upstream probes, writes no manifest, and keeps source names in grouped action summaries. This is lower-level CLI help/test coverage only; it does not probe upstream APIs, mutate manifests or inputs, score, export, public data, protected QA evidence, deployment, or locked weights.

2026-08-22 - P509 positive fetch help freshness wording:

`pipeline.fetch check --help` should describe named freshness summaries positively. The `--freshness-only` help now says grouped action summaries include source names instead of saying the report avoids omitting names. This is lower-level CLI help/test coverage only; it does not probe upstream APIs, mutate manifests or inputs, score, export, public data, protected QA evidence, deployment, or locked weights.

2026-08-22 - P510 fetch help Shelter Map source wording:

`pipeline.fetch check --help` should use the S.H.I.O.K. Shelter Map product frame, not generic `SHIOK datasets` wording. The lower-level fetch/check description now says it fetches/checks upstream S.H.I.O.K. Shelter Map sources. This is lower-level CLI help/test coverage only; it does not probe upstream APIs, mutate manifests or inputs, score, export, public data, protected QA evidence, deployment, or locked weights.

2026-08-22 - P511 freshness stale action:

The manifest-only freshness report should print the release action for stale sources, not only the stale-source list. When stale sources exist, `run.py check --freshness-only` now prints `Stale freshness action: report and plan a versioned refresh; do not mutate frozen v1 in place.` This is operator reporting/test coverage only; it does not probe upstream APIs beyond the manifest-only safe report, mutate manifests or inputs, score, export, public data, protected QA evidence, deployment, or locked weights.

2026-08-22 - P512 readiness stale freshness action:

Production-readiness source freshness warnings should carry the same stale-source action as `run.py check --freshness-only`, because readiness is the release-facing operator gate. When stale sources exist, the warning now appends `Stale freshness action: report and plan a versioned refresh; do not mutate frozen v1 in place.` This is operator reporting/test coverage only; it does not probe upstream APIs, mutate manifests or inputs, score, export, public data, protected QA evidence, deployment, or locked weights.

2026-08-22 - P513 freshness docs stale action:

README and agent-facing docs should carry the same stale-source action as `run.py check --freshness-only` and the production-readiness warning. When stale sources appear, operators should report them and plan a versioned refresh, not mutate frozen v1 in place. This is docs/test coverage only; it does not probe upstream APIs, mutate manifests or inputs, score, export, public data, protected QA evidence, deployment, or locked weights.

2026-08-22 - P514 browser stale freshness boundary:

The browser first-view freshness line should not only name stale sources; it should also preserve the same release boundary shown in operator reports and docs. The line now says stale-source refreshes require a new numbered input version, not an in-place frozen-v1 mutation. This is browser copy/test coverage only; it does not probe upstream APIs, mutate manifests or inputs, score, export, public data, protected QA evidence, deployment, or locked weights.

2026-08-22 - P515 freshness help refresh boundary:

`run.py --help` and `pipeline.fetch check --help` should expose the same stale-source boundary as the freshness report, readiness gate, docs, and browser copy. The help text now says stale sources require a versioned refresh while preserving the zero-mutation/no-upstream-probe contract. This is operator help/test coverage only; it does not probe upstream APIs, mutate manifests or inputs, score, export, public data, protected QA evidence, deployment, or locked weights.

2026-08-22 - P516 geospatial discovery help version boundary:

The metadata-only DataMall geospatial discovery command should expose the same new-version boundary as README. `run.py --help`, `pipeline.fetch check --help`, and CLAUDE now say changed discovery URLs require new-version inputs/new numbered input versions while preserving the no-payload-download and no-manifest-write contract. This is operator help/docs/test coverage only; it does not probe upstream APIs in this task, mutate manifests or inputs, score, export, public data, protected QA evidence, deployment, or locked weights.

2026-08-22 - P517 geospatial discovery action output:

The DataMall geospatial discovery-only report should not stop at changed/error counts; it should print the release action when changed discovery URLs or errors are present. The report now prints `Geospatial discovery action: report and plan a new numbered input version; do not repair frozen v1 in place.` while preserving the metadata-only/no-payload/no-manifest-write boundary. This is operator reporting/test coverage only; it does not mutate manifests or inputs, score, export, public data, protected QA evidence, deployment, or locked weights.

2026-08-22 - P518 P19 help sample label:

`p19-gap-status` help should name the cached result as the P19 16 Aug 2026 public-source sample, not a generic measurement, because it is sampled gap evidence rather than a complete current-source census. The command remains read-only and reports existing cache status without API calls or file writes. This is runner help/test coverage only; it does not mutate P19/P379 caches, inputs, scoring, exports, public data, protected QA evidence, deployment, or locked weights.

2026-08-22 - P519 P19 MCST help boundary:

`p19-mcst-locations` help and README should describe the cached P379 probe as status for unvalidated P19 MCST proxy rows, not confirmed missing addresses. The command remains cache-status-only by default and reports existing evidence without API calls or file writes. This is runner/docs/test coverage only; it does not mutate P19/P379 caches, inputs, scoring, exports, public data, protected QA evidence, deployment, or locked weights.

2026-08-22 - P520 P125 help cross-check label:

`p125-osm-status` help should name the cached report as the P125 20 Aug 2026 Overpass `addr:postcode` coverage cross-check, not generic P125 Overpass output. The command remains read-only and frames OSM as geometry evidence rather than the address registry. This is runner help/test coverage only; it does not mutate P125 caches, inputs, scoring, exports, public data, protected QA evidence, deployment, or locked weights.

2026-08-22 - P521 Overture candidate help boundary:

Overture Addresses SG command help should match the settled candidate-source policy: it is candidate-only postal-universe evidence and does not approve scoring or address-registry use. This is help/test coverage only; it does not run the Overture probe, mutate archives/caches/inputs, score, export, public data, protected QA evidence, deployment, or locked weights.

2026-08-22 - P522 postal-universe Overture policy help:

The postal-universe builder's `--include-overture-candidate` help and generated summary warning should carry the same Overture source boundary as the dedicated probe: archived Overture Addresses SG is candidate-only postal-universe evidence, not scoring or address-registry approval, and does not change defaults. This is help/warning/test coverage only; it does not build a universe, probe Overture, mutate archives/caches/inputs, score, export, public data, protected QA evidence, deployment, or locked weights.

2026-08-22 - P523 Overture source policy boundary:

The source config and readiness feature note should not imply that Overture Addresses SG is merely waiting on rescore time or generic promotion. It remains candidate-only postal-universe evidence, does not approve scoring or address-registry use, and requires raw archive, attribution, dedupe, coordinate-outlier review, and owner approval before any promotion. This is config/readiness wording and test coverage only; it does not probe Overture, build a universe, mutate archives/caches/inputs, score, export, public data, protected QA evidence, deployment, or locked weights.

2026-08-22 - P524 agent OneMap token controls:

Agent-facing startup guidance should carry the same postal-universe v2 OneMap Search boundary as README, batch-plan, and readiness: candidate validation is bounded by explicit token controls, 72-hour token refresh, and the current documented token-authenticated call-limit cap unless SLA approves a higher limit case-by-case. This is documentation/test coverage only; it does not call OneMap, mutate caches/inputs, build v2, score, export, public data, protected QA evidence, deployment, or locked weights.

2026-08-22 - P525 runner batch-plan release boundary:

`run.py --help` should expose the same full-batch release boundary as README, CLAUDE, batch-plan, and readiness. `batch-plan` is a dry-run safe report, but the full-batch execution it plans remains one-attempt only, requires owner approval, and must keep bounded OneMap controls. This is runner help/test coverage only; it does not run batch planning, call APIs, mutate caches/inputs, score, export, public data, protected QA evidence, deployment, or locked weights.

2026-08-22 - P526 geocode-universe versioned output guard:

Confirmed `geocode-universe` runs must obey the numbered-artifact rule before any cache/API work. Non-dry bounded OneMap geocode fills now refuse unversioned outputs and existing output/summary paths, so they cannot repair frozen v1 in place or overwrite an existing candidate artifact. Dry runs remain available for planning. This is command safety/test coverage only; it does not call OneMap, mutate caches/inputs, build v2, score, export, public data, protected QA evidence, deployment, or locked weights.

2026-08-22 - P527 export output guard:

Write-capable export CLI actions must fail closed instead of using implicit default output directories. `pipeline.export export` and `export-transit` now require explicit `--output` and refuse non-empty targets, preserving the rule that release artifacts are written to fresh bundle directories rather than repaired in place. `refresh-provenance` now requires explicit `--output` and is documented as an in-place manifest mutation. `validate` remains read-only and keeps its default input. This is command safety/test coverage only; it does not score, export, mutate public data, deploy, modify protected QA evidence, or touch locked weights.

2026-08-22 - P528 score-batch output guard:

Non-dry score-batch CLI runs must name their output run directory explicitly. `pipeline.score_batch` no longer defaults non-dry CLI writes into `processed/score_batches`; it fails before loading inputs unless `--output-dir` is supplied. Dry runs still report the default target because they write nothing. This preserves the approved-script/direct-helper path where a run-specific directory is passed explicitly, while closing the accidental bare-command write path. This is command safety/test coverage only; it does not score, export, mutate processed data, public data, protected QA evidence, deployment, or locked weights.

2026-08-22 - P529 bus-arrivals output guard:

Bus-arrival snapshot collection is an API-calling future reliability input and must be deliberate. `pipeline.bus_arrivals collect` now requires explicit `--output` before it can call LTA or append JSONL records, instead of defaulting to `raw/bus_arrivals/arrivals.jsonl`. Direct helper calls remain available for tests and explicitly named local snapshot files. This is command safety/test coverage only; it does not call LTA, mutate raw data, score, export, public data, protected QA evidence, deployment, or locked weights.

2026-08-22 - P530 targeted refresh confirmation guard:

Targeted bundle refresh is a scoring and bundle-mutation operation, not a report. Its CLI now requires `--confirm-targeted-refresh` before resolving the active bundle, copying a bundle, scoring selected postals, or replacing score/geometry shards. This preserves the helper for deliberate, confirmed scripts while closing the accidental bare-command path. This is command safety/test coverage only; it does not score, export, mutate public data, protected QA evidence, deployment, or locked weights.

2026-08-22 - P531 partial resnap confirmation guard:

Partial resnap comparison is a bounded scoring operation, not a report-only audit. `scripts.partial_resnap_rescore` now requires both `--confirm-rescore` and explicit `--output` before resolving the active bundle or calling `score_postals()`, instead of defaulting to the active bundle and `qa/partial_resnap_rescore_sample.json`. This is command safety/test coverage only; it does not score, export, mutate public data, protected QA evidence, deployment, or locked weights.

2026-08-22 - P532 OneMap outlier replay confirmation guard:

OneMap outlier replay is a bounded rescoring diagnostic, not a report-only audit. `scripts.replay_onemap_outliers` now requires both `--confirm-outlier-replay` and explicit `--output` before loading scoring context, calling `score_postal_gdf()`, or writing a replay report, instead of defaulting to `qa/onemap_outlier_replay_20260802.json`. This is command safety/test coverage only; it does not score, export, mutate public data, protected QA evidence, deployment, or locked weights.

2026-08-22 - P533 published bundle replay audit guard:

The full published-bundle audit can replay sampled records through scoring context, so it is not equivalent to the read-only `--state-only` report. `scripts.audit_current_bundle` now keeps `--state-only` available without output or confirmation, but non-state audits require explicit `--output`, and replay samples require `--confirm-replay-audit` before active-bundle lookup, scoring-context loading, or report writes. This is command safety/test coverage only; it does not score, export, mutate public data, protected QA evidence, deployment, or locked weights.

2026-08-22 - P534 OneMap triage explicit outputs:

OneMap outlier triage is report-only, but it writes five generated QA artifacts, so a bare command should not reuse historical filenames under `qa/`. `scripts.triage_onemap_outliers` now requires explicit paths for the queue JSON and all generated GeoJSON outputs before reading profile or validation inputs. This is command safety/test coverage only; it does not score, export, mutate protected QA evidence, public data, deployment, or locked weights.

2026-08-22 - P535 postal-universe measurement status:

Operators need one read-only answer for the current postal-universe measurement evidence before deciding whether v2 work is justified. `run.py universe-status` now consolidates the cached P19 public-source gap sample and P125 OSM addr:postcode coverage cross-check without APIs or writes. It sizes frozen-v1 gaps only; it does not approve a v2 build, scoring, export, input mutation, public-data mutation, deployment, or locked-weight changes.

2026-08-22 - P536 postal-universe measurement rates:

The consolidated postal-universe status should answer the measurement question directly, not only expose raw counts. `run.py universe-status` now reports P19 confirmed-missing and confirmed-plus-warning sample rates plus the P125 OSM-only-postcode share of frozen v1, still using cached evidence only and still not approving v2 build, scoring, export, input mutation, public-data mutation, deployment, or locked-weight changes.

2026-08-22 - P537 source freshness planning deltas:

Manifest-only freshness should help schedule versioned refreshes before a batch run, not only label sources current or stale. `run.py check --freshness-only` now reports days until stale for current timestamped sources and days past stale for stale sources, still reading only `raw/manifest.json` and `pipeline/config/sources.yaml`, probing no upstream URLs, writing no manifest, and preserving the rule that stale sources require a new numbered input version rather than frozen-v1 mutation.

2026-08-22 - P538 oldest-current freshness planning summary:

The freshness report's oldest-current summary is the first planning line operators scan before a batch run, so it must carry the same days-left signal as the per-source lines. `oldest_current_freshness_summary()` now includes days until stale, and the structured production-readiness `oldest_current_source` field receives the same text through the shared helper. This remains a manifest-only report and does not approve upstream probes, input mutation, scoring, export, deployment, public-data mutation, protected-QA mutation, or locked-weight changes.

2026-08-22 - P539 structured nearest freshness source:

Readiness consumers should not have to parse the oldest-current prose line to plan source refresh timing. `source_freshness_readiness()` now returns `nearest_current_source_to_stale` as structured fields (`source_key`, name, age basis, age days, threshold, days until stale, and cadence) while preserving the existing `oldest_current_source` text. This remains manifest-only and does not approve upstream probes, input mutation, scoring, export, deployment, public-data mutation, protected-QA mutation, or locked-weight changes.

2026-08-22 - P540 structured stale freshness sources:

Stale-source planning needs more than a prose warning and a list of keys. `source_freshness_readiness()` now returns `stale_sources` as structured fields (`source_key`, name, age basis, age days, threshold, days past stale, and cadence) while preserving the existing warning text and `by_status` key lists. This remains manifest-only and does not approve upstream probes, input mutation, scoring, export, deployment, public-data mutation, protected-QA mutation, or locked-weight changes.

2026-08-22 - P541 prioritized stale freshness sources:

Structured stale-source data should be immediately useful for refresh planning. `source_freshness_readiness()` now sorts `stale_sources` by `days_past_stale` descending and exposes `most_overdue_stale_source` as the first item, while preserving existing warning text and `by_status` key lists. This remains manifest-only and does not approve upstream probes, input mutation, scoring, export, deployment, public-data mutation, protected-QA mutation, or locked-weight changes.

2026-08-22 - P542 browser freshness priority copy:

The browser first-view data freshness line should match the prioritized manifest-only freshness report users are being asked to trust. It now states that NParks Leaf Area Index is 6.4 days from its 120-day threshold and lists stale sources by days past threshold, led by Planning Area Boundaries, then NParks Tracks, then NParks Heritage Road Green Buffers. This is copy/test work only; it does not approve upstream probes, input mutation, scoring, export, deployment, public-data mutation, protected-QA mutation, or locked-weight changes.

2026-08-22 - P543 partial lamp overlay tile failures:

The night lighting overlay is map evidence, so failed lamp-post tile loads must be visible as evidence availability problems rather than reported as a clean empty viewport. The browser now distinguishes fully loaded, partially loaded, empty, and unavailable lamp overlay states. This is web/test behavior only; it does not regenerate the lamp overlay artifact, score, export, mutate public data, protected QA evidence, deployment, or locked weights.

2026-08-22 - P544 first-view locked score availability wording:

The first-view bundle coverage disclosure is user-facing product honesty, not an operator sorting-control label. It now says that 95,157 of 124,443 records have a full locked score, while 29,286 records do not show one. The planning-area ranking UI still describes the locked score as a sorting index where that is the actual interaction. This is web copy/test work only; it does not score, export, mutate public data, protected QA evidence, deployment, or locked weights.

2026-08-22 - P545 record-level no-full-score badge:

When a selected postal has no full locked score in the published bundle, the score badge itself should say so instead of relying only on the explanatory state note. Null-score records now show a compact `No full score` / `Published bundle` badge, while numeric records still show `Locked score` with the 0-to-100 value. This is web copy/layout/test work only; it does not score, export, mutate public data, protected QA evidence, deployment, or locked weights.

2026-08-22 - P546 no-transit record state copy:

`NO_TRANSIT_IN_RANGE` records cover different situations, and the selected-record panel should not collapse them into a generic transit failure. The far-connected-walk title now says `Connected walk beyond 1.2 km`, while disconnected-candidate and no-candidate records keep distinct copy. Rendered tests pin all three no-transit shapes, and the browser smoke classifier accepts the new far-connected-walk text. This is web copy/test work only; it does not score, export, mutate public data, protected QA evidence, deployment, or locked weights.

2026-08-26 - P576 bus remodel model decision:
P574 repaired the DataMall bus-stop attachment defect (origin-aware snap repair, commit 4c96add; island rebuild network-qa all-pass) and P575 validated it on the frozen sorted-first-1200 subset against the published bundle: bus==0 fell 208 to 174, 34 records gained positive bus (23 without fallback provenance), zero records regressed positive-to-zero, median absolute total delta was 0.0 with max 22.8 concentrated in defect-fix rows, covered_ratio showed no decreasing row, and a twice-scored 50-record slice was byte-identical. Two independent delta computations agreed on every headline metric. Decision: subscores.bus becomes routed-or-null. Where scoring verifies a graph route from origin to a DataMall bus stop under the repaired attachment, publish the routed bus subscore; otherwise publish explicit null with the omitted-weight mass recorded in provenance.subscore_status, never a fabricated value. provenance.direct_bus_fallback continues to describe rejected candidates only and must never be promoted into positive bus evidence (extends the P3/P6 thread). Locked weights are untouched: bus stays 0.20; this decision changes semantics, not weighting. Records that previously scored through phantom routes may flip to NO_TRANSIT_IN_RANGE (1 of 1200 in P575); those enter the Wave 4 partial-evidence scope instead of carrying fabricated totals. Measured repaired-graph subset throughput (~14 s/record) supersedes legacy full-batch duration extrapolations; G1 must project from measured chunk timing.

2026-08-28 - P611 browser freshness copy must track the latest manifest-only check:

The browser title-card freshness copy should not keep saying the 21 Aug 2026 snapshot had current shelter sources after the 27 Aug 2026 manifest-only check showed Covered Linkway and Pedestrian Overhead Bridge / Underpass stale. The first-view copy now reports the latest manifest-only counts as 10 current, 8 stale, 2 manual, and 1 unknown-age candidate source; it lists the eight stale sources by days past threshold and states Leaf Area Index is 0.3 days from stale. The Covered Linkway discovery note no longer says `current Covered Linkway` because the manifest-only freshness status has crossed the 120-day threshold. This is browser copy and test coverage only; it does not probe upstream APIs, fetch sources, mutate inputs, score, export, deploy, mutate public data, mutate protected QA evidence, or touch locked weights.

2026-08-28 - P612 current sample does not approve postal-universe v2:

The P609/P610 universe-gap measurement is useful because it sizes the current-source gap, not because it authorizes a new universe. The cached 16 Aug 2026 sample shows 0.614754% confirmed missing address rows, or 0.819672% including source-quality warnings; directionally applied to 124,443 frozen-v1 postals, that is 765 confirmed rows or 1,020 including warnings, and it is explicitly not a measured full-universe gap. Batch-plan and readiness source-policy data now record this as `not_approved_from_current_sample`, while preserving that any later v2 must be candidate-source-first with bounded OneMap Search validation. This is reporting, decision, and test coverage only; it does not build v2, call APIs, mutate inputs, score, export, deploy, mutate public data, mutate protected QA evidence, or touch locked weights.

2026-08-28 - P732 freshness source coverage:

Freshness policy should cover every source already recorded in `raw/manifest.json`, not just score-adjacent sources. `pipeline/config/sources.yaml` now includes ACRA registered entities, other-UEN registered entities, and the June 2020 OneMap-derived postal-universe seed, so the manifest-only freshness check has no manifest-only source keys. Overture remains config-only and unknown-age because it has not been promoted into frozen v1. The browser freshness line now reports 11 current sources, 9 stale sources, 3 manual sources, and 1 unknown-age candidate source. This is config/browser copy/test coverage only; it does not probe upstream APIs, mutate inputs, score, export, deploy, public data, protected QA evidence, or locked weights.

2026-08-28 - P733 sampled universe gap qualifier:

The first-view recent public-source gap copy should not invite users to treat the 16 Aug 2026 sample rate as a measured full-universe gap. The title card now says the 6 confirmed HDB missing rows plus 2 MCST source-quality warnings out of 976 sampled rows are a sample, not a measured full-universe gap. This is browser copy/test coverage only; it does not change the cached P19/P125 measurements, address-universe artifacts, scoring, exports, public data, deployment, or locked weights.

2026-08-28 - P734 full-batch change readiness:

The dry-run batch planner should expose prerequisite evidence by bundled change, not only state that 1200-record subset proof is required somewhere. `run.py batch-plan` now emits `full_batch_change_readiness` for bus remodel, `NO_TRANSIT_IN_RANGE` partial-score fix, network conflation repair, and promoted postal-universe v2. Bus remodel and network repair are measured candidates but still require owner approval; `NO_TRANSIT_IN_RANGE` remains policy-decided but subset-proof-missing; postal-universe v2 remains not approved from the current sample. The planner keeps the full-batch gate closed when any bundled change lacks prerequisite subset evidence. This is dry-run reporting/test coverage only; it does not score, export, mutate inputs, mutate public data, deploy, or touch locked weights.

2026-08-28 - P735 decision path hygiene:

Scoring and export comments should point future maintainers to this repository's root `decisions.md`, not to a nonexistent `docs/decisions.md`. The best-transit picker rationale references in `pipeline/export.py`, `pipeline/scoring_integration.py`, and `tests/test_scoring_integration.py` now use the correct root decision path, and a source-text test guards against that stale pointer returning. This is comment/test/documentation hygiene only; it does not change scoring, exports, inputs, public data, deployment, protected evidence, or locked weights.

2026-08-28 - P736 bounded geocode cache versioning:

Confirmed non-dry bounded OneMap geocode fills must not mutate the unversioned legacy `raw/geocode_cache.db`. `pipeline.geocode_universe` now requires the mutable cache path to include a numeric version tag such as `_v2` before reading queued rows, opening the cache, or calling OneMap, while dry runs remain allowed. This is safety guard/test coverage only; it does not call OneMap, geocode, mutate raw inputs/caches, score, export, deploy, public data, protected QA evidence, or locked weights.

2026-08-28 - P737 batch-plan completed geocode cache boundary:

Batch planning must not treat a historical completed bounded geocode fill backed by an unversioned mutable cache path as clean future full-batch evidence. `pipeline.batch_plan` now reports `completed_fill_cache_versioned` and adds a checkpoint blocker when a completed fill names an unversioned cache path, while still reading the historical summary and reporting unresolved rows. This is dry-run planning/test coverage only; it does not call OneMap, geocode, mutate raw inputs/caches, score, export, deploy, public data, protected QA evidence, or locked weights.

2026-08-28 - P738 lamp-overlay runner confirmation gate:

`run.py lamp-overlay` is a writer because it builds a compact lamp-post artifact directory from existing raw lamp data. The runner now requires `--confirm-lamp-overlay` before invoking `pipeline.lamp_overlay`, strips that runner-only flag before forwarding, and names the requirement in the task documentation and stub text. This is runner guard/test coverage only; it does not build a lamp overlay, mutate raw inputs, mutate public data, score, export, deploy, protected QA evidence, or locked weights.

2026-08-28 - P739 runner-level writer gates:

The task runner should fail closed before launching dangerous modules, not rely on those modules to reject unsafe defaults after startup. `run.py` now prechecks confirmation flags for network builds, scoring, non-dry score batches, exports, transit exports, provenance refreshes, OneMap probes, non-dry bounded geocode fills, and publishes. Dry-run score batches and dry-run bounded geocode fills remain callable without confirmation. This is runner guard/test coverage only; it does not run scoring, export, rescore, subset scoring, ingest, network build, OneMap probe, public-data writes, deployment, protected QA evidence mutation, or locked weights.

2026-08-28 - P740 remaining runner confirmation gates:

P739's intent was correct but incomplete: an early `publish` branch still bypassed the new publish gate, and `bus-arrivals`, `bus-connector-diagnostics`, and `candidate-audit` still launched writer/network modules before runner-level confirmation. The runner now removes the publish bypass, prechecks those remaining confirmations, strips runner-only flags before forwarding where needed, and keeps read-only/dry-run reports callable. This is runner guard/test coverage only; it does not run bus-arrival collection, diagnostics, candidate audits, scoring, export, rescore, subset scoring, ingest, network build, OneMap probe, public-data writes, deployment, protected QA evidence mutation, or locked weights.

2026-08-28 - P741 postal-universe runner gate and lamp-overlay command hygiene:

`run.py postal-universe` is a writer because it emits a new postal-universe parquet and summary, and `--download-missing` can fetch source inputs. The runner now requires `--confirm-postal-universe` before launching `pipeline.postal_universe`, strips that runner-only flag before forwarding, and documents that boundary. Batch-plan, production-readiness, and README lamp-overlay replacement examples now include `--confirm-lamp-overlay` and no longer include the stray `--` separator that would be forwarded to the module. This is runner guard/documentation/test coverage only; it does not build a postal universe, download inputs, build a lamp overlay, mutate raw inputs, mutate processed artifacts, mutate public data, score, export, deploy, protected QA evidence, or locked weights.

2026-08-28 - P742 report and external-probe runner gates:

The task runner remains the safety boundary for commands that write diagnostic evidence, call external services, or replay local scoring analyses. `run.py` now requires confirmations before launching network-debug, OneMap validation collection, OneMap outlier replay, OneMap outlier triage, Overture address probing, and targeted score comparisons. Runner-only confirmation flags are stripped before modules that do not own them, while module-owned confirms remain forwarded. This is runner guard/test coverage only; it does not run scoring, export, rescore, subset scoring, ingest, network build, OneMap collection, Overture probing, public-data writes, protected QA evidence mutation, deployment, or locked weights.

2026-08-28 - P743 validate runner classification:

`run.py validate` is a read-only static-bundle verifier, not a writer or deployment action. It remains callable without a runner confirmation and is now documented with the safe reports rather than the gated pipeline tasks. `publish` remains gated separately and still runs validation before deployment. This is documentation/test alignment only; it does not validate the live bundle, export, score, rescore, mutate public data, mutate protected QA evidence, deploy, or touch locked weights.

2026-08-28 - P744 production deploy wrapper confirmations:

The production deploy wrapper must satisfy both safety boundaries: `run.py publish` requires the runner-owned `--confirm-publish`, and `pipeline.publish --deploy` requires the module-owned `--confirm-production`. `scripts/deploy-production.ps1` now passes both flags so an explicitly invoked release wrapper still reaches the publish module, while unconfirmed runner use remains blocked. This is script/test hygiene only; it does not deploy, validate a bundle, export, score, mutate public data, mutate protected QA evidence, or touch locked weights.

2026-08-28 - P745 agent publish instruction alignment:

`CLAUDE.md` still grouped `validate` with gated writer/deploy tasks and showed `run.py publish` without the required runner and module confirmations. The agent guide now mirrors the runner: `validate` is a read-only safe report, `publish` is the gated deploy boundary, and the documented publish invocation carries both `--confirm-publish` and `--confirm-production`. This is agent documentation/test coverage only; it does not deploy, validate a bundle, export, score, mutate public data, mutate protected QA evidence, or touch locked weights.

2026-08-28 - P746 postal-universe prep wrapper confirmations:

The postal-universe prep wrapper predates two runner guards: `run.py postal-universe` now requires `--confirm-postal-universe`, and non-dry bounded geocoding requires an explicitly versioned geocode cache. `scripts/prepare-postal-universe.ps1` now passes the postal-universe confirmation and derives `raw\geocode_cache_${Version}.db` for `geocode-universe --cache-db`, keeping the generated cache tied to the same numeric version as the candidate universe. This is wrapper/test hygiene only; it does not build a universe, geocode, call OneMap, mutate raw or processed artifacts, score, export, deploy, mutate protected QA evidence, or touch locked weights.

2026-08-28 - P747 legacy geocode entry point retired:

`pipeline/geocode.py` was a legacy direct CLI that could call OneMap and write the unversioned mutable `raw/geocode_cache.db` outside the guarded `run.py geocode-universe` path. Its importable helper functions remain for history, but direct invocation now exits with a retirement message pointing to the dry-run and confirmed versioned-cache flow. The runner also now forwards `geocode-universe` arguments to `pipeline.geocode_universe`, so the confirmed wrapper path reaches the module with its explicit input, output, and cache arguments. This is guard/test hygiene only; it does not call OneMap, geocode, mutate raw inputs/caches, score, export, deploy, protected QA evidence, or locked weights.

2026-08-28 - P748 postal-universe prep wrapper geocode flag:

The postal-universe prep wrapper must pass the cache path using the module's actual `--db` option, not the stale `--cache-db` spelling. The test now asserts the versioned cache path is supplied through `--db` and that `--cache-db` is absent, so future wrapper drift is caught without running geocoding. This is wrapper/test hygiene only; it does not build a universe, geocode, call OneMap, mutate raw or processed artifacts, score, export, deploy, protected QA evidence, or locked weights.

2026-08-28 - P749 direct bundle activation confirmation:

`scripts/activate-data-bundle.ps1` rewrites `web/data-bundle.json` and the Vercel allowlists, so direct invocation must require its own `-ConfirmActivation` gate instead of relying on the higher-level release wrapper's `-ConfirmProduction`. The release wrapper now passes `-ConfirmActivation` after production approval, preserving the approved release flow while making direct activation fail closed. This is release-wrapper guard/test hygiene only; it does not validate a bundle, activate a bundle, deploy, mutate public data, score, export, protected QA evidence, or locked weights.

2026-08-28 - P750 README DataMall discovery copy:

README operator guidance now matches the latest recorded P682/P683 DataMall discovery-only evidence: the 28 Aug 2026 check found Covered Linkway, bridge/underpass, and Traffic Signals URLs still match frozen v1. The stale-payload and new-numbered-input-version policy remains unchanged. This is documentation/test alignment only; it does not probe DataMall, fetch payloads, mutate raw inputs, score, export, deploy, public data, protected QA evidence, or locked weights.

2026-08-28 - P751 deploy wrapper confirmation guard:

Production deployment approval must be explicit at every wrapper boundary. `scripts/deploy-production.ps1` now defaults to a plan-only response unless `-ConfirmProduction` is supplied, `scripts/release-data-bundle.ps1` passes its existing production confirmation through to the deploy wrapper, and `scripts/full-rescore-production.ps1` requires a distinct `-ConfirmProductionDeploy` when `-Deploy` is requested because full-batch approval is not production publish approval. This is release-wrapper guard/test hygiene only; it does not deploy, validate a bundle, activate a bundle, export, score, mutate public data, protected QA evidence, or locked weights.

2026-08-28 - P752 full-rescore activation confirmation guard:

Full-batch approval is not bundle activation approval. `scripts/full-rescore-production.ps1` now requires `-ConfirmActivation` before rewriting `web/data-bundle.json` unless `-SkipActivateBundle` is supplied, and the guard runs before any partitioning, scoring, export, validation, activation, or deploy work starts. This is release-wrapper guard/test hygiene only; it does not run a full batch, export, validate, activate a bundle, deploy, mutate public data, protected QA evidence, or locked weights.

2026-08-28 - P753 full OneMap wrapper confirmation guard:

Full OneMap validation wrappers must not bypass runner-level approval by self-supplying collection confirmations. `scripts/full-onemap-validation.ps1` now returns a plan-only response unless `-ConfirmFullOnemapValidation` is supplied before it creates QA output or calls collection, and `scripts/watch-full-onemap-validation.ps1` requires the same approval before creating watchdog output or restarting the runner. This is wrapper guard/test hygiene only; it does not collect OneMap data, validate a report, mutate raw caches, public data, protected QA evidence, deploy, score, export, or touch locked weights.

2026-08-28 - P754 legacy network build direct-entry guard:

`scripts/run_network_build.py` is a legacy direct network builder and must not run outside an explicit network-build approval. Direct execution now requires `--confirm-network-build` before calling `run_build()`, and import-time creation of `qa/` and `processed/` has been removed so unit-test imports do not write output directories. This is guard/test hygiene only; it does not run a network build, score, export, mutate processed artifacts, public data, protected QA evidence, or locked weights.

2026-08-28 - P755 fetch ingest module confirmation guard:

`pipeline.fetch ingest` must own the same input-refresh approval as `run.py ingest` because direct module execution can mutate `raw/` and `raw/manifest.json`. The fetch module now requires `--confirm-input-refresh` for ingest and rejects unconfirmed ingest before source config loading, while `run.py` forwards the confirmation instead of stripping it. This is guard/test hygiene only; it does not ingest, refetch, rebuild inputs, probe upstream sources, mutate raw inputs, protected QA evidence, public data, or locked weights.

2026-08-28 - P756 bus-arrivals module confirmation guard:

`pipeline.bus_arrivals collect` must own an explicit collection approval because direct module execution can call DataMall and append local bus-arrival snapshots outside the runner. The module now requires `--confirm-bus-arrivals` before output checks or fetch calls, and `run.py bus-arrivals` forwards the same confirmation instead of stripping it so the runner and module gates agree. This is guard/test hygiene only; it does not collect DataMall bus arrivals, mutate raw inputs, score, export, deploy, public data, protected QA evidence, or locked weights.

2026-08-28 - P757 bus API direct-ingest confirmation guard:

`pipeline.bus ingest` is a legacy direct DataMall bus-source ingest path that can fetch bus stops, services, and routes, write hashed raw payloads, and update `raw/manifest.json` outside `run.py`. Direct ingest now requires `--confirm-input-refresh` and rejects before source config loading if the flag is missing. This is guard/test hygiene only; it does not ingest, call DataMall, mutate raw inputs, protected QA evidence, public data, score, export, deploy, or touch locked weights.

2026-08-28 - P758 postal-universe direct-build confirmation guard:

`pipeline.postal_universe` can write new processed postal-universe parquet/summary artifacts and, with `--download-missing`, fetch source inputs. Direct execution now requires `--confirm-postal-universe` before `build_universe()` runs, while confirmed invocations still keep the existing versioned-output and no-overwrite checks. This is guard/test hygiene only; it does not build a universe, download inputs, mutate raw or processed artifacts, protected QA evidence, public data, score, export, deploy, or touch locked weights.

2026-08-28 - P759 lamp-overlay direct-build confirmation guard:

`pipeline.lamp_overlay` can write a new compact lamp-post overlay artifact directory, usually under `web/public/data/`, outside the guarded runner path. Direct execution now requires `--confirm-lamp-overlay` before calling `build_lamp_overlay_artifact()`, and `run.py lamp-overlay` forwards the same module-owned confirmation instead of stripping it. This is guard/test hygiene only; it does not build a lamp overlay, mutate public data, protected QA evidence, raw inputs, score, export, deploy, or touch locked weights.

2026-08-28 - P760 export subcommand direct-write confirmation guards:

`pipeline.export export-transit` writes transit POI artifacts, and `pipeline.export refresh-provenance` mutates bundle manifest provenance. Direct execution now requires `--confirm-export` for `export-transit` and `--confirm-refresh-provenance` for `refresh-provenance`; `run.py` forwards those module-owned confirmations instead of stripping them. This is guard/test hygiene only; it does not export, refresh provenance, mutate public data, score, deploy, protected QA evidence, or touch locked weights.

2026-08-28 - P761 Overture direct-probe confirmation guard:

`pipeline.overture_addresses` can query remote Overture Maps address data, write candidate reports/GeoJSON, and archive hashed raw parquet evidence. Direct execution now requires `--confirm-overture-addresses` after the existing no-overwrite preflight and before any remote query or evidence write. `run.py overture-addresses` forwards the same module-owned confirmation instead of stripping it. This is guard/test hygiene only; it does not query Overture, archive raw evidence, mutate public data, protected QA evidence, score, export, deploy, or touch locked weights.

2026-08-28 - P762 network-debug direct-writer confirmation guard:

`scripts.rebuild_network_debug` can write compact network debug GeoJSON outside the guarded runner path. Direct execution now requires `--confirm-network-debug` after explicit-output validation and before reading QA input or writing output, and `run.py network-debug` forwards that module-owned confirmation instead of stripping it. This is guard/test hygiene only; it does not rebuild network debug artifacts, mutate QA evidence, processed artifacts, public data, score, export, deploy, or touch locked weights.

2026-08-28 - P763 production preflight wrapper confirmation guard:

`scripts/preflight-production.ps1` is a release-path wrapper that can run static bundle validation, network QA/preflight, web dependency setup, and web tests. Because `ensure-web-deps.ps1` may run `npm ci` when required bins are missing, direct production preflight is not guaranteed zero-write. The wrapper now defaults to a plan-only response unless `-ConfirmProductionPreflight` is supplied, and `scripts/release-data-bundle.ps1` passes that confirmation after `-ConfirmProduction`. This is wrapper/test hygiene only; it does not run preflight, install dependencies, validate a bundle, run web tests, deploy, mutate public data, score, export, protected QA evidence, or locked weights.

2026-08-28 - P764 legacy DataMall probe confirmation guard:

`pipeline.probe_datamall` is a legacy direct probe that calls live LTA DataMall API and geospatial listing endpoints. Direct execution now requires `--confirm-datamall-probe` before any HTTP request, while the underlying probe helper remains importable for explicit tests or approved probes. This is guard/test hygiene only; it does not call DataMall, fetch payloads, mutate raw inputs, score, export, deploy, public data, protected QA evidence, or locked weights.

2026-08-28 - P765 legacy data.gov.sg probe confirmation guards:

Legacy helper scripts `pipeline.verify_datagov_ids`, `pipeline.inspect_datagov`, `pipeline.resolve_datagov`, and `pipeline.resolve_datagov_ids` call live data.gov.sg endpoints to inspect or resolve dataset IDs. Direct execution now requires `--confirm-datagov-probe` before any HTTP request, while the underlying helper functions remain importable for approved probes and tests. This is guard/test hygiene only; it does not call data.gov.sg, fetch payloads, mutate raw inputs, score, export, deploy, public data, protected QA evidence, or locked weights.

2026-08-29 - P766 legacy DataMall static parser confirmation guard:

`pipeline.parse_static_datamall` calls the live LTA DataMall static-data page to inspect geospatial ZIP links. Direct execution now requires `--confirm-datamall-static-parse` before the HTTP request, while the underlying parser helper remains importable for approved probes and tests. This is guard/test hygiene only; it does not call DataMall, fetch payloads, mutate raw inputs, score, export, deploy, public data, protected QA evidence, or locked weights.

2026-08-29 - P776 planning-area rank label alignment:

Planning-area rank controls remain sortable over the locked bundle's stored fields, but their labels must not imply that every stored subscore is a first-class evidence axis. Rain is now labelled as covered-walkway evidence, access remains walk-distance evidence, and bus, heat, and crossing are labelled as locked-score factors. This keeps the shipped data and locked weights unchanged while aligning the rank panel with the shelter-first, four-row presentation. This is web copy/test hygiene only; it does not score, export, rescore, mutate public data, protected QA evidence, raw or processed inputs, deploy, or touch locked weights.

2026-08-29 - P777 exposed-gap disclosure:

The score card should keep the three longest exposed gaps immediately scannable, but the remaining recorded gaps must still be inspectable because the gap list is the project's distinctive shelter evidence. Hidden shorter gaps are now placed behind a compact disclosure in the same list, preserving the existing summary and focus-on-map behavior without changing any route, score, export, public-data payload, protected evidence, or locked weights.

2026-08-29 - P778 night-lighting detail priority:

Night lighting is the second product layer after shelter exposure, while the sparse greenery proxy is supporting heat caveat material. The score-card walk-details strip now lists Night lighting before Greenery proxy so the UI hierarchy matches the product hierarchy. This is browser ordering and test coverage only; it does not alter lamp overlay data, shade geometry, route geometry, score values, exports, public data, protected evidence, deployments, or locked weights.

2026-08-29 - P779 shelter-correction workflow copy:

The map tracing workflow is a shelter-evidence correction path, not generic route preference or internal QA. The score card now exposes a `Report missing shelter` action near exposed gaps, renames tracing/copy controls around shelter correction, and records `issue: user_reported_shelter_correction` while keeping a legacy issue field for compatibility. This is browser copy/interaction and test coverage only; it does not score, export, rescore, mutate public data, protected evidence, raw or processed inputs, deploy, or touch locked weights.

2026-08-29 - P780 560234 shelter audit confirmation gate:

`scripts/audit_560234_shelter.py` is a direct historical diagnostic that reads raw, processed, and public-data bundle inputs and writes GeoJSON/Markdown audit reports. It now requires `--confirm-560234-shelter-audit` after explicit output/no-overwrite preflight and before the audit can load protected inputs. This is safety/test/evidence work only; it does not run the audit, read protected inputs beyond static code inspection, score, export, rescore, mutate public data, protected evidence, raw or processed inputs, deploy, or touch locked weights.

2026-08-29 - P781 generated-data web test timeout:

The generated-bundle geometry postal-prefix consistency test reads the large local public-data index and every derived prefix shard. On dev-host-2.example the assertion itself remains valid, but the old 15-second per-test timeout failed intermittently during full-suite runs and direct runs. The timeout for that one disk-heavy test is now 60 seconds; global Vitest timing remains unchanged. This is test-infrastructure hygiene only; it reads but does not mutate public data, and it does not score, export, rescore, ingest, rebuild inputs, deploy, or touch locked weights.

2026-08-29 - P782 Mayflower QA summary protected output roots:

`scripts/mayflower_qa_summary.py` is a historical analysis helper whose reports are useful as scratch QA artifacts, but its explicit output paths must not be able to create new files under protected evidence or public-data payload roots. The CLI now refuses outputs under `web/public/data/`, `qa/releases/`, `qa/p6_*` through `qa/p10_*`, `qa/p11/`, and `checksums.json` before active bundle discovery or input reads. Normal explicit scratch outputs remain allowed and still use non-overwriting writes. This is guard/test hygiene only; it does not run the Mayflower analysis, score, export, rescore, mutate public data, protected evidence, raw or processed inputs, deploy, or touch locked weights.

2026-08-29 - P783 shelter correction entry-point copy:

Shelter correction should be named consistently wherever the user starts it. The exposed-gap action and inactive overflow action now both say `Report missing shelter`, while the active tracing state remains `Done tracing shelter`. This is browser copy/test hygiene only; it does not score, export, rescore, mutate public data, protected evidence, raw or processed inputs, deploy, or touch locked weights.

2026-08-29 - P784 heat presentation analysis protected output roots:

`scripts/analysis/analyze_heat_presentation.py` may overwrite explicit scratch reports when requested, but overwrite cannot be allowed to target protected evidence or public-data payloads. The report writer now refuses `web/public/data/`, `qa/releases/`, `qa/p6_*` through `qa/p10_*`, `qa/p11/`, and `checksums.json` before any write, even with `overwrite=True`. The script's UI audit line references were also refreshed after later score-card copy/layout edits. This is guard/test hygiene only; it does not run the analysis, score, export, rescore, mutate public data, protected evidence, raw or processed inputs, deploy, or touch locked weights.

2026-08-29 - P785 shared analysis report output guard:

`scripts.analysis.report_io.write_new_text_report()` is the common writer for many scratch analysis helpers, so protected output refusal belongs there as well as in individual high-risk scripts. The shared writer now refuses `web/public/data/`, `qa/releases/`, `qa/p6_*` through `qa/p10_*`, `qa/p11/`, and `checksums.json` before creating parent directories or writing files. This keeps normal scratch reports available while making protected evidence and public-data payloads fail closed by default. This is guard/test hygiene only; it does not run analysis, score, export, rescore, mutate public data, protected evidence, raw or processed inputs, deploy, or touch locked weights.

2026-08-29 - P786 shared report guard refactor:

Protected analysis output-path policy should have one implementation. `scripts/mayflower_qa_summary.py` and `scripts/analysis/analyze_heat_presentation.py` now call the shared `scripts.analysis.report_io.is_protected_report_path()` helper instead of maintaining local copies of the same root and prefix checks. This is refactor/test hygiene only; it does not change report semantics, run analysis, score, export, rescore, mutate public data, protected evidence, raw or processed inputs, deploy, or touch locked weights.

2026-08-29 - P787 night-lighting detail action:

Night lighting is the second product layer after shelter exposure, so the selected-walk details should make the layer actionable where its state is described. When the night-lighting map layer is off, the walk-details strip now shows `Switch on night lighting`, wired to the existing lamp-overlay state. This is browser UI/test work only; it does not add or regenerate lamp data, score, export, rescore, mutate public data, protected evidence, raw or processed inputs, deploy, or touch locked weights.

2026-08-29 - P788 shelter correction promotion target guard:

Approved shelter-correction promotion is intentionally possible only after human review and explicit confirmation, but that confirmation must not make protected evidence or public-data payload targets writable. `scripts/promote_audited_shelter_corrections.py` now refuses protected target paths inside `promote_corrections()` before reading the draft GeoJSON or creating parent directories. This is guard/test hygiene only; it does not promote corrections, score, export, rescore, mutate public data, protected evidence, raw or processed inputs, deploy, or touch locked weights.

2026-08-29 - P789 hidden exposed-gap coordinate summary:

Hidden exposed gaps remain part of the route evidence and can still be map-focused when coordinates exist, so the collapsed shorter-gap disclosure should say how many hidden gaps carry map coordinates instead of only saying they are included in the total. This is browser copy/test/evidence work only; it does not alter route geometry, scores, exports, inputs, public data artifacts, deployments, or locked weights.

2026-08-29 - P790 active exposed-gap selected label:

Focused exposed-gap rows should expose their selected map state visibly, not only through styling and `aria-pressed`. A coordinate-backed gap now changes its action label from `Focus on map` to `Selected on map` after it is focused. This is browser copy/state/test work only; it does not alter route geometry, scores, exports, inputs, public data artifacts, deployments, or locked weights.

2026-08-29 - P791 walk comparison baseline copy:

The inline covered-walkway comparison should state what the alternate walk is higher or lower than. It now names the baseline walk in the percentage-point comparison, for example `14pp lower than sheltered walk`, while keeping the underlying route and score values unchanged. This is browser copy/test/evidence work only; it does not alter route geometry, scores, exports, inputs, public data artifacts, deployments, or locked weights.

2026-08-29 - P792 data-limits summary:

The first-card data-limits disclosure should reveal the highest-impact limitation before it is opened. Its summary now says `Data limits: frozen v1 address list`, making the June 2020 address-universe caveat visible without expanding the full evidence notes. This is browser copy/test/evidence work only; it does not alter manifests, route geometry, scores, exports, inputs, public data artifacts, deployments, or locked weights.

2026-08-29 - P793 score coverage line:

The score-availability line should read like product disclosure rather than an audit finding while still deriving every count from the manifest. It now leads with `Full locked scores`, then states the missing-full-score count and state breakdown. This is browser copy/test/evidence work only; it does not alter manifests, route geometry, scores, exports, inputs, public data artifacts, deployments, or locked weights.

2026-08-29 - P794 direct-bus fallback straight-line wording:

Direct-bus fallback displays must name the route-distance evidence as a `Straight-line bus estimate`, because the fallback is not a verified shelter-map walk to transit. The UI still says `direct bus service` where it describes the underlying service evidence and locked bus-score caveat. This is browser copy/test/evidence work only; it does not alter manifests, route geometry, scores, exports, inputs, public data artifacts, deployments, or locked weights.

2026-08-29 - P795 data-limits summary coverage:

The collapsed data-limits disclosure should expose both user-facing release limitations before expansion: the frozen v1 address list and incomplete locked-score coverage. The detailed body remains the place for source freshness, sampled address-universe gaps, OSM postcode coverage, and attribution. This is browser copy/test/evidence work only; it does not alter manifests, route geometry, scores, exports, inputs, public data artifacts, deployments, or locked weights.

2026-08-29 - P796 night-lighting layer toggle:

Night lighting is a map layer, not a locked-score factor. The layer toggle now says `Night-lighting layer off` and `Night-lighting layer on` instead of only `Night lighting off/on`, matching the surrounding source note and reducing the chance that users read the control as changing the composite. This is browser copy/test/evidence work only; it does not alter lamp data, manifests, route geometry, scores, exports, inputs, public data artifacts, deployments, or locked weights.

2026-08-29 - P797 Mayflower sample search:

The zero-input sample search should name the real place behind the postal code. The sample CTA and search value now say `Try Mayflower S560234`, preserving the existing direct postal-selection path while making the first example more concrete for a housing-location user. This is browser copy/test/evidence work only; it does not alter route geometry, scores, exports, inputs, public data artifacts, deployments, or locked weights.

2026-08-29 - P798 direct-bus fallback pending-walk metric:

Direct-bus fallback cards must not present `Extra walk: 0 m`, because that reads like a verified shortest-versus-sheltered route comparison. For direct-bus fallback only, the third summary metric now reads `Verified shelter-map walk: Pending`; normal routed records keep the existing `Extra walk` metric. This is browser copy/test/evidence work only; it does not alter route geometry, scores, exports, inputs, public data artifacts, deployments, or locked weights.

2026-08-29 - P808 P19 v2 operator status surfaces:

Operator-facing source-policy surfaces must use the current P19 v2 28 Aug 2026 public-source sample and its Overpass coverage summary, not the older P125 OSM-only status report, when consolidating postal-universe gap evidence. `p125-osm-status` remains available as a historical no-API/no-write report, but `universe-status`, README source-policy copy, and runner help now identify P19 v2 as the current surface with 25,919 valid OSM postcodes, 25,899 overlapping frozen v1, and 20 valid OSM-only postcodes. The P807 source-policy values came from `qa/p19/universe_gap_measurement_summary_v2.json`; `qa/p19/overpass_addr_postcodes_cache_v2.json` carries raw postcodes and query metadata. This is docs/status/test/evidence work only; it does not score, export, rescore, mutate public data, protected evidence, raw or processed inputs, deploy, or touch locked weights.

2026-08-29 - P809 web freshness snapshot:

The first-view data-limits freshness copy should track the latest no-write manifest-only measurement when that measurement changes operator-relevant age windows. The 2026-08-28T22:21:36Z check kept the same classification counts as the earlier 11:52 UTC snapshot, but moved bus source inputs to 1.2 days from stale and HDB Existing Building to 68.8 days into its 120-day threshold with 51.2 days until stale. Browser copy and tests now use that newer measured snapshot. This is web copy/test/evidence work only; it does not probe upstream URLs beyond the manifest-only local report, fetch sources, mutate raw or processed inputs, score, export, deploy, mutate public data, protected evidence, or touch locked weights.

2026-08-29 - P810 agent docs P19 v2 alignment:

Agent-facing operating context should match the current P19 v2 source-policy surface instead of preserving older P125 coverage numbers. `CLAUDE.md` now names the P19 v2 28 Aug 2026 public-source sample and the same run's Overpass coverage values: 25,919 valid OSM addr:postcode values, 25,899 overlapping frozen v1, and 20 valid OSM-only postcodes. `p125-osm-status` remains listed as a historical safe report command. This is docs/test/evidence work only; it does not score, export, rescore, mutate public data, protected evidence, raw or processed inputs, deploy, or touch locked weights.

2026-08-29 - P811 zero-gap evidence state:

Zero recorded exposed gaps are favorable shelter-map evidence, not absence of evidence. The score card now renders a compact `Exposed gap evidence` block for scored, non-preview, non-direct-bus-fallback walks with no recorded gaps, stating that no exposed gaps are recorded and that all recorded segments stay under covered-walkway or connector evidence. Routes with gaps keep the existing sorted gap list and map-focus actions. This is browser UI/test/evidence work only; it does not score, export, rescore, mutate route geometry, public data, protected evidence, raw or processed inputs, deploy, or touch locked weights.

2026-08-29 - P812 active exposed-gap ARIA label:

Focused exposed-gap rows should expose the same selected-map state to screen-reader users that sighted users see. The gap button accessible label now changes from `Focus on map for...` to `Selected on map for...` when that gap is focused, while `aria-pressed` remains the machine-readable state. Both visible and hidden gap buttons use the same helper. This is browser accessibility/test/evidence work only; it does not score, export, rescore, mutate route geometry, public data, protected evidence, raw or processed inputs, deploy, or touch locked weights.

2026-08-29 - P813 preview score announcement:

Clicked-transit OneMap preview walks are shelter-map evidence only, not published locked-score states. The visible preview summary already says `Locked score: Preview only`; the screen-reader announcement now says `Locked score preview only; published locked score unchanged` instead of routing through the generic unavailable published-bundle branch. This is browser accessibility/test/evidence work only; it does not score, export, rescore, mutate route geometry, public data, protected evidence, raw or processed inputs, deploy, or touch locked weights.

2026-08-29 - P814 score-card evidence announcements:

The score-card evidence region should be named consistently for assistive technology, and direct-bus fallback announcements must not imply a verified shelter-map walk. Non-empty exposed-gap lists now carry the same `Exposed gap evidence` accessible label as the zero-gap evidence state. Direct-bus fallback status text now says `Straight-line bus estimate evidence` while ordinary routed walks keep `Shelter-map walk evidence`. This is browser accessibility/test/evidence work only; it does not score, export, rescore, mutate route geometry, public data, protected evidence, raw or processed inputs, deploy, or touch locked weights.

2026-08-29 - P815 score-source hash gate:

The readiness gate must require the expected score-source hashes, not merely any source hash. A bundle with only non-score reference hashes such as `leaf_area_index` is now a provenance defect even though complete bundles may still carry that non-score reference hash as a warning. The current-bundle test fixture now includes the expected score-source hash set so positive tests exercise the same policy. This is readiness/test/evidence work only; it does not score, export, rescore, mutate route geometry, public data, protected evidence, raw or processed inputs, deploy, or touch locked weights.

2026-08-29 - P816 direct-bus selected state:

Direct-bus fallback is published fallback evidence, not a published routed shelter-map walk. The score-card screen-reader announcement now says `Published direct-bus fallback evidence selected.` for fallback records while normal routed records keep `Published shelter-map walk selected.` This is browser accessibility/test/evidence work only; it does not score, export, rescore, mutate route geometry, public data, protected evidence, raw or processed inputs, deploy, or touch locked weights.

2026-08-29 - P817 direct-bus region labels:

Direct-bus fallback source and reason regions must not be announced as shelter-map evidence regions. The score card now labels fallback source evidence as `Direct-bus fallback source evidence` and fallback reasons as `Direct-bus fallback evidence reasons`, while verified shelter-map walks keep the existing shelter labels. This is browser accessibility/test/evidence work only; it does not score, export, rescore, mutate route geometry, public data, protected evidence, raw or processed inputs, deploy, or touch locked weights.

2026-08-29 - P818 partial modern provenance readiness gate:

Readiness should fail a bundle manifest that contains only part of the modern record-level provenance schema. Legacy artifacts with no record-level digest schema can remain `legacy`, but once any scoring-fingerprint, scoring-input, or network digest-count field appears, the matching algorithm, changed/mixed flags, completeness flag, digest maps, missing-map list, and missing-record count must also be present and clean. This closes the `refresh_score_provenance_manifest()` partial-refresh shape, where digest counts could be written without the full exporter integrity signals. This is readiness/test/evidence work only; it does not run scoring, export, rescore, ingest, network builds, deployment, public-data writes, protected evidence mutation, or locked-weight changes.

2026-08-29 - P819 direct-bus fallback estimate details:

Direct-bus fallback records are straight-line fallback evidence, not verified shelter-map walks. When fallback records have exposed gaps or access connectors, the score card should say `Where the estimate is exposed`, label the details region as `Direct-bus fallback details`, and describe the connector as joining the straight-line bus estimate. Verified shelter-map walks keep `Where the walk is exposed` and `Walk details`. This is browser copy/accessibility/test/evidence work only; it does not score, export, rescore, mutate route geometry, public data, protected evidence, raw or processed inputs, deploy, or touch locked weights.

2026-08-29 - P820 network report runner classification:

`network-qa` and `network-preflight` are callable through `run.py` and should be classified in the operator-facing safe-report surface rather than left unlisted. `network-qa` validates existing conflation QA/debug artifacts and writes no repo files. `network-preflight` reads and hashes existing manifest/raw/processed/QA artifacts, may inspect geometry, and writes no repo files or network artifacts; geometry inspection can still be heavier than simple manifest checks, so operators should use `--skip-geometry-inspection` when they only need the hash/readiness report. This is docs/help/test/evidence work only; it does not run network QA/preflight, score, export, rescore, ingest, build networks, mutate inputs, public data, protected evidence, deploy, or touch locked weights.

2026-08-29 - P821 graph-disconnected transit-stop copy:

The graph-disconnected no-transit state should name concrete user-facing transit stops or exits, not generic "transit targets". This is browser copy/test/evidence work only; it does not score, export, rescore, mutate route geometry, public data, protected evidence, raw or processed inputs, deploy, or touch locked weights.

2026-08-29 - P822 retryable night-lighting manifest load:

The night-lighting map layer should cache a valid `lamp_posts_v1` manifest, but a transient failed manifest fetch should remain retryable on later layer updates instead of pinning the overlay unavailable until page reload. This is browser resilience/test/evidence work only; it does not modify lamp tiles, public data, inputs, scoring, exports, deployment, protected evidence, or locked weights.

2026-08-29 - P823 night-lighting pre-load claim:

The persistent title-card night-lighting note should not hardcode the exact lamp-post count or source date before the browser has loaded the runtime overlay artifact. The note now says LTA lamp-post locations load from the published night-lighting artifact, while exact count/date evidence stays in README/readiness surfaces that validate the artifact. This is browser copy/test/evidence work only; it does not modify lamp tiles, public data, inputs, scoring, exports, deployment, protected evidence, or locked weights.

2026-08-29 - P824 transit picker stop-or-exit wording:

The nearby transit picker is a user-facing selector over bus stops and MRT/LRT exits, not an internal "target" object. Its visible heading, group labels, reset action, straight-line comparison note, map summary, preview status, and selected-stop live status now say "transit stops and exits", "stop or exit", or "auto-picked stop or exit" while internal prop names remain unchanged. This is browser copy and accessibility-label work only; it does not alter candidate derivation, selected transit IDs, route geometry, scoring, exports, inputs, public data, deployment, or locked weights.

2026-08-29 - P825 section 10 stop-or-exit reference:

The implemented Section 10 presentation reference should use the same stop-or-exit vocabulary as the shipped transit picker. It now writes the walk-to-transit row as `{sheltered_m} to {stop_or_exit}` and describes the destination as a chosen MRT/LRT exit or bus stop, avoiding the internal `{transit_target}` placeholder. This is tracked documentation and test work only; it does not alter browser rendering, route geometry, scoring, exports, inputs, public data, deployment, or locked weights.

2026-08-29 - P826 browser-smoke transit selector:

The browser smoke launch script must query the same transit mode selector that the app renders. After P824 renamed the segmented control to `Transit stop or exit type`, the smoke script still queried `[aria-label="Transit target"] button`, so launch checks using `--transit-mode` could fail before testing the actual product state. The smoke script now uses `[aria-label="Transit stop or exit type"] button`, with deployment-test coverage guarding against the stale selector. This is launch QA script/test work only; it does not alter browser rendering, route geometry, scoring, exports, inputs, public data, deployment, or locked weights.

2026-08-29 - P827 selected stop-or-exit copy:

The selected custom-transit badge and live-region status should name the concrete destination as an MRT/LRT exit or bus stop. This keeps the copy inclusive of rail exits and bus stops without reverting to the internal `transit target` term. This is browser copy/accessibility/test/evidence work only; it does not alter transit selection, preview routing, route geometry, scoring, exports, inputs, public data, deployment, or locked weights.

2026-08-29 - P828 clicked preview destination copy:

The preview-only caveat should use the same concrete destination language as the selected custom-transit badge. It now says the clicked MRT/LRT exit or bus stop has shelter-map evidence, instead of the generic clicked stop-or-exit wording. This is browser copy/accessibility/test/evidence work only; it does not alter transit selection, preview routing, route geometry, scoring, exports, inputs, public data, deployment, or locked weights.

2026-08-29 - P829 destination-loaded announcement:

The score-card screen-reader fallback for a missing station name should say `MRT/LRT exit or bus stop loaded`, matching the concrete destination language used for selected and clicked transit destinations. The visible no-transit state keeps `No transit stop or exit loaded` because that state describes an unavailable destination, not a chosen one. This is browser accessibility copy/test/evidence work only; it does not alter transit selection, preview routing, route geometry, scoring, exports, inputs, public data, deployment, or locked weights.

2026-08-29 - P830 freshness manifest policy gaps:

Any source key present in `raw/manifest.json` but missing from `pipeline/config/sources.yaml` should be treated as a freshness policy gap, reported as `unknown_policy` by both `run.py check --freshness-only` and production readiness. The current manifest has no such gap, but future hand-copied or legacy manifest entries must be visible instead of silently omitted. Selected-source freshness checks continue to report only the requested configured source. This is source-policy reporting/test/evidence work only; it does not alter source inputs, scoring, exports, public data, deployment, or locked weights.

2026-08-29 - P831 readiness stale-source warning order:

Production-readiness warning text should order stale source names by the same days-past-stale severity used by the structured `stale_sources` field and `most_overdue_stale_source`. The warning now starts with the most overdue stale source instead of source-key order, so the human-facing gate summary agrees with the machine-readable release-planning fields. This is readiness reporting/test/evidence work only; it does not alter source inputs, scoring, exports, public data, deployment, or locked weights.

2026-08-29 - P832 browser stale-source detail order:

The browser's `Source freshness detail` disclosure should use the same stale-source severity order as production readiness. The copy now states that stale sources are ordered by days past threshold and starts with Planning Area Boundaries, NParks Tracks, and NParks Heritage Road Green Buffers before the less-overdue transport and greenery references. This is browser copy/test/evidence work only; it does not alter source inputs, scoring, exports, public data, deployment, or locked weights.

2026-08-29 - P833 CLI stale-source summary order:

The `run.py check --freshness-only` grouped stale-source summary should use the same days-past-stale severity order as production readiness and browser freshness detail. Individual source lines still print in configured source order, but the action-oriented `Stale sources:` summary now starts with the most overdue source. This is CLI reporting/test/evidence work only; it does not alter source inputs, scoring, exports, public data, deployment, or locked weights.

2026-08-29 - P834 DataMall discovery policy alignment:

The structured `datamall_geospatial_discovery` policy used by batch-plan and production readiness should follow the latest tracked discovery-only evidence, not the superseded 21 Aug 2026 drift result. P682/P683/P750 recorded a 28 Aug 2026 safe discovery-only check where Covered Linkway, Pedestrian Overhead Bridge / Underpass, and Traffic Signals all matched frozen v1; stale payload ages still require a new numbered input version before refresh. This is source-policy reporting/test/evidence work only; it does not call DataMall, fetch payloads, mutate raw or processed inputs, score, export, public data, deployment, or locked weights.

2026-08-29 - P835 DataMall discovery operator surfaces:

Agent-facing docs and source notes should not preserve only the generic or superseded DataMall discovery wording after the structured policy was aligned to P682/P683/P750. `CLAUDE.md` and the Covered Linkway / bridge-underpass source notes now state that the 28 Aug 2026 discovery-only check matched frozen v1 after authenticated fallback, while still preserving the new-numbered-input-version rule for stale payload ages or future changed discovery URLs. `tests/test_fetch.py` also covers the matched-all discovery-report path so the current shape is guarded directly, not only through README/web copy. This is docs/config/test/evidence work only; it does not call DataMall, fetch payloads, mutate raw or processed inputs, score, export, public data, deployment, or locked weights.

2026-08-29 - P836 P19 v2 policy paths:

The structured P19 recent-public-source gap policy should name the versioned v2 evidence files that produced its current measurement. `RECENT_PUBLIC_SOURCE_GAP_SAMPLE` already reported the P19 v2 28 Aug 2026 sample, but still pointed `summary_path` and `detail_path` at the older unversioned P19 files. Batch-plan and production-readiness policy now point to `qa/p19/universe_gap_measurement_summary_v2.json` and `qa/p19/universe_gap_measurement_detail_v2.json`, matching `p19-gap-status` and P803/P808 evidence. This is source-policy metadata/test/evidence work only; it does not read or mutate P19 payload files, call APIs, score, export, public data, deployment, or locked weights.

2026-08-29 - P837 P19 dynamic currentness:

The P19 v2 measurement facts remain a durable recorded policy object, but `fresh_for_current_gap_sizing` is time-sensitive and must be derived from the read-only P19 cache status at report time. Batch-plan and production readiness now overlay the P19 currentness block from the same `p19-gap-status` machinery that operators use, so the reports stop treating the 28 Aug sample as fresh after its 7-day window expires. This is source-policy reporting/test/evidence work only; it does not call APIs, mutate P19 payload files, score, export, public data, deployment, or locked weights.

2026-08-29 - P838 browser P19 currentness copy:

Browser and README P19 copy should not embed an expiring `current until 4 Sep 2026` claim. The product-facing data-limits text now says the P19 v2 result is sampled evidence, not a measured full-universe gap or approval to promote v2; README directs operators to `uv run python run.py p19-gap-status` for live currentness under the 7-day sample policy. This is browser/README copy/test/evidence work only; it does not call APIs, mutate P19 payload files, score, export, public data, deployment, or locked weights.

2026-08-29 - P839 P19 base policy currentness:

The base `RECENT_PUBLIC_SOURCE_GAP_SAMPLE` literal must not itself claim that the P19 v2 sample is fresh, because that truth expires with time. The literal now records `runtime_status_required` and defaults `fresh_for_current_gap_sizing` to false; report callers use `recent_public_source_gap_sample_policy()` to overlay the live read-only P19 cache status when currentness is needed. This is source-policy reporting/test/evidence work only; it does not call APIs, mutate P19 payload files, score, export, public data, deployment, or locked weights.

2026-08-29 - P840 browser source-freshness snapshot copy:

Browser source-freshness detail should not describe dated days-to-stale values as live freshness. The copy now says that Bus Stops, Bus Services, Bus Routes, and HDB Existing Building had those statuses at the 28 Aug 2026 manifest-only check, and directs operators to the zero-mutation source-age check for live days-to-stale numbers before release work. This is browser copy/test/evidence work only; it does not call APIs, mutate inputs, score, export, public data, deployment, protected evidence, or locked weights.

2026-08-29 - P841 browser freshness user copy:

Browser data-limit copy should not expose internal release-operator phrasing. After P840 removed live-sounding days-to-stale values, the browser now says freshness may have changed since the 28 Aug 2026 snapshot and that source refreshes use new versioned inputs instead of changing the frozen v1 bundle in place. README remains the operator surface for the exact zero-mutation status command. This is browser copy/test/evidence work only; it does not call APIs, mutate inputs, score, export, public data, deployment, protected evidence, or locked weights.

2026-08-29 - P842 browser source-age summary:

The browser's dated freshness summary should lead with `Source-age snapshot`, not `Data freshness`, because the values are from the 28 Aug 2026 manifest-only check and are not live upstream status. The copy now says `11 sources were current` at that snapshot and keeps the no-upstream-probe caveat. This is browser copy/test/evidence work only; it does not call APIs, mutate inputs, score, export, public data, deployment, protected evidence, or locked weights.

2026-08-29 - P843 data-limits score coverage summary:

The collapsed browser Data limits summary should name the scale of missing full locked scores, not only say `incomplete locked scores`. It now says roughly 1 in 4 records lack full locked scores, while the separate manifest-derived coverage line still provides exact counts after the manifest loads. This is browser copy/test/evidence work only; it does not call APIs, mutate inputs, score, export, public data, deployment, protected evidence, or locked weights.

2026-08-29 - P844 browser source-inventory copy:

Browser data-limit copy should not expose repository filenames or administrative source keys when a user is trying to understand product evidence limits. The source-freshness detail now describes the source inventory by user-facing evidence categories while preserving the June 2020 OneMap-derived postal-universe seed and stale-source ordering. This is browser copy/test/evidence work only; it does not call APIs, mutate inputs, score, export, public data, deployment, protected evidence, or locked weights.

2026-08-29 - P845 night-lighting layer copy:

Browser night-lighting copy should name the visible map layer instead of the internal artifact concept. The title-card note now says LTA lamp-post locations load from the published lamp-post layer while preserving the caveat that night lighting is a map layer only and not part of the locked score. This is browser copy/test/evidence work only; it does not call APIs, mutate inputs, score, export, public data, deployment, protected evidence, or locked weights.

2026-08-29 - P846 shelter-source listing copy:

Browser source-freshness detail should describe dated LTA source checks without exposing DataMall discovery URL mechanics. Covered Linkway copy now says a 28 Aug 2026 source-listing check found the covered-linkway, bridge/underpass, and traffic-signal listings still matched frozen v1, while preserving the quarterly threshold and new-numbered-input-version refresh rule. This is browser copy/test/evidence work only; it does not call APIs, mutate inputs, score, export, public data, deployment, protected evidence, or locked weights.

2026-08-29 - P847 browser source-age check wording:

Browser source-age copy should express the limitation as a product fact, not as manifest/probe mechanics. The summary now says the 28 Aug 2026 source-age snapshot was not a live source refresh, and the detail calls it a source-age check rather than a manifest-only check. This is browser copy/test/evidence work only; it does not call APIs, mutate inputs, score, export, public data, deployment, protected evidence, or locked weights.

2026-08-29 - P848 first-card data date wording:

The first-card data date should name published data rather than bundle-generation mechanics. The line now says `Shelter-map evidence as of ...; published data built ...`, preserving both manifest-derived dates while keeping implementation terminology out of the primary UI. This is browser copy/test/evidence work only; it does not call APIs, mutate inputs, score, export, public data, deployment, protected evidence, or locked weights.

2026-08-29 - P849 published shelter-map data copy:

Browser-visible empty states, preview caveats, and unavailable-score messages should call the release surface published shelter-map data rather than a published shelter-map bundle. Internal code and tests may still use bundle for packaged data artifacts, but product copy now frames the limitation as data coverage. This is browser copy/test/evidence work only; it does not call APIs, mutate inputs, score, export, public data, deployment, protected evidence, or locked weights.

2026-08-29 - P850 data-limits June 2020 summary:

The collapsed Data limits summary should expose the user-relevant address age rather than internal v1 versioning. It now says `Data limits: June 2020 addresses; roughly 1 in 4 lack full locked scores`, while the expanded disclosure still states that the address universe is frozen v1 from a June 2020 OneMap-derived postal scrape. This is browser copy/test/evidence work only; it does not call APIs, mutate inputs, score, export, public data, deployment, protected evidence, or locked weights.

2026-08-29 - P851 footer walk-evidence wording:

The browser footer should close with the product object, not provenance framing. It now says `Walk evidence: covered-walkway ratio and exposed gaps, plus the night-lighting map layer`, removing the `Source-derived` prefix while preserving the same evidence claim. This is browser copy/test/evidence work only; it does not call APIs, mutate inputs, score, export, public data, deployment, protected evidence, or locked weights.

2026-08-29 - P852 expanded data-limits terminology:

Expanded browser data-limit copy should keep the versioning and stale-source caveats without leaking implementation terms. The source-age detail now says source refreshes do not change frozen v1 data in place, names the June 2020 OneMap-derived address seed instead of a postal-universe seed, and says stale source data requires a new numbered input version instead of stale payload ages. This is browser copy/test/evidence work only; it does not call APIs, mutate inputs, score, export, public data, deployment, protected evidence, or locked weights.

2026-08-29 - P853 MCST address-warning copy:

Browser recent-source caveats should describe unconfirmed MCST rows as address candidates and address-quality warnings rather than proxy rows and source-quality evidence. This keeps the P19 sample limitation visible while using wording that a home-search user can understand. This is browser copy/test/evidence work only; it does not call APIs, mutate inputs, score, export, public data, deployment, protected evidence, or locked weights.

2026-08-29 - P854 HDB missing-address caveat copy:

Postal-specific recent-source caveats should say the six confirmed HDB rows are missing from the June 2020 address list rather than missing from frozen v1. Versioning remains in the Data limits disclosure, while search-result copy uses the user's actual question: whether the address is in the published shelter-map data. This is browser copy/test/evidence work only; it does not call APIs, mutate inputs, score, export, public data, deployment, protected evidence, or locked weights.

2026-08-29 - P855 nearby-greenery route detail copy:

Browser route details should label the inspectable heat supporting signal as nearby greenery rather than greenery proxy. The heat limitation still says heat proxy and not measured temperature, but the row label now names what the user sees near the walk instead of the modelling role. This is browser copy/test/evidence work only; it does not call APIs, mutate inputs, score, export, public data, deployment, protected evidence, or locked weights.

2026-08-29 - P856 address-list UI terminology:

Browser data-limit and unavailable-address copy should say June 2020 address list instead of address universe, except where frozen v1 is kept as the version label inside the Data limits body. OpenStreetMap attribution now says it is not the address registry. This preserves the audit fact while using language a home-search user can understand. This is browser copy/test/evidence work only; it does not call APIs, mutate inputs, score, export, public data, deployment, protected evidence, or locked weights.

2026-08-29 - P857 recent-source sample labels:

Postal-specific missing-address caveats should label the parenthesized source as a public-source sample rather than geocoded rows or proxy rows. The underlying P19 caveat remains unchanged, but the browser label now explains what kind of evidence the user is seeing. This is browser copy/test/evidence work only; it does not call APIs, mutate inputs, score, export, public data, deployment, protected evidence, or locked weights.

2026-08-29 - P858 missing score-factor copy:

Browser locked-score caveats should say missing score factors instead of locked score inputs. The scoring rule is unchanged: missing factors still count as zero in the locked formula, but the displayed wording now describes the limitation in terms a home-search user can understand. This is browser copy/test/evidence work only; it does not call APIs, mutate inputs, score, export, public data, deployment, protected evidence, or locked weights.

2026-08-29 - P859 no-score badge value:

When no full locked score is available, the browser badge should show Walk evidence as the value instead of Published data. That keeps the absent score secondary while pointing the user to the useful inspected artifact still available in the card. This is browser copy/test/evidence work only; it does not call APIs, mutate inputs, score, export, public data, deployment, protected evidence, or locked weights.

2026-08-29 - P875 address-limit copy:

The expanded Data limits address line should lead with the user-facing limitation rather than the internal frozen-v1 label. It now says the address list comes from a June 2020 OneMap-derived postal scrape and that newer developments may be missing. The frozen-v1/versioned-refresh policy remains elsewhere in the disclosure and operational docs. This is browser copy/test/evidence work only; it does not alter manifests, inputs, public data, exports, scoring, deployment, or locked weights.

2026-08-29 - P876 data-limit audit-term copy:

The browser Data limits detail should not require users to understand audit terms such as full-universe gap, frozen postals, frozen v1, promote v2, or numbered input versions. The copy now describes the same evidence as a sampled missing-address signal, June 2020 address-list overlap, published data freshness, and dated input versions. Operator-facing versioning remains in README, source policy, and evidence files. This is browser copy/test/evidence work only; it does not alter manifests, inputs, public data, exports, scoring, deployment, or locked weights.

2026-08-29 - P877 planning-area comparison wording:

The planning-area panel should describe itself as comparison rather than ranks. Numeric ordering still appears inside the opened list, but the button, lazy-load helper, and live status now say planning-area comparison so the control matches the product task: compare nearby records without making ranking the headline. This is browser copy/test/evidence work only; it does not alter ranking logic, scoring, exports, inputs, public data, deployment, or locked weights.

2026-08-29 - P878 mobile exposed-gap action layout:

Exposed-gap rows should remain legible on narrow screens because those gaps are the product's strongest inspectable artifact. Mobile CSS now keeps the gap distance and description in two columns and lets the map action wrap below the description instead of forcing a third column beside coordinate text. This is responsive CSS/test/evidence work only; it does not alter scoring, exports, inputs, public data, deployment, or locked weights.

2026-08-29 - P879 night-lighting layer control copy:

The top map-layer control should read as a user action and map-evidence layer, not as a source or implementation status. The off state now says `Show night-lighting layer`, the active state says `Night-lighting layer shown`, and the note describes LTA lamp-post locations as map evidence outside the locked score. This is browser copy/test/evidence work only; it does not alter scoring, exports, inputs, public data, deployment, or locked weights.

2026-08-29 - P880 sorting-only score badge:

The numeric 0-to-100 composite remains visible but should not read as the primary product object. The header badge now says `Sorting-only score` when a full locked score exists, matching the breakdown row and keeping covered-walkway ratio and exposed gaps as the main evidence. This is browser copy/test/evidence work only; it does not alter scoring, exports, inputs, public data, deployment, or locked weights.

2026-08-29 - P881 sorting-only score announcement:

The screen-reader live status should match the visual score hierarchy. Scored records now announce `Sorting-only score ...` after shelter-map walk evidence, while clicked-stop previews still say `Locked score preview only; published locked score unchanged` to explain that preview walks do not alter published locked scores. This is browser accessibility copy/test/evidence work only; it does not alter scoring, exports, inputs, public data, deployment, or locked weights.

2026-08-29 - P882 zero exposed-gap walk wording:

The no-exposed-gap state should describe the selected walk, not the UI display. It now says all recorded segments for the selected sheltered or shortest walk stay under covered-walkway or connector evidence. This is browser copy/test/evidence work only; it does not alter scoring, exports, inputs, public data, deployment, or locked weights.

2026-08-29 - P883 heat-estimate shelter note:

The shelter-exposure row and Section 10 reference should not describe the current heat term as heat comfort. They now say rain shelter and the heat estimate share mostly the same covered-walkway evidence, keeping the limitation aligned with the UI's `not measured temperature` caveat. This is browser copy/test/evidence work only; it does not alter scoring, exports, inputs, public data, deployment, or locked weights.

2026-08-29 - P884 address-list score availability denominator:

The full-score availability line should name its denominator as the June 2020 address-list records, not generic records. This keeps the roughly-quarter missing-score disclosure tied to the frozen address list instead of implying coverage of every current Singapore address. This is browser copy/test/evidence work only; it does not alter scoring, exports, inputs, public data, deployment, or locked weights.

2026-08-29 - P885 address-list missing-score count:

The full-score availability line should also name the missing-score count as address-list records, not generic records. The count is `29,286 address-list records`, derived from the same June 2020 address-list denominator as the `95,157 of 124,443` complete-score count. This is browser copy/test/evidence work only; it does not alter scoring, exports, inputs, public data, deployment, or locked weights.

2026-08-29 - P886 missing-score copy regression pin:

The browser copy tests should pin the missing-score count's address-list denominator, not only the complete-score denominator. A source-level assertion now checks the formatter still contains `address-list records (${pctText})`, so future copy edits cannot silently fall back to generic `records` for the missing-score count. This is test/evidence work only; it does not alter scoring, exports, inputs, public data, deployment, or locked weights.

2026-08-29 - P887 planning-area address comparison copy:

The browser planning-area comparison panel should speak in home-search terms rather than internal record terms. The panel now says `Compare nearby addresses`, and its empty/status copy says planning-area addresses instead of planning-area records. The ranking logic and locked score are unchanged. This is browser copy/test/evidence work only; it does not alter scoring, exports, inputs, public data, deployment, or locked weights.

2026-08-29 - P888 no-transit bus caveat address copy:

The no-transit bus-support caveat should describe addresses outside the locked 1.2 km transit range, not records outside it. The locked cutoff and zero-factor scoring rule remain visible, but the wording now matches the home-search object a user understands. This is browser copy/test/evidence work only; it does not alter scoring, exports, inputs, public data, deployment, or locked weights.

2026-08-29 - P889 comparison-helper address copy:

The opened planning-area comparison helper should match the address-facing heading. It now describes nearby-address comparison for the selected evidence or locked-score row, rather than a planning-area detail view. This is browser copy/test/evidence work only; it does not alter ranking logic, scoring, exports, inputs, public data, deployment, or locked weights.

2026-08-29 - P890 MCST listed-postal caveat:

Postal-specific MCST caveats should describe the suspect value as the listed postal, not the recorded postal. `Listed postal` reads as source-listing language and keeps the warning understandable: OneMap did not confirm that listed address candidate as a missing address. This is browser copy/test/evidence work only; it does not alter scoring, exports, inputs, public data, deployment, or locked weights.

2026-08-29 - P891 exposed-gap map-location copy:

When an exposed gap cannot be focused on the map, the UI should say no map location is available rather than no map coordinates are recorded. The stored coordinates remain the underlying evidence, but the browser copy now speaks in terms of the user's action: whether the exposed gap can be located on the map. This is browser copy/test/evidence work only; it does not alter scoring, exports, inputs, public data, deployment, or locked weights.

2026-08-29 - P892 partial-score row copy:

Partial locked-score copy should refer to unavailable locked-score rows instead of missing score factors. The scoring behavior is unchanged: missing terms still count as zero in the locked rule, but the browser wording now points to the displayed rows a user can see. This is browser copy/test/evidence work only; it does not alter scoring, exports, inputs, public data, deployment, or locked weights.

2026-08-29 - P893 exposed-gap listed/mapped copy:

Exposed-gap copy should use listed and mapped language instead of recorded storage language. Zero-gap states now say no exposed gaps are listed, and the coverage confirmation says all mapped segments stay under covered-walkway or connector evidence. This is browser copy/test/evidence work only; it does not alter scoring, exports, inputs, public data, deployment, or locked weights.

2026-08-29 - P894 OneMap no-match copy:

Search empty-state copy should describe the user's outcome as no OneMap match, not no OneMap address result. The recovery action remains the same: try a 6-digit postal code, with the June 2020 address-list caveat still visible. This is browser copy/test/evidence work only; it does not alter scoring, exports, inputs, public data, deployment, or locked weights.

2026-08-29 - P895 transit stop-or-exit first-view copy:

The first-view promise should name the destination class users can inspect: a transit stop or exit. `Walk to transit` was too abstract now that the map and picker consistently distinguish MRT/LRT exits and bus stops. This is browser copy/test/evidence work only; it does not alter scoring, exports, inputs, public data, deployment, or locked weights.

2026-08-29 - P896 walk-to-stop-or-exit row label:

The four-row presentation should use the same destination vocabulary as the first-view promise. The access row now says `Walk to stop or exit` while retaining `35% locked walk-to-transit` as the scoring-term meta, so the product label is user-facing and the locked rule remains explicit. This is browser copy/test/evidence work only; it does not alter scoring, exports, inputs, public data, deployment, or locked weights.

2026-08-29 - P897 best-transit stop-or-exit label:

The default all-transit view should render the access destination as `transit stop or exit`, not abstract `transit`. Bus-only and MRT/LRT-only modes keep their specific labels, while the all-transit route notes and measured reasons now match the first-view and row-label vocabulary. This is browser copy/test/evidence work only; it does not alter scoring, exports, inputs, public data, deployment, or locked weights.

2026-08-29 - P898 access reason stop-or-exit copy:

Access reason copy should use the same user-facing destination vocabulary as the access row. The low/high descriptors now say `Longer walk to stop or exit` and `Short walk to stop or exit`, keeping reason chips aligned with the four-row presentation. This is browser copy/test/evidence work only; it does not alter scoring, exports, inputs, public data, deployment, or locked weights.

2026-08-29 - P899 unnamed transit fallback copy:

When a scored walk lacks a named best node, the browser should say the transit stop or exit is not named rather than not loaded. The route evidence can still exist; the missing part is display metadata, not necessarily the walk. This is browser copy/test/evidence work only; it does not alter scoring, exports, inputs, public data, deployment, or locked weights.

2026-08-29 - P900 stop/exit access source label:

Shelter-source evidence should label destination connector segments as `Stop/exit access walk` instead of `Transit access walk`. The underlying source-layer key is unchanged; only the browser-facing source label moves to the same stop-or-exit vocabulary as the first-view, access row, and route notes. This is browser copy/test/evidence work only; it does not alter scoring, exports, inputs, public data, deployment, or locked weights.

2026-08-29 - P901 search button busy copy:

The first-view search submit button should say `Searching` while a OneMap/address-list lookup is running, not generic `Loading`. This makes the busy state describe the user's action and keeps loading terminology out of the primary search control. This is browser copy/test/evidence work only; it does not alter scoring, exports, inputs, public data, deployment, or locked weights.

2026-08-29 - P902 shelter-map panel ready announcement:

Screen-reader live status should say the shelter-map panel is ready instead of loaded. The word loaded describes implementation timing, while ready describes the user-facing state after the selected address, walk evidence, score row, and route mode are available. Browser-smoke telemetry keys remain unchanged. This is browser copy/test/evidence work only; it does not alter scoring, exports, inputs, public data, deployment, or locked weights.

2026-08-29 - P903 planning-area loading comparison copy:

Planning-area loading text should say it is loading a comparison, not ranks, for evidence and locked-score row views. The list may be ordered internally, but the user-facing panel is a nearby-address comparison surface. This is browser copy/test/evidence work only; it does not alter scoring, exports, inputs, public data, deployment, or locked weights.

2026-08-29 - P904 preview badge published shelter-map data:

Live OneMap preview route badges should say `Not in published shelter-map data` instead of generic `Not in published data`. The preview can show shelter-map evidence, but it is not part of the frozen published shelter-map dataset or locked score. This is browser copy/test/evidence work only; it does not alter scoring, exports, inputs, public data, deployment, or locked weights.

2026-08-29 - P905 date fallback copy:

Date fallback copy should say `Date unavailable` instead of bare `Unavailable` in the title-card source/evidence date line. Numeric score and row-value fallbacks remain unchanged. This is browser copy/test/evidence work only; it does not alter scoring, exports, inputs, public data, deployment, or locked weights.

2026-08-29 - P906 OneMap missing-postal error copy:

When a selected OneMap match has no 6-digit postal code, the error should give the user a recovery path instead of saying the result has no usable postal code. The copy now asks the user to choose another match or enter the postal code directly. This is browser copy/test/evidence work only; it does not alter scoring, exports, inputs, public data, deployment, or locked weights.

2026-08-29 - P907 OneMap busy error copy:

When OneMap rate-limits address search, the error should preserve a direct fallback path: try again in a moment, or enter a 6-digit postal code. This keeps the primary postal-code workflow available even when address search is busy. This is browser copy/test/evidence work only; it does not alter scoring, exports, inputs, public data, deployment, or locked weights.

2026-08-29 - P908 OneMap failed-search recovery copy:

Generic OneMap address-search failure copy should give a recovery path instead of only saying the request failed. The fallback now tells users to try a 6-digit postal code or search again. This is browser copy/test/evidence work only; it does not alter scoring, exports, inputs, public data, deployment, or locked weights.

2026-08-29 - P909 sample-search prompt copy:

The sample-search prompt should say `Try a known address?` instead of generic `Need a quick look?`. The Mayflower example is a known address/postal path that helps users see shelter-map evidence immediately, so the prompt should name that role. This is browser copy/test/evidence work only; it does not alter scoring, exports, inputs, public data, deployment, or locked weights.

2026-08-29 - P910 OneMap no-results recovery copy:

No-results copy should offer both recovery paths: another address spelling or a direct 6-digit postal code. The old message only suggested a postal code, even though the user can also refine the OneMap address search. This is browser copy/test/evidence work only; it does not alter scoring, exports, inputs, public data, deployment, or locked weights.

2026-08-29 - P911 disconnected-walk copy:

Graph-disconnected transit copy should describe the current published-data limitation, not imply that the walk is merely pending. The short reason now says `No connected shelter-map walk`, and the longer note says transit stops or exits exist but no connected shelter-map walk is published for the postal. This is browser copy/test/evidence work only; it does not alter scoring, exports, inputs, public data, deployment, or locked weights.

2026-08-29 - P912 direct-bus fallback published-walk copy:

Direct-bus fallback copy should say there is no published shelter-map walk instead of saying the walk is pending. The fallback evidence is a straight-line bus-service estimate, not a queued shelter-map route. This is browser copy/test/evidence work only; it does not alter scoring, exports, inputs, public data, deployment, or locked weights.

2026-08-29 - P913 locked transit range copy:

No-transit range copy should describe the locked 1.2 km boundary in active, published-evidence terms. The UI now says no MRT/LRT exit or bus stop qualifies within the locked range, and mode-specific notes say no published shelter-map walk qualifies within that boundary. This is browser copy/test/evidence work only; it does not alter scoring, exports, inputs, public data, deployment, or locked weights.

2026-08-29 - P914 far shelter-map walk copy:

When a connected shelter-map walk exists beyond the locked 1.2 km scoring range, the note should say the closest published connected walk is about that far away. This avoids passive `found` wording while keeping the boundary explicit. This is browser copy/test/evidence work only; it does not alter scoring, exports, inputs, public data, deployment, or locked weights.

2026-08-29 - P915 bus-support caveat copy:

Bus-support caveats should describe what the published shelter-map walk shows, not a proof process. The UI and Section 10 reference now say the walk does not show access to an official LTA bus stop, and the direct-bus fallback caveat says nearby direct bus service evidence is not connected to a verified shelter-map walk. This is browser copy/test/evidence work only; it does not alter scoring, exports, inputs, public data, deployment, or locked weights.

2026-08-29 - P916 not-yet-scored published-data copy:

The `NOT_YET_SCORED` note should not imply that scoring is queued or pending. The UI now says the June 2020 address-list postal is present, but the published shelter-map data does not include a full locked score for it. This is browser copy/test/evidence work only; it does not alter scoring, exports, inputs, public data, deployment, or locked weights.

2026-08-29 - P917 live-preview published-data copy:

Live OneMap preview copy should say the clicked stop or exit is outside the published shelter-map data, not `not part of ... yet`. A preview route is a live lookup outside the frozen data, not a promise that the address will later be included. This is browser copy/test/evidence work only; it does not alter scoring, exports, inputs, public data, deployment, or locked weights.

2026-08-29 - P918 locked-score availability bucket copy:

The locked-score availability disclosure should not label `NOT_YET_SCORED` records as `awaiting scoring`, because that implies a queued pipeline state. The formatter now labels that bucket as records `without published locked scores`, and README uses the same static published-data boundary. This is browser/docs copy and test work only; it does not alter scoring, exports, inputs, public data, deployment, or locked weights.

2026-08-29 - P919 unavailable access-row copy:

The access display row already says `Walk to stop or exit`, so its unavailable-state meta should not fall back to the older abstract `Walk-to-transit score unavailable` label. The unavailable meta now says `Stop/exit walk score unavailable`, while complete scored rows keep the locked scoring term `35% locked walk-to-transit`. This is browser copy/test/evidence work only; it does not alter scoring, exports, inputs, public data, deployment, or locked weights.

2026-08-29 - P920 missing walk reason copy:

Generic missing-path reason chips should say `No published shelter-map walk` instead of `Shelter-map evidence unavailable`. The former tells the user what is absent from the frozen published data; the latter is broader and less actionable. Detailed row meta remains `Shelter-map walk unavailable` where it describes the unavailable measurement. This is browser copy/test/evidence work only; it does not alter scoring, exports, inputs, public data, deployment, or locked weights.

2026-08-29 - P921 shelter announcement missing-walk copy:

The screen-reader shelter evidence fallback should name the published-data absence instead of saying `Shelter-map walk evidence unavailable.` The default no-evidence announcement now says `No published shelter-map walk evidence.`, while custom evidence labels still use the generic unavailable fallback. This is browser accessibility copy/test/evidence work only; it does not alter scoring, exports, inputs, public data, deployment, or locked weights.

2026-08-29 - P922 not-yet-scored evidence reason copy:

The `NOT_YET_SCORED` reason chip should avoid implying a queued partial-evidence state. The UI now says `Some shelter-map evidence may still be available`, which keeps the published-data boundary clear without promising that every record lacking a full locked score has inspectable walk evidence. This is browser copy/test/evidence work only; it does not alter scoring, exports, inputs, public data, deployment, or locked weights.

2026-08-29 - P923 partial-score inspectable evidence copy:

The partial locked-score note should describe what the user can do with remaining evidence, not whether the evidence is merely present in data. The UI now says `some shelter-map evidence may still be inspectable`, while preserving the locked-rule caveat that unavailable locked-score rows count as zero. This is browser copy/test/evidence work only; it does not alter scoring, exports, inputs, public data, deployment, or locked weights.

2026-08-29 - P924 direct-bus comparison value copy:

The direct-bus fallback comparison metric should not show `Pending` for the verified shelter-map walk. The fallback is not waiting for a route; it is published evidence that no verified shelter-map walk is available for that bus access case. The UI now shows `No published walk` for that metric. This is browser copy/test/evidence work only; it does not alter scoring, exports, inputs, public data, deployment, or locked weights.

2026-08-29 - P925 no-transit bus-support meta copy:

When an address is outside the locked 1.2 km transit range, the bus-support row should say the bus support is not computed rather than `not scored`. The UI now uses `Bus support not computed`, with the adjacent note preserving the locked-range reason. This is browser copy/test/evidence work only; it does not alter scoring, exports, inputs, public data, deployment, or locked weights.

2026-08-29 - P926 OneMap preview load-failure copy:

Live OneMap preview failures should say the preview could not load, not that the walking preview is unavailable. The former describes a failed live lookup while the selected stop or exit remains visible by straight-line distance; the latter can be confused with published shelter-map data absence. This is browser copy/test/evidence work only; it does not alter scoring, exports, inputs, public data, deployment, or locked weights.

2026-08-29 - P927 locked-row evidence inspectability copy:

When locked-score rows are unavailable but a shelter-map walk exists, the reason chip should say the evidence is inspectable rather than merely available. The UI now uses `Shelter-map evidence inspectable`, which points users to the action they can take in the shelter-first panel. This is browser copy/test/evidence work only; it does not alter scoring, exports, inputs, public data, deployment, or locked weights.

2026-08-29 - P928 nearby-address comparison status copy:

Planning-area comparison status copy should use the same nearby-address framing as the visible panel title. The UI now says nearby addresses in loading, count, and empty states, while preserving `in this planning area` where the boundary explains why no comparable address appears. This is browser copy/test/evidence work only; it does not alter scoring, exports, inputs, public data, deployment, or locked weights.

2026-08-29 - P929 nearby-address comparison accessibility labels:

The comparison panel's accessible labels should match the visible `Compare nearby addresses` title. The UI now uses `Nearby-address comparison` and `Choose nearby-address comparison view` for screen-reader surfaces, while keeping the planning-area boundary in explanatory copy where it matters. This is browser accessibility copy/test/evidence work only; it does not alter scoring, exports, inputs, public data, deployment, or locked weights.

2026-08-29 - P938 browser freshness snapshot date:

The browser source-age snapshot should track the latest zero-mutation `run.py check --freshness-only` measurement when the timestamp changes but the classification remains operator-relevant. The 29 Aug 2026 09:38 UTC source-age check still reports 11 current, 9 stale, 3 manual, and 1 unknown-age candidate source; Bus Stops, Bus Services, and Bus Routes remain nearest to stale, and HDB Existing Building remains the oldest current source. This is browser copy/test/evidence work only; it reads existing raw manifest and source policy, probes no upstream APIs, writes no manifest, and does not alter inputs, scoring, exports, public data, deployment, protected evidence, or locked weights.

2026-09-07 — Round 1 review repairs: MapLibre 6.1.0 resolves its default module worker relative to the bundled main module, producing a Next.js 404 and leaving route sources unloaded while raster tiles appear. Serve the exact installed worker/shared module and BSD license at a versioned same-origin static path, verified by hashes against the installed package. Preserve CSP and pinned dependencies. Geometry 404 misses remain cached; network/server failures propagate and are retryable. Measure actual DOM overlays and bind readiness to the current rendered route generation. Acceptance remains pending until browser races, failure recovery and cold/warm profiling finish.

## 2026-09-07 — Round 1 candidate evidence correction
Alternate published-stop summaries use their own geometry gaps and coverage, never inherited original-route values. Valid shared clicked-stop IDs are checked against the loaded local POIs, including exits outside the nearest five. This preserves existing stop selection and score formulas while repairing evidence mismatches found during Round 1 browser verification.


## 2026-09-07 — Round 1 test portability
Normal web tests use a small tracked projection of the pinned published bundle,
with source paths, SHA-256 identities and field reductions in fixture provenance.
They must not require ignored production payloads or skip when those are absent.
The isolated runner copies tracked source, links existing dependencies and denies
Node filesystem access to original and copied production-data paths without moving
the real payload. Reduced index checks describe sample coverage, not a complete
production audit. Functional closure remains subject to independent review;
representative performance validation remains unresolved. After review, prioritize
credible loading-time diagnosis before comparison/reporting or more features.

### 2026-09-07: Accept Round 1 repairs; separate performance acceptance
Independent review accepts functional and test-portability repairs through 53651e9.
The tracked sample is appropriate for portable regressions, not a complete-bundle
audit. The next spend is a bounded loading-time diagnosis with phase-level traces,
not new features or unmeasured optimization. Severe memory pressure makes earlier
latency observations unsuitable for setting representative performance budgets,
but does not prove that host pressure alone caused the delay. Performance budgets
and release approval remain separate gates. IMPLEMENTATION-BRIEF.md specifies the
diagnostic scope and stopping conditions; no pipeline or deployment is authorized.

### 2026-09-07: Loading diagnosis stops at the host-pressure gate
One cold/warm 390x844 pair measured current-route observations of 10317.5/3291.0 ms
and retained inspected, matching four-feature captures. Sustained CPU saturation
and paging prevent representative performance conclusions, so no additional pair
or desktop repetition was run. Hardware-only causation is not established.
The combined map source effect submits the same route key three times per load;
separating route source writes from optional layer updates is the smallest proposed
zero-pipeline frontend change, with benefit still to be tested after review.
Native parse/decompression, server execution and complete worker transfer costs
remain unresolved; the V8 export did not establish a successful trace flush.
Correct telemetry and obtain owner-arranged host headroom before another controlled
comparison. Proposed M12 thresholds are review candidates, not accepted budgets.
Functional Round 1 acceptance remains intact; performance and release remain open.

### 2026-09-07: Restore sync damage and use the actual writer's target opt-out
The reviewed baseline is 4d52b80; current main was inspected through 93d1fa2.
Restore NOTICE, AGENTS.md and .vercelignore to their reviewed identities, and
append the six removed project ignore rules outside sourcerepo's replaceable
block. Preserve every existing remote ignore line, the heartbeat, and the Bandit
and TruffleHog dependency updates. Do not revert the complete bot commit.

The damaging writer is sourcerepo's force-sync-general-config job, invoking
.github/scripts/sync-selected-paths.sh. Run 34135559993 directly created 79d513d.
Its existing no-config-sync repository-topic guard precedes copying, dot-file
deletion, ignore-block replacement and pushing. Five executions of that exact
pinned guard with inert filesystem/archive stubs demonstrate the control.
Added only no-config-sync to hongyime/sgSHIOK2026's existing topics and verified
readback; all 18 listed workflows remain active. No upstream repository edit,
permission change, security weakening or Actions disable was required.

Restoration is verified separately from prevention: the opt-out is enabled for
the inspected writer, but no subsequent real sync run was dispatched or claimed.
Retain the topic; future upstream changes could invalidate this contract. Shared
configuration refreshes for this target now require deliberate review/adoption;
separate settings/secrets jobs and unrelated automation remain. The strengthened
integrity checker detects damage; it is not the prevention mechanism.
Evidence and command results: qa/verification/REVAMP-R1-core-walk.md and
qa/sync-repair/20260907/{summary,writer-proof}.json. Stop for independent review.
The accepted 4d52b80 diagnosis remains bounded evidence: 27 source writes EACH
run, 54 across the cold/warm pair. Route-source separation is the next scoped
frontend candidate; latency benefit remains unproven and it is not implemented.

### 2026-09-08: Accept sync restoration; proceed with source separation
Independent review confirms the three restored blob identities, live remote SHA,
no-config-sync topic readback and integrity result. The pinned upstream writer
honors the topic before config writes. Residual risk: its topics API command uses
an empty-list fallback on failure, so a failed lookup bypasses the opt-out. This
is conditional prevention, not a fail-closed guarantee. An upstream fail-closed
lookup is a separate recommended change, not authorized or implemented here.
Do not reopen a broad verification phase: proceed with the narrowly specified
route-source separation and behavioral tests in IMPLEMENTATION-BRIEF.md. Reduced
source writes do not establish a latency saving; browser comparison remains gated
by host headroom, and deployment and pipeline work remain unauthorized.

### 2026-09-08: Separate source ownership; retain explicit recovery publication
Implement the fc6d1c6 frontend authorization with five publication effects: route,
active gap, transit POIs, feedback and lamps. Collection identity and an explicit
source-generation counter drive writes; no render-key-only cache or serialization
in the publication path. A geometry change at an unchanged selected route ID still
creates the existing new render revision. Style recreation and retry are deliberate
republish boundaries and also reset readiness. Retry listeners use an active flag
so removed but queued callbacks cannot report later success.

Behavioral evidence uses the real component with a deterministic hook/effect host,
source spies and existing portable geometry fixtures; it does not prove WebGL
rendering or React browser scheduling. Focused 18 tests and isolated 236-test web
suite pass. New diagnostic files wait for the actual trace completion event,
remove detached workers, retain telemetry failures separately from app errors,
and fingerprint payload references after measurement. Six diagnostic tests pass.
Fingerprints describe serialization at finalization, not immutable call-time
snapshots; repeated keys alone never establish equal data.

Host pressure persists (100% CPU, 541-835 MiB available, sustained paging), so no
browser/build comparison was attempted. Browser/performance validation remains
pending; fewer writes prove no speedup. Obtain owner-arranged headroom before an
audited baseline/treatment comparison. Preserve the accepted diagnosis's 27 writes
per run/54 per pair and the sync opt-out's fail-open lookup limitation. No other
feature, pipeline, install, protected payload change or deployment. Stop for review.

### 2026-09-08: Separate loaded-host functional checks from performance claims
Owner explicitly asked Codex to run despite needing the other applications.
The prior host-pressure gate is waived for this bounded build and visual check,
not for claiming representative performance. Existing apps were left running.
Installed direct Next build bypassed the protected-data preparation hook; one
browser ran at a time. Actual-build screenshots, source-write observations,
recovery and selection checks now support functional acceptance of 303ef44.
Do not keep this implementation blocked on an unloaded-machine benchmark when
the remaining question is performance, not demonstrated rendering correctness.
No baseline build or measured speedup is claimed. Deployment and pipeline work
remain separately gated. Evidence: qa/revamp-r1/direct-visual-20260908/summary.json.

## 2026-09-08: Map-first entry point and outcome-based delivery backlog

Owner requested SHIOK immediately beside postal search, an icon submit inside the
field, and expandable About data at bottom center. Mount the basemap before any
postal selection. An empty selection is not missing geometry and must not produce
a route error. Required map attribution stays independent of the disclosure.
Opening About data temporarily hides the result sheet without clearing selection,
so narrow viewports do not stack competing panels.

The previous visual verification began with selected routes and missed a real
first-screen defect: the map component was conditional on route availability.
Verification must cover plain home, typed search, shared links and normal visits
with the service worker enabled, not only query-string entry with caching bypassed.
Same-build revisits do not prove old-to-new release upgrades or phone performance.

PRODUCT-PLAN.md now distinguishes the delivered viewer from the agreed service.
Next product slices are bounded transit choices, comparison of up to three chosen
homes, private reports with a real receipt, a data-gap register and a maintained
source/report/release loop. A planning-area ranking is not home comparison; copied
feedback JSON is not a submitted report. Existing data supports frontend work;
this backlog does not authorize provider setup, new processing or deployment.
No locked weights, scoring behavior or existing published payload changes.

Evidence: qa/revamp-r1/map-first-home-20260908/summary.json.

## 2026-09-08: Owner revises controls to the top-left stack

Owner superseded the centered header: SHIOK at top left, postal search below it,
then equal-width results; About data at bottom right. Keep the existing icon
submit, empty-home basemap and quiet success state. The whole stack is measured
as left padding on desktop and top padding on mobile; do not keep the old
bottom-sheet assumption when moving its CSS. Expanded results scroll within
the bounded stack so the route remains inspectable below it on a narrow screen.

Keep OneMap logo/copyright independently visible. The official GreyLite example
explicitly says not to remove the attribution; checked 2026-09-08:
https://www.onemap.gov.sg/docs/maps/greylite.html . About data is optional
disclosure, not a substitute for required attribution.

Evidence: qa/revamp-r1/left-stack-20260908/summary.json. No scoring, protected
data mutation, dependency installation or deployment is part of this change.

## 2026-09-08: Make the product backlog executable

Owner requested a detailed task list the agent can act on. PRODUCT-PLAN.md now
contains T01-T28 with code boundaries, dependency graph, acceptance catalogue
links, definition of done, cost/approval gates and a continuation protocol.
Six tasks are immediately startable; eighteen await dependencies; four require
owner decisions or physical actions. This is planned work, not 28 completions.
Codex works directly, one coherent slice/commit at a time, and pushes main.
Do not restart the old multi-agent review loop or completed provenance phases.

Start cache-upgrade safety, then bounded published transit choices and chosen-home
comparison. Keep diagnostics bounded; a lack of benchmark headroom does not
block unrelated product work. Proposal, read-only coverage and freshness tasks
can proceed independently. Reporting needs approved $0 storage/privacy/moderation;
new computation and production release retain separate gates. An owner-blocked
task does not suspend the entire backlog. No pipeline action is authorized here.

The core walk may ship before comparison/reports through its own applicable
acceptance and explicit release gate. Do not turn completion of the entire
service into another obstacle to shipping a complete smaller user outcome.

## 2026-09-08: Cache safety progress is not seamless-upgrade acceptance

Revalidate mutable HTML and sw.js; preserve immutable data/chunk caching and
unrelated caches. Add behavioral tests for storage failures, stale responses,
registration retries and concurrent navigations. The complete isolated suite
passes 289 tests in 34 files; no protected payload or scoring change.

An explicit worker update rendered the new build and four current route features
at all four viewport sizes while 12 old JavaScript URLs returned 404. Automatic
legacy activation did not pass the 90-second observation gate. Origin outage
served the cached new HTML but failed walk loading because compressed probes
returned 503 before the reader tried cached plain JSON. Keep T01 PARTIAL; fix the
evidenced reader path under T02 and do not claim every release/offline case passed.
Evidence: qa/revamp-r1/cached-release-20260908/summary.json.

The subsequent all-tasks goal authorizes independent subagents with disjoint
scopes. Parent alone reviews/commits/pushes. This does not approve infrastructure,
pipeline execution, physical-user signoff or deployment.

## 2026-09-09: Recover cached walk data without adding fallback downloads

The T02 browser reader now tries only an already cached plain artifact after a
gzip network/5xx failure. Keep the same bundle/path, browser/same-origin limits,
original failure on a miss, cancellation and decode-error boundaries, and no
plain fallback for compressed-only transit. Separate cache-only versus normal
worker in-flight requests. No numerical value or pipeline input changes.

The final 318-test isolated suite, TypeScript, build, integrity and 11 source
anchors pass. Browser transport verifies cached score/geometry recovery, but an
excluded MapLibre worker returns503 during origin outage. The final outage
capture timed out; do not claim offline-map acceptance or a measured speedup.
Next is the small worker-availability/pre-load-recovery fix, not a rescore.
Evidence: qa/revamp-r1/data-cache-recovery-20260909/summary.json.

## 2026-09-09: Keep the versioned map worker available with cached walks

The observed MapLibre worker503 was caused by a missing cache policy for the
shipped module directory. Add only `/maplibre/6.1.0/` to immutable SW/HTTP caching;
future library upgrades must use a different versioned path. No worker library
bytes, map geometry, score values, weights or inputs change.

333 isolated tests/35 files, TypeScript/build/integrity and11 input identities
pass. A fresh-profile Chromium check proves the visited walk survives origin
outage with four unchanged metrics and four rendered features; both worker
modules are in CacheStorage. This is not full offline navigation, automatic
legacy-upgrade acceptance or a performance benchmark. The pre-load watchdog
and retry gap remains next; no pipeline or deployment command was run.
Evidence: qa/revamp-r1/worker-cache-20260909/summary.json.

## 2026-09-09: Bound map startup and offer recovery at the correct lifetime

The selected-route watchdog cannot cover startup before MapLibre emits load.
Add a30-second component-startup deadline, separate from rendered-route readiness.
It covers the component's MapLibre import and first load, not the outer Next
lazy-component chunk. Keep recoverable tile failures partial with the deadline
active; pre-load Retry creates a new owned map attempt.

A real held-worker test proved that terminal startup failure cannot reliably
recover by remounting the map: the library's page-global dispatcher retains the
worker. Offer explicit Reload page instead, preserving the current URL and asking
before discarding unsent feedback. Never auto-reload or use private library resets.
Late events/imports and teardown errors must not suppress or change recovery.

358 isolated tests/37 files, TypeScript/build/integrity and11 anchors pass.
The final browser run observes the30-second failure, a new Document/worker200
after the actual reload button, identical four metrics, and four current route
features at1440x950,390x844,390x667,320x667. Screenshots inspected; first mobile
recovery capture includes tile crossfade. No performance, phone or full-offline
claim. Earlier failed injection/remount evidence remains. Next is the published
option contract/selector; infrastructure and compute gates remain in force.
Evidence: qa/revamp-r1/map-startup-20260909/summary.json.

## 2026-09-09: Present bounded private reporting for owner approval

T12 is complete as a proposal, not implementation or provider approval.
Recommend Workers/D1/Turnstile/Access Free for private mapping-error and
shelter-request receipts plus owner moderation, retaining the existing frontend.
Zero provider spend requires non-paid plans and accepting quota outages; Free
Access still requires payment details from the account owner during setup.
No account, provider resource, backend, installation or deployment is created.

Proposed caps:100 new/day,500 pending,5000 retained; maximum retained payload
budget before storage overhead is5000*8192=40960000 bytes. Requests, indexed
reads/writes, audits, maintenance and retries still consume provider quotas.
No resident accounts/contact fields/photos; no report content in public Git.

Review corrected active-store versus recovery-copy retention, authenticated
receipt replay after challenge expiry, and independent deletion-ledger survival
on restore. These are requirements for T14-T18, not tested backend guarantees.
Owner must approve provider/payment setup, privacy/retention, operational limits,
moderator and private backup handling before those dependent tasks proceed.
The map and comparison tasks continue independently of this gate.
Proposal and official source references:
qa/revamp-r1/report-service-proposal-20260908.json; ADR-14.

## 2026-09-09: Normalize published walk evidence before choosing alternatives

T04 supplies a pure shared boundary for the original score/geometry snapshot,
with source context, category, stable identity, whole-representation precedence
and separate valid/missing/invalid capabilities. Include category defaults even
when absent from candidate summaries. Do not substitute POI proximity for routed
distance, inherit a default composite for a candidate, or join by optional labels.

Logical uncovered stretches and clipped rendering fragments are not equivalent:
the real default's16.3+20.2=36.5m/longest20.2m differs from fragments
16.3+11+9.1=36.4m/maximum16.3m. Preserve both sources and their meanings.

Independent review removed a draft default-only distance prerequisite: routed_m
and shortest_m derive from the same producer variable, not independent evidence.
Missing distance does not erase valid coverage. Review also fixed coercible
states, invalid strong aliases, unsupported duplicate poisoning, empty geometry
and degenerate-line diagnostics. Three parent red regressions caught remaining
state/trust conflict branches before exact finite-matrix checks corrected them.

Validation:358 previous +16 fixture +328 behavioral =702 tests;37+1+1=39 files,
production-data reads denied, TypeScript/integrity and11 source identities pass.
Raw inputs preserve order; normalized capabilities/locators are deterministic.
No published value, input, locked weight or geometry is changed. No pipeline,
installation or deployment. The module is not yet wired into the existing picker.
T05 ordering and T06 map/summary/URL integration follow ADR-15 and the contract.
Evidence: qa/revamp-r1/published-options-20260909/summary.json.

## 2026-09-09: Select useful walks without filling an arbitrary list

T05 ranks only the validated published pool in one category: shortest shown
sheltered walk, most covered, valid current, then default fallback if space.
Merge roles by canonical identity and cap at three; preserve the default reset
target without displacing a distinct valid current for a fourth choice.
Ties use full metric precision, known values before unavailable ones, then
code-unit key order. No POI distance, preview request or score recomputation.

Real fixture tests retain bus03509 once for both wins, MRT C for distance and
the category-default MRT E for coverage; current MRT D becomes the third choice.
Correct the old POI helper comment that denied this published candidate evidence;
its proximity behavior is unchanged and does not become a walk-ranking engine.

702 previous +67 selector =769 web tests in39+1=40 files pass with production
data access denied, plus TypeScript/integrity and11 source identities. This is
not page integration or a new browser/build/performance/deployment claim. T06
must wire the existing picker, summaries, selected geometry and URL together.
Evidence: qa/revamp-r1/published-options-20260909/choices-summary.json.

## 2026-09-09: Keep published choice, route and measurements together

T06 mounts the bounded picker beneath the selected walk, collapsed unless the
resident opens Other walks. Keep original score/geometry evidence available for
category changes; do not adapt a category view and then lose its candidates.
One validated option owns the destination, measurements, drawing and URL target.
Default roles do not require invented stop IDs. Shared links restore explicit
category/stop/route intent; a subsequent user action supersedes delayed URL intent.

Candidate views have no inherited default total, state or provenance. Their
missing routed measurements remain unavailable. Preserve complete logical gap
statistics separately from mapped fragments: the real default's36.5m total and
20.2m longest gap must not become the fragment sum36.4m and maximum16.3m.
Validated route segments may replace a base path only when they completely
partition it. A fragment must belong to a surviving route part before it can be
highlighted or affect bounds. These changes do not rewrite any published input.

The optional live-preview adapter now uses sheltered_m for full walk length,
covered_m for covered length and straight_line_m for endpoint distance. It has
null total/subscores and explicit non-authoritative provenance. Invalid geometry
is rejected; failure/stale callbacks retain the selected published walk. Merely
selecting a retained published option must not start a preview request.

Keep positive unrouted estimates distinct from a verified walk. Correct the
inherited018990 assertion that treated222.5m of direct bus fallback as a walk;
NO_TRANSIT_IN_RANGE alone also does not prove a numeric1.2km range failure.
The compact layout preserves the approved top-left equal-width stack and
bottom-right About data, with required basemap attribution retained. Missing
metric text must fit its own cell, and category labels their own touch targets;
page overflow and rendered-feature counts alone are insufficient visual checks.

Evidence: qa/revamp-r1/published-interaction-20260909/summary.json. T07 must still
connect these measurements to honest logical-gap/fragment exploration; T06 is
not an all-postal coverage, representative-performance or deployment claim.

## 2026-09-09: Explore mapped sections without replacing logical gap statistics

T07 adds a collapsed Mapped exposed sections disclosure below the walk summary.
Each button selects an exact published, validated fragment of the current
sheltered walk; Back to walk clears focus and restores the whole-route view.
Shortest mode without corresponding fragment evidence offers no borrowed gap
list. Keep missing, partial and recorded-empty evidence distinct. Home no longer
shows the contradictory legacy exposure panels alongside this explorer.

Fragment identity includes option, encoding and unrounded published length;
context includes selected source, route variant and retained geometry. Exact
duplicates collapse but adjacent/reversed pieces are not invented logical gaps.
The real bus example remains36.5m uncovered and20.2m longest logical gap despite
three mapped sections of16.3m,11m and9.1m. Do not recompute either headline from
those fragments. A selectable section is a spatial observation, not a claim to
have mapped every metre of a complete gap.

Map focus independently verifies context, exact coordinates and membership in
the current route. Selection/clear changes only the focus source, uses measured
overlay padding and does not undo an intentional pan on unrelated renders.
Close/back restores disclosure focus. If async route replacement removes a
focused explorer, return focus to the stable Walk details button; never steal
focus from another control. This review-found accessibility defect and inherited
shortest/unrouted exposure assertions were corrected before landing.

Evidence: qa/revamp-r1/exposure-sections-20260909/summary.json.1065 tests/46 files,
TypeScript, build, integrity,11 anchors and the final8 inspected captures pass.
This completes the published core-walk exploration, not full coverage, a live
preview service, physical-phone performance acceptance or deployment.

## 2026-09-09: Pin home comparisons to a declared category-default walk

T08 implements ADR-16 as a pure comparison-row contract. A shortlist adds
postals, not whichever alternate happens to be selected in the inspector.
Each column uses the common category's declared sheltered default; only an
absent category declaration permits a same-category top-level default. Invalid,
unrouted or conflicting declarations remain unavailable instead of becoming a
different candidate, a bus-to-MRT substitution or a fabricated zero score.

Extract walkMetrics unchanged from the component into a shared pure module,
retaining its compatibility export. Comparison and inspection share nullable
distance, rounded coverage percent, logical uncovered total and longest gap.
Valid measurements survive missing geometry; geometry and metric capabilities
remain separate. Row provenance references identify original source fields;
they are not newly generated or audited scoring digests.

Default-group ownership does not prove which source supplies its measurements.
The picker may select a healthier alias, so comparison pins the declared whole
representation. Independent review also found that partial geometry could hide
a valid same-stop metric contradiction. The red test returned82.2m instead of
rejecting its contradiction with81.2m aliases. These were explicit in-memory
fixture mutations, not changes to a protected source. A comparison-only check
now independently validates sources already in that identity group and rejects
valid disagreement in shortest/sheltered distance or covered ratio. It does not
change normalizer/picker semantics, create aliases, or let unsupported sources
and wholly invalid geometry poison an otherwise valid declaration.

Keep the original option status as evidence; use comparison_evidence_conflict
diagnostics and clear all displayed metrics when this stricter check fails.
Three initial diagnostic assertions incorrectly expected the normalizer prefix;
they were corrected explicitly, preserving the red receipts. The44 focused
cases and1109/47 isolated suite pass. T09-T11 still owe shortlist state,
persistence, the visible comparison experience and sharing. T10 must resolve
the same pinned source when focusing a comparison column on the map.

The current task board now marks T04-T07 local core-walk work complete. STATE
keeps only current instructions and safeguards; its179-line superseded history
remains in Git at ab671dc and the existing verification evidence. Do not let
old preview URLs or obsolete stop-before-features instructions override the
current goal. Evidence: qa/revamp-r1/comparison-20260909/summary.json.

## 2026-09-09: Keep shortlist persistence separate from loaded evidence

T09 implements ADR-17's minimal local shortlist and immutable transitions.
Persist exactly version1, up to3 unique six-digit postal strings, one category
and active membership under shiok:comparison:v1. No scores, provenance, history,
reports or request IDs enter storage. Validate the complete payload; reading
never writes, repairs, prunes or deletes. Denied access and quota errors preserve
the usable in-memory state and return an explicit persistence outcome.

Two initial validation defects were caught and corrected before landing:
sparse arrays could encode null holes, and a truthy open string could pass the
delivery guard. The unchanged45-test file goes from43pass/2fail to45pass;
the integrated suite passes1109+45=1154 tests in47+1=48files, with TypeScript,
repository integrity and11 source identities intact.

The request guard tests identities, membership, bundle/category and literal open
state, not a self-managing network lifecycle. T10 must renew/invalidate tokens
synchronously on removal, category/bundle changes, retry and close, read current
ownership at delivery and guard every result/error/geometry callback. Inactive
columns may receive their own results; map updates additionally require active
ownership. Restore storage before user-action persistence. No actual shortlist
UI or loader is claimed yet. Evidence:
qa/revamp-r1/comparison-state-20260909/summary.json.

## 2026-09-09: Map-first home comparison (T10, ADR-18)

Comparison is an explicit bottom drawer for up to three locally saved postals,
one common transit category and four aligned published-walk measurements.
It compares declared default sheltered walks, not whichever candidate happened
to be inspected when a postal was added. The row and active map option now share
the exact pinned-source resolution. Missing information remains unavailable;
there is no new score, ranking or inferred winner.

The loader uses existing immutable-data readers and independent score/geometry
completion with fresh current-context request tokens. Closed comparison starts
no shortlist reads and accepts no late results. Storage restores before writes;
only explicit changes affect the owned local key. Search, reporting drafts and
other cache keys are independent. Geometry failure preserves valid metrics.

Independent review caught two defects before landing: a reset of an already
empty shortlist wrote unnecessarily, and shortest-only geometry was submitted
to the sheltered map, creating a false visibility failure. Empty reset is now
a no-op; the map requires surviving sheltered parts, with partial drawings
labelled and missing drawings left clear. Regression failures are preserved in
qa/revamp-r1/comparison-controller-20260909 and
qa/revamp-r1/comparison-ui-20260909/shortest-only-red.

The first complete browser pass was functionally green, but its 320px captures
lost postal identity when the metrics scrolled. Visual review therefore led to
sticky postal headings, compact postal map-selection buttons and an active-map
postal label before landing. Functional assertions alone were not sufficient
to accept the comparison layout.

## 2026-09-09: Explicit sharing preserves the recipient's homes (T11, ADR-19)

Share a minimal versioned fragment containing only the ordered postal list,
common transit category and active postal. The link discloses selected postals
before an explicit Copy command. Strip incidental queries and report/draft
content; never represent fragments as encrypted or private links.

Imported state wins over the ordinary postal query but remains ephemeral.
Reading, opening, switching category, selecting, adding and removing imported
homes never replace the recipient's local list. Save on this device is the
explicit replacement action; failure keeps the shared state and old local list.
Use saved restores that list. Close discards the imported draft; Add returns to
the existing search without discarding it. Local comparisons retain their
existing explicit-change persistence. No server or account is introduced.

URL navigation uses one entry point for mount, hashchange and popstate. It
invalidates prior primary and comparison requests before accepting deliveries;
ordinary validated single-postal stop/category/route links remain supported.
Required OneMap/SLA credit remains visible per the official OneMap example;
it is attribution, not an optional legend. The approved top-left brand/search/
equal-width-result stack and bottom-right About data are preserved.

The combined fixture suite passes1382 tests across53 files with production-data
access denied, installed TypeScript and repository integrity. The three red
expectations retained in diagnostics concern identical shortest/sheltered
geometry, idempotent already-local Save, and the new shared:false snapshot
field; they were corrected explicitly rather than silently omitted. Chromium
then showed Tab leaving the share dialog's controls at the final button.
Explicit forward/reverse wrapping, preserving native modal semantics and
non-Tab keys, now has17 additional handler regressions. Browser acceptance and
build outcomes are recorded separately in the T11 handback.

## 2026-09-09: Keep comparison usable at enlarged text (T25 partial)

The keyboard interaction target is MapLibre's canvas, not a second focusable
image wrapper. Apply the current walk's accessible name and description to that
canvas, including before first load and after replacement. Keep native keyboard
handling, visible focus and reduced-motion behavior without restoring the visible
zoom/reset controls the owner rejected.

The comparison drawer keeps its 46dvh limit, 44px controls and sticky postal
identity. It now has one scroll owner, with horizontally pinned commands, rather
than fixed control rows shrinking a nested table viewport to zero. Header and
shared controls can wrap at enlarged text. Vertical scrolling can move commands
offscreen; keyboard focus must bring them back, not reserve all the usable height.

Browser baseline measured a zero-height table at doubled comparison text.
Treatment1 demonstrated usable scrolling and map keyboard interaction, but did
not pass every assertion. Its rightmost-cell boundary check omitted the 1px panel
border; corrected replay remains unpassed. The final attempted replay captured
the real app's map-startup error with no basemap. Passing 1,389 fixture tests and
source review does not override that failure. T25 stays PARTIAL and release is
not recommended. Finish T01/T03 startup recovery/diagnostics before further
acceptance; do not substitute repeated browser launches or expensive processing.

Evidence is qa/revamp-r1/cross-feature-20260909/summary.json and the appended
REVAMP-R1 verification section. All old attempts remain, including automation
timeouts and the explicit app failure. No pipeline, dependency installation,
protected-payload mutation, X operation or deployment was performed.

## 2026-09-09: Bound map downloads and preserve failure stages (T01 partial)

Keep the lightweight page shell outside the dynamically loaded map. The outer
loader gets a terminal 30-second deadline until the map component begins; the
existing inner startup deadline then owns library, glyph and map initialization.
These are separate deadlines, not a claim that all startup completes in 30 seconds.
Catch component-download rejection in a React error boundary and contain optional
preload rejection. A late download must not silently resurrect a failed instance.
Explicit Reload page remains the recovery for terminal startup/download failures,
with the existing confirmation before discarding an unsent feedback draft. Tile
failures keep the lighter partial-map retry path.

Use fixed error copy and a typed stage/reason/elapsed diagnostic rather than raw
exception messages that may contain URLs or tokens. Use monotonic elapsed timing;
independent review exposed wall-clock changes as a diagnostic accuracy defect.
Successful loads do not add visible progress copy or telemetry uploads. The
approved top-left SHIOK/search/result stack and bottom-right About data remain.

Request optional service-worker registration/update on plain home and shared
comparison entry as well as explicit search. Reuse the existing deduplicating,
failure-contained helper and keep explicit-intent retry; introduce no polling.
This corrects the skipped entry paths but does not prove automatic old-client
upgrade. The targeted chunk-fault browser harness bypasses service workers and
HTTP cache explicitly, so its results cannot be substituted for that acceptance.

Final results and limitations live in
qa/revamp-r1/map-download-recovery-20260909/summary.json and the append-only
REVAMP-R1 evidence. T01/T25 and release acceptance remain open until their broader
criteria have actual evidence; no pipeline work or deployment is authorized here.

## 2026-09-09: Qualify cache upgrades and unblock safe diagnostics

The automatic local A-to-B browser test now passes without a harness-forced
worker update. Its first returning Document is still A; the next normal
navigation uses B after the pinned B worker takes control. Activation must not
be described as replacing an already-open Document. Preserve the older failed
observation and do not infer its cause from this later result.

Keep T01 partial for retained-old-Document uncached lazy loading and the
unverified deployment/other-browser cases. T03 may proceed because its actual
dependency, typed map failure stages and explicit recovery, has landed.
Diagnostics must use an allowlisted snapshot with no location, artifact path,
raw exception, report draft or storage contents. Unknown build identity remains
unknown; pinned bundle metadata is not evidence of a verified network manifest.
Provide an explicit copy action and accessible manual fallback, not telemetry.

The approved top-left SHIOK/search/equal-width result stack and bottom-right
About data are unchanged and visible in the new screenshots. Required OneMap
logo/attribution stays visible. Evidence and remaining limits:
qa/revamp-r1/automatic-upgrade-20260909/summary.json,
qa/revamp-r1/automatic-upgrade-20260909/review-qualification.json, and the
append-only REVAMP-R1 verification file. No pipeline or deployment authorized.

## 2026-09-09: Record MapLibre advisory as a release gate

The push of321a855 exposed two open GitHub alerts for one upstream critical
MapLibre advisory, GHSA-jrc7-96c5-q579. The pinned version is6.1.0; the publisher
identifies6.4.1 as patched. The current native attribution control is disabled
and the app uses fixed local credit, but this is not proof that every attack
path is excluded. Passing functional tests does not settle this security issue.

T29 records the required dependency, matching versioned worker assets and cache
regressions before deployment. Preserve old assets for retained clients and
never run data-preparation hooks. Installation approval has been requested, not
assumed; no dependency or deployment was changed. Independent free frontend
work may continue while that owner gate is pending. Raw triage output:
qa/revamp-r1/security-triage-20260909/source-corrected.json.

## 2026-09-09: Make failure diagnostics useful without collecting location

Show Copy diagnostics only for a current map, score or geometry failure. Use a
small allowlisted snapshot: stage, reason, coarse artifact role, HTTP status,
elapsed time and its basis, plus explicitly known build/bundle identity. Do not
copy postal codes, shard paths, URLs, raw exceptions, geometry, saved homes,
report drafts, tokens or browser identity. Send no telemetry. A pinned bundle
name is configuration, not a verified downloaded manifest; an uninjected build
identifier and a custom data base remain unknown.

Retain the original thrown value and existing cache-only fallback behavior.
Timing is optional and must not break a successful read. Missing optional
geometry (404) remains missing evidence; transport/decode failures retain their
type rather than masquerading as absent geometry. A map-instance engine error
must not be downgraded by a later tile error or route probe without recovery.

Selection and retry ownership reject obsolete diagnostics and late geometry
results. A diagnostic context change can repaint/recheck an unchanged route,
but must not refit the camera or rewrite its sources. Hidden primary geometry
completion must not disturb a displayed comparison.

Copy requires activation. Clipboard failure offers a labelled read-only field,
Select and Hide; Hide invalidates pending feedback and restores focus without
overriding newer user focus. An operating-system clipboard write already in
flight cannot be cancelled; stale success/failure feedback can and must be
discarded. Keep manual controls mounted across snapshot replacement until
explicit Hide. Whole-overlay focus recovery remains part of T25 acceptance.

Verification and its limits are recorded under
qa/revamp-r1/failure-diagnostics-20260909/ and the append-only REVAMP-R1 evidence.
This does not authorize deployment, dependency installation or pipeline work.

## 2026-09-09: Postal search must survive early interaction

The visible server-rendered search form must work before React attaches its
handler. Use a native root GET with one required named six-digit text control;
preserve leading zeros and reject non-postal input. Its URL uses the existing
postal arrival contract, not a new search API or server action.

After hydration, read the submitted input synchronously from the form rather
than trusting potentially stale React query state. A valid explicit submission
owns navigation before a pending initial-URL effect can replay the old postal.
Use the existing selection loader and request ownership; do not add a second
fetch effect. Hydrated submission still prevents a full-page navigation.

Acceptance holds actual application scripts for native Enter/button cases and
also types before hydration then submits after it without a synthetic change
event. A different real record makes the hydrated-submit check sensitive to a
dropped event. A map loaded flag is not proof that raster fading has finished;
final visual captures wait for the map idle event, without claiming performance
improvement. Evidence: qa/revamp-r1/native-postal-20260909/summary.json.

## 2026-09-09: Keep source age separate from checking and publication

About data distinguishes the bundle data reference, bundle generation, publication,
and the last recorded source-age check. Source detail uses recorded publisher
update dates, not download dates. Checking an old source again does not make it
current. The historical manifest-only check is labelled as such, not live
monitoring; generation is not evidence of a deployment timestamp.

The existing frozen bundle has no recorded publication timestamp. Bus Stops has
no recorded publisher update timestamp. Both remain Unknown. The three displayed
source records are bound to this bundle and matching metadata hashes; a different
bundle does not inherit this snapshot. This is not a new source fetch or refresh.

Calendar-only dates retain their precision. Timestamp comparisons require explicit
zones and are displayed in Singapore time. Month-only/invalid dates stay unknown;
do not invent the first day of a month or a midnight boundary for an exact age
threshold. A known update date can still have unknown freshness, so those labels
remain distinct. Supporting historical detail stays within a nested disclosure,
not in the main map view. T23/T24 now cover the ongoing checking and ownership
routine. Evidence: qa/revamp-r1/source-freshness-20260909/summary.json.

## 2026-09-09: Audit walk capabilities separately from score completeness

The read-only coverage register uses the same published-transit-options normalizer
as the app, without computing scores or inventing routes. Keep address membership,
score completeness, geometry lookup, retained bus/rail options, explicit coordinate
gaps, recorded disconnection, recorded range limits and trust rejection separate.
NO_TRANSIT_IN_RANGE alone does not establish a distance failure. A malformed or
wrong-postal record cannot supply a causal explanation for another postal.

Preserve browser prefix/declaration order and first matching rows. Quarantine
malformed shards conservatively instead of skipping an invalid row to claim an
accessible later record. A missing optional compressed encoding is different from
a missing logical artifact; corrupt or hash-mismatched selected data always stops.
Bound caches and IO, verify exact decoded manifest bytes, and retain ordered lookup
attempts and input identities. Reader budgets are cooperative operation-boundary
checks, not OS-level interruption guarantees.

The 200-record size-stratified pilot is not a population estimate. Its 35 partial
scores include 23 retainable bus options, so incomplete scores must not be called
missing walks. Six dated HDB address discrepancies, two unverified MCST candidates
and twenty non-authoritative OSM signals stay in a separate source register; they
are not twenty-eight confirmed missing valid addresses and are not added to the
published denominator. Existing NEEDS_GEOCODE rows are a separate coordinate gap.

The pilot took 12.244282 seconds fixed plus 5.656366 seconds remaining work. Its
component-based full-read estimate was 2537.710656 seconds, requiring 3203 seconds
with the stated buffer, over the 900-second gate. No full scan ran. Keep T19 partial
until a cheaper audited pass or a separately accepted larger read-only budget can
produce the full register. Do not reuse this estimate for scoring, export or user
latency; it measures this audit on this loaded host. T23/T24 can proceed separately.
Evidence: qa/revamp-r1/coverage-register-20260909/pilot-analysis.json.

## 2026-09-09: Metadata monitoring checkpoint is not activated

Keep publisher update dates, local check times, source availability and frozen
baseline age separate. A metadata revision or stable listing reference is not
proof that payload bytes or physical conditions changed. Never follow a listing
download link, invoke ingestion, or automatically process a metadata change.
Persist validated prior state before using ETags or retry deadlines; bind it to
the exact reviewed catalog. Pending notice IDs are intents, not proof of delivery.

The proposed weekly metadata-only GitHub Actions check with one persistent issue
for state/notices is awaiting owner approval. No external state, notices, secrets
or workflow were created. Local checkpoint commands are not operational approval.

Catalog creation stopped on raw/manifest.json identity disagreement with committed
bytes. It did not change that input, produce a catalog, or request any live source.
Preserve the failure receipt rather than silently normalize or replace the file.
The cause is unknown; owner disposition is required before this work resumes.

Independent review also leaves two defects open: retaining an observed 429
cooldown through late/cleanup outcomes, and making state persistence a prerequisite
for an authoritative completion report. The 187 passing focused tests do not cover
these failures, live source interoperability, durable alert delivery, or actual
scheduling. T23 remains partial. Record those limits rather than calling a local
snapshot an ongoing maintenance service. No full project test rerun was performed.
Evidence: qa/revamp-r1/source-monitor-20260909/summary.json.

## 2026-09-09: Diagnose routine identity differences without another approval pause

The owner explicitly approved the read-only manifest investigation and clarified
that routine bounded read-only checks need not wait for a separate approval.
After reporting a mismatch, diagnose it without changing either version. This
does not authorize protected-input repairs, regeneration, compute, installs,
external service activation or deployment. An unexplained payload mismatch still
stops consumption of that input; do not replace expected hashes to force a pass.

The stopped catalog attempt compared Git's LF metadata representation to the
preserved CRLF worktree file. Direct byte comparison and independent review prove
that 235 additional carriage returns explain the full 11616 - 11381 = 235 byte
difference. The parsed document and every one of 23 source entries are equal.
This is evidence about the manifest, not a new validation of the payloads it names.

For initial metadata-catalog generation only, the exact two allowlisted textual
metadata paths may match committed bytes directly or after only CRLF-to-LF
conversion in memory. Committed text must be UTF-8 LF without BOM, bare CR or NUL.
Any other difference stops. Store actual local raw-byte anchors and Git anchors
separately. Do not apply normalization to datasets, payload hashes, scoring
fingerprints, weights or runtime input checks. The runtime monitor still requires
exact local byte hashes and catalog identity before/after each check. No input is
rewritten. A clone with different local bytes requires a reviewed local catalog;
this Windows-root-guarded checker is not yet a portable scheduled runner.

The corrected catalog was generated without any live source request. The two
independent HTTP/CLI findings remain open; schedule and notice delivery remain
separately gated. Evidence: qa/revamp-r1/source-monitor-20260909/manifest-identity.json,
identity-green-1/checks.json and catalog-create-2/command.json.

## 2026-09-10: Preserve rate limits and require verified local completion

An observed HTTP 429 deadline remains knowledge even when response cleanup or the
parent deadline later changes the final outcome to an error. The isolated worker
emits a bounded, credential-free, complete cooldown receipt before cleanup. The
parent validates that receipt and retains the host-wide not-before time through
timeouts and termination. An incomplete frame is not trusted; a process killed
before conveying any receipt cannot establish an observed cooldown.

A readable success-shaped JSON file alone does not prove completed persistence.
Write, flush, fsync, close and read back state first. Stage the report under a new
name, sync and read it back, then publish the previously absent report.json using
an atomic no-overwrite hard link. Retain the staged file. Unsupported publication
fails closed; never fall back to direct final-name writes. Reusing state requires
its matching verified terminal report and state hash. Verified exit-1 attention
reports remain reusable, including deferrals; exit 2 or interrupted/unverified
runs do not authorize conditional requests. This is a local filesystem contract,
not demonstrated physical power-loss recovery.

The single metadata-only live check produced 12 observations and two timeouts
from 14 attempts. Three sources require credentials, three remain manual and four
unsupported. Exit 1 and 16 pending notice intents correctly retain attention.
Checking today does not date or validate frozen payload bytes. No input changes,
dataset downloads, retries, notifications or pipeline commands were executed.

The local checker and README runbook are usable; T23 remains partial until an
approved scheduled runner, durable external state and actual notice delivery are
verified. Do not silently interpret routine read-only approval as approval for
that external activation. Evidence: qa/revamp-r1/source-monitor-20260909/
review-fixes-green-2/checks.json and live-review-1/command.json.

## 2026-09-10: Maintenance ownership and immutable release preparation

README's Maintenance And Recovery section is the shared operating proposal.
The project owner remains accountable; an invoked agent is not permanent
operational staffing. Proposed cadence is Tuesday 17:43 SGT source checks,
Tuesday/Friday 18:00 SGT private moderation only after T13-T18, candidate/first-day
release review and monthly capacity/backup review. No scheduler, moderator SLA,
credential, external notice or backup destination is activated by this decision.

Retain verified monitor state and honest failures; failed or unknown observations
never make old payloads current. Before enabling reports, the owner must approve
provider/privacy/caps/moderator/absence cover, key custody and retention including
recovery-copy residue. The existing no-Cloudflare policy remains until explicit
T13 approval; the provider proposal does not override it. No resident content or
private backup belongs in public Git. Unattended operation remains T23/T13 gated.

A clone is not a payload backup. The bounded named-path inspection found P6/P7/P9
absent, while P8/P10/eight P11 d_* directories and public/processed payload roots
exist with no tracked contents. Some raw/data/release metadata is tracked, so do
not label those whole trees either fully backed up or wholly untracked. Back up
additively only to an owner-approved private destination; restore into a new
isolated destination, never over this working root. No copy or restore ran.

Release review found the current helper chain can write missing derived files
inside protected data via npm build, stage untracked web files, omit the lamp
overlay and recompress data. The data-release helper deploys before final preflight
and pointer commit; a command failure need not mean production stayed unchanged.
Put that execution path on hold. T31 must fix/test preparation using synthetic
fixtures before T27/T28; no actual pipeline, staging of real payloads or deploy is
approved. The safe no-confirmation plan branch alone was exercised, returning
plan_only=true and deploy=not_started.

Local snapshot identity, live HTML identity, production deployment/source identity
and artifact identity remain separate. The bounded live manifest read matched the
pinned hash but did not validate all shards or production commit. Plan rollback
to a verified eligible previous deployment, not a Git reset/data move; account
for build-time configuration and retained browser caches. Current Vercel Hobby
rollback restrictions are linked in README; recheck eligibility before approval.
No real rollback is claimed. Evidence: qa/revamp-r1/maintenance-20260910/inspection.json.

## 2026-09-10: Immutable Frontend Release Preparation (T31)

A frontend release uses committed web source and the already-pinned main bundle
plus lamp_posts_v1. It does not activate another data version. Stage into a fresh
repository tmp directory, exclude untracked/private source, preserve existing gzip
bytes, and fail on missing derived files or inconsistent raw/gzip contents instead
of repairing them. Record the exact committed source, input inventory, copies and
explicit staged configuration/type-file derivations in a hash ledger. Retain its
creation hash outside the ledger and compare before parsing it, after build and
immediately before submission. The ledger is integrity evidence, not a signature
or release approval; preserve failed stages rather than cleaning them up.

No local dependency installation or package data-preparation script belongs in
preparation. Existing dependencies, committed-stage tests and direct Next build
are required. The separately approved remote deployment can install the committed
lockfile with lifecycle scripts disabled. Real build/dependency compatibility and
artifact staging remain T27 acceptance, not facts established by fixture tests.

Plan, prepared, submitted, provider READY and production smoke are separate states.
An approved deployment must name reviewed immutable project/team IDs, verify the
authenticated project's name/root/framework/output settings and relevant production
environment metadata, and repeat that observation before submission. Hidden,
partial or uninterpretable metadata blocks without exposing values. Explicit local
config and public build-variable pins protect the staged artifact selection;
project-variable metadata is not a complete inventory of shared variables or an
atomic lock against concurrent dashboard changes. CLI protocol incompatibility
fails closed; do not install/upgrade the CLI automatically.

Inspect the exact deployment returned by one submission. A successful queued
submission or inspect command exit code does not imply READY, and provider READY
does not establish the running browser/artifact identity. Preserve uncertain
outcomes and inspect that attempt; never blindly resubmit. The old data release
and activation wrappers now refuse execution and obsolete bypass flags. Do not
rewrite web/data-bundle.json, Vercel allowlists or Git history as a deployment side
effect. A data-pointer change needs a separately approved implementation.

The CLI contracts use the official deploy/global options and structured inspection
implementation, plus project/env GET schemas. Upstream support is not proof of the
installed CLI or live configuration. Sources: https://vercel.com/docs/cli/deploy,
https://vercel.com/docs/cli/global-options,
https://github.com/vercel/vercel/blob/main/packages/cli/src/commands/inspect/index.ts,
https://vercel.com/docs/rest-api/projects/find-a-project-by-id-or-name,
https://github.com/vercel/sdk/blob/main/src/models/filterprojectenvsop.ts.

## 2026-09-10: Preserve Comparison Context During Keyboard Retry

T25 browser acceptance reproduced keyboard focus falling to BODY when Retry
replaced its button with a loading state. Before invoking Retry, move focus to
the same postal's named column heading only for a connected, currently focused
keyboard-activated button. The heading stays out of sequential Tab order and is
not a destructive command. Do not change the selected map postal, steal mouse
focus, or schedule a delayed focus reclaim after another action or navigation.

A successful geometry retry proves transport recovery, not route validity. The
published unverified straight-line option remains unverified with its map button
disabled; another column's valid route and measurements remain visible. Browser
acceptance now explicitly distinguishes these states.

The full web suite also caught three stale release-script assertions after T31.
Tests must enforce the current no-install and retired-data-activation policy,
including guard existence and its early return, rather than require reinstating
the unsafe old behavior. See qa/revamp-r1/cross-feature-20260910/summary.json.

## 2026-09-10: Retained Legacy Tabs Are a Release Contract

Ordinary navigation to a new build does not prove an already-open Document can
load its remaining lazy modules. The controlled M17 rehearsal deferred only the
exact legacy map script insertion, verified no earlier request/cache entry, then
activated the current worker and released the actual request against B. The
real404 caused the old global fallback to replace the walk view. Its Reload
button submits an empty GET form and drops the selected postal. Re-entering the
postal recovered the new map; that is not preserved-selection recovery.

The current scoped map-import boundary cannot retrofit JavaScript already
loaded by A. Keeping cached assets also cannot supply an old module never
cached. Next free work is fixture-tested retention of verified previous
immutable frontend assets, with hash conflict rejection and explicit bounds.
Actual previous-release identity, staging and deployment remain separate gates.
No forced service-worker navigation: a recovery strategy must not silently
discard in-progress report drafts. A future global fallback should preserve the
full current postal/share URL, without treating that as a legacy-client fix.

T01 remains PARTIAL. This test used controlled local A/B builds and an explicit
worker update, not a newly verified live deployment or automatic-update timing.
Evidence: qa/revamp-r1/retained-tab-20260910/summary.json.

## 2026-09-10: Pin Bounded Previous Frontend Assets, Not Old Data

An open Document may request a lazy module that its service worker never cached.
Release preparation therefore requires an explicit reviewed previous-frontend
archive and its manifest SHA256. Capture only named existing static/runtime files,
including ESM modules and their licence; never discover builds, copy score data,
or infer that a local build was deployed. At most two builds and 64 MiB of archive
input bytes are accepted. Inventory, path, link, byte and hash checks fail closed.
Current-output URL conflicts also fail; a clean dependency audit cannot implicitly
approve a retained old runtime with an outstanding security advisory.

Serve old files only through fallback rewrites after current filesystem lookup.
This ordering follows the Next rewrites contract and was exercised against the
actual local Next server, including no-store404s for unknown old URLs:
https://nextjs.org/docs/app/api-reference/config/next-config-js/rewrites
Both local and provider builds use the same guarded direct-Next wrapper. The old
PowerShell wrappers remain plan-only in practice until archive forwarding exists;
the documented canonical Python entry accepts the explicit selection. Real source
identity, staging, provider configuration and deployment remain separately gated.

The controlled retained-A slice now passes: the original uncached old map module
returns200 with identical bytes through B's worker, and the same Document/postal
renders four selected features at four viewports. The later navigation to current
B timed out during map startup, with walk text preserved. Do not call that whole
run a pass, infer hardware-only causation, or close T01. The next diagnostic must
capture worker/style/tile progress and the actual failure screen before teardown.

The future global fallback uses an explicit native location.reload button, not
an empty GET form. A separate QA-only fault route proves full query/hash retention
and no reload loop. It cannot change already-loaded A code. No worker-forced
navigation or automatic archive eviction is implemented; either could discard a
draft or strand an older tab. Two retained generations are bounded compatibility,
not indefinite support. Findings, failed attempts, nine inspected captures and
current limits: qa/revamp-r1/frontend-retention-20260910/summary.json.

## 2026-09-10: Keep Route Rendering Independent of Basemap Transport

MapLibre's first load waits for its initial sources. Our selected route waited
for that load, so pending OneMap rasters could consume the startup deadline and
remove a renderer whose local GeoJSON workers had already responded. A controlled
baseline held only real raster requests and reproduced this failure.

Initialize the renderer with the local background and overlay sources, retain the
actual load/worker gate, then attach the unchanged OneMap raster below every
overlay. Do not treat style.load alone as renderer readiness. Keep the existing
startup failure/reload and current-selection visibility tests. A separate bounded
basemap deadline reports partial availability without removing the map. Real tile
completion may clear only that timeout; settled failed tiles, missing routes and
generic renderer errors are not automatic success. Source replacement, retry and
cleanup invalidate old basemap callbacks. Basemap completion itself does not write
route sources or refit the camera.

The corrected browser replay proves route survival, real tile recovery, ordinary
navigation and retained worker failure detection at this local build. It is not
a phone benchmark, a new retained-A upgrade test or release approval. Existing
OneMap attribution, tile source, score data and locked scoring remain unchanged.
Tests use existing dependencies and isolated frontend source, never pipeline work.
Evidence: qa/revamp-r1/basemap-startup-20260910/summary.json.

## 2026-09-10: Current Visibility Ownership and Sticky-Column Focus

Map readiness belongs to the current route, diagnostic context, viewport, gap
focus and renderer generation. A visibility result from the previous render must
not authorize ready during the interval before passive-effect cleanup. Capture a
visibility owner, invalidate it during render and require that owner in both the
route probe and basemap-completion paths. This is a conservative readiness guard,
not a new reason to submit GeoJSON or move the camera.

Comparison keyboard focus must be visible beyond the measured sticky label
column. Native scrolling and CSS scroll padding alone failed in Chromium: the
focused postal button was behind the label. On table focus, adjust only the
comparison panel's horizontal scroll using actual client and sticky bounds.
Do not change selection, synthesize a click or reclaim focus later. Ignore
detached, outside and toolbar targets. Existing Retry focus ownership is retained.

The full isolated suite passes1765/64. The final local browser replay completes
52 functional checks but fails its last audit on five CDP Invalid InterceptionId
command faults. Keep that run failed. It contains no recorded application
exceptions or denied requests, but lacks request-ID/cancellation correlation,
so it cannot establish a clean transport audit. Do not weaken the gate or repeat
the replay without a specific diagnostic correction. CSS text/reflow stress is
not native zoom, a phone benchmark or release approval. No scoring or data change.
Evidence: qa/revamp-r1/cross-feature-motion-20260910/summary.json.

## 2026-09-10: Dependency Auto-Merge Does Not Validate a Vendored Worker

Final fetch discovered Dependabot05effee and85d4c9e, both changing only the web
package manifest and lock. Preserve these remote commits through an ordinary
merge, never a force push or history rewrite. The local T25 test/build receipts
remain attributable to a325f16 and its installed dependencies, not the merged lock.

The new lock declares MapLibre6.4.1, Next16.3.3 and Vitest4.1.11 while installed
versions are6.1.0,16.3.0 and4.1.10. The static worker URL and byte-identity test
still explicitly require6.1.0. A clean install therefore needs coordinated
worker assets, cache-policy references, tests and a fresh build. The bot's package
bump alone does not establish runtime compatibility or release approval. Do not
install, silently roll back the bot, or deploy as part of merging this checkpoint.
T29 remains an owner-bounded release blocker. No pipeline work is needed.
Evidence: qa/revamp-r1/cross-feature-motion-20260910/remote-advance.json.

## 2026-09-10: Refuse Validation Against Stale Installed Dependencies

After a bot advances the lock, test success against older installed libraries is
not validation of the merged dependency state. The supported test, package-build,
release CLI and local QA snapshot entry points now require direct runtime and
development package versions to equal their resolved lock entries. Check before
test execution, data preparation, retention checks or snapshot creation. Parse
metadata without importing dependency code. Invalid or missing metadata fails
with a named signal. Lock formats2/3 are supported; other formats fail closed.

Keep the guard dependency-free so it can be tested while installation is gated.
Its42 native node:test contracts run before Vitest when versions align, and are
excluded only from Vitest discovery, not from the test command. Package/build
fixtures use refusing preparation/retention doubles, never real pipeline work.
The exported low-level buildFrontendRelease retention helper is unchanged; its
CLI performs the version check. Deliberate direct Next/Vitest invocations are not
intercepted. This is neither a transitive dependency nor a byte-integrity audit.

The real installation currently fails on MapLibre, Next and Vitest. Keep that
refusal visible. Prior1765/64 results remain pre-merge evidence; installed
TypeScript success does not certify the new lock or old vendored worker.
Installation, worker/cache alignment and new build/browser validation are still
required before release. No dependency installation or deployment is authorized
by this tooling change. Evidence: qa/revamp-r1/dependency-alignment-20260910/summary.json.

## 2026-09-10: Browser Interception Faults Need Request-Level Evidence

Keep the original page audit failed when its transport faults lack request IDs.
For new diagnostics retain Fetch request/network IDs, command IDs, protocol error
codes and Network terminal events. A canceled tile can explain exactly one
continueRequest Invalid InterceptionId error only with an unambiguous matching
GET OneMap tile and canceled net::ERR_ABORTED event. Missing IDs, redirects,
duplicate owners, timeouts, local-data cancellations, HTTP failures, blocked
requests, runtime exceptions and unfinished requests remain failures. Never drop
the original error from the receipt, even when its mechanism is explained.

Protocol reference: [Fetch request/network identity](https://chromedevtools.github.io/devtools-protocol/tot/Fetch/#event-requestPaused)
and [Network loading failure](https://chromedevtools.github.io/devtools-protocol/tot/Network/#event-loadingFailed).
The16 explained errors in the new controlled probe do not prove the cause of the
five uncorrelated errors in the earlier run. Its four gzip404s, three successful
plain fallbacks and absent optional transit shard are separately recorded.
The five missing terminal page events include the worker request; a rendered
route is not a substitute for worker-target lifecycle telemetry, and missing
page telemetry is not proof that the worker failed. Keep overall audit failed.

Next isolate response-body completion and worker-target ownership before another
bounded replay. Do not rebuild missing protected artifacts or weaken the audit
to obtain PASS. The source/runtime preview is deliberately pre-dependency-merge;
it cannot validate the newer lock. Evidence: qa/revamp-r1/request-audit-20260910/summary.json.

## 2026-09-10: Network Notification Completeness Is Not Download Progress

A missing page Network.loadingFinished notification is insufficient evidence of
an unfinished download or broken worker. The isolated Chromium fixture retained
six404 Response bodies, then drained or canceled them using the same response
objects. Notifications appeared after handling. Four loadingFinished messages
carried CDP timestamps earlier than their response notifications, despite arriving
later at the observer. Keep protocol timestamps and host arrival times separate;
do not use notification arrival as a transfer-completion or app-latency measure.

The same fixture observes a worker entry request beginning in the page session
and completing in an attached child session. Correlate only explicit parent,
target, session, request, URL and event-order evidence. Never join arbitrary IDs
or URLs across sessions. This is an observed Chromium handoff, not a blanket
guarantee across browsers. Worker Network/Runtime observation succeeds here;
Fetch.enable on this worker target is unsupported. The parent interception agent
still observed all three fixture worker resources. A future real-app audit must
verify its own boundary, not assume this fixture covers every worker request.

The first probe's unsupported command and timeout remain failures. The corrected
synthetic probe passes, but neither run repairs or retroactively clears the old
app receipts. Do not regenerate protected gzip variants or add an app workaround
solely to turn a diagnostic PASS. Unused error-body cleanup may be appropriate
resource handling; no speed benefit or production leak has been measured here.
Next prioritize bounded coverage-register cost reduction while dependency/worker
installation remains owner-gated. Evidence: qa/revamp-r1/lifecycle-probe-20260910/summary.json.
Protocol reference: https://chromedevtools.github.io/devtools-protocol/tot/Target/#method-setAutoAttach
and https://fetch.spec.whatwg.org/#concept-body-consume-body.

## 2026-09-10: Preserve Coverage Scan Gates While Reducing Guard Overhead

Use process.memoryUsage.rss() for the read-only coverage reader's budget checks.
It reports the same RSS quantity without collecting unused full-heap statistics:
https://nodejs.org/api/process.html#processmemoryusagerss. Every existing check,
limit, input hash, lookup and classification remains in place. Five new tests
prove fresh RSS observations, cap equality/overflow and live deadline/read/lookup
stops; 138 existing scanner tests remain green.

The old geometry locator timing is small relative to normalization/output. A
fresh 200-record baseline reproduces the previous register bytes exactly, but its
21426 full-memory observations cost only0.234303s of13.487706s wall. This narrowly
scoped change is not claimed as the solution to full-register cost. Its treatment
pilot stops at the unchanged1GiB headroom gate before any data read; no retry or
measured speedup follows. The3842s baseline projected budget still exceeds900s.

Do not weaken the full-scan gate or start a broader pass. Next inspect bounded
retained-fixture normalization/output cost; require headroom and a fresh passing
pilot for any full read scan. This is read-only QA, not scoring or export.
Evidence: qa/revamp-r1/coverage-cost-20260910/summary.json. No current-lock web-suite
or independent peer acceptance is claimed while dependency approval/quota remain.

## 2026-09-10: Index Exact Route Association Without Weakening Validation

The shared web normalizer checked each optional route segment and exposure
fragment by scanning every possible start in every validated route part. A
bounded Node CPU profile on separately synthetic segmented paths identifies this
as significant work. Retained published fixtures intentionally omit route_segments;
their profiles cannot establish its cost in the actual200-record read pilot.

Index exact first-coordinate positions once for each validated part set, then
check every viable occurrence forward and backward within that single part. Keep
all repeated positions, exact numeric coordinate comparison, edge multiplicities,
trust decisions, metric values and fragment/segment diagnostics. Do not introduce
distance tolerance, bridge parts or greedily discard ambiguous starts. Empty
fragment arrays do not need an index. Index memory is proportional to vertices;
many repeated coordinates can still require many comparisons, so this is not a
general linear-time guarantee.

The original matcher fails a new operation-count regression at1051642 coordinate
reads for1023unique-start segments; the index needs6140.37native tests include
29282 brute-force equivalence comparisons and20 complete normalizer/coverage
surface comparisons. The9 profile outputs are identical before/after. Observed
synthetic1024vertex times200.3093/37.9728ms use only3/11calls on a loaded host;
do not use that ratio as a browser, full-scan or population speedup estimate.

The new helper is included in the scanner's compile-4 identity receipt (5source
files and5outputs). Old pilot identity must not authorize the changed code. A
new data pilot still requires headroom and the unchanged900s projection gate.
Eight new web tests remain unexecuted under Vitest until approved dependency
alignment; installed TypeScript and repository integrity pass. No new preview,
pipeline, installation or deployment occurred. Parent-only review; peer quota
remains exhausted. Evidence: qa/revamp-r1/normalization-profile-20260910/summary.json.
Profiler reference: https://nodejs.org/api/inspector.html#cpu-profiler.

## 2026-09-10: Align the Patched Map Runtime Without Replacing Retained Assets

The owner approved dependency and worker alignment. Routine execution of that
approved scope proceeds without another approval question. Data preparation,
pipeline runs, provider activation and deployment are not included.

Install the exact committed lock with lifecycle scripts disabled, then vendor
the package's worker, shared module and license under /maplibre/6.4.1/. Keep
/maplibre/6.1.0/ byte-identical for retained clients. The current map selects the
new worker before construction; cache and header allowlists name both versions
explicitly rather than accepting arbitrary future paths. Do not patch minified
vendor code or clear existing caches to force an upgrade.

Validation: 1765+8matcher+1worker-selection+8worker-cache+3hostile-popup =1785
isolated web tests in64+1=65files, plus42native dependency guard cases. The first
full run failed one five-second timeout with1784passes; an unchanged-assertion
rerun with a15second test timeout passed. TypeScript, integrity and the fresh
build pass. npm audit reported zero known vulnerabilities at this check.
Static attribution remains a local constant, not third-party HTML; popup text
escapes markup, including adjacent dangerous-attribute payloads in all three
transit types. These checks are not a blanket exploitability guarantee.

Do not claim visual acceptance: two browser harness startup errors were fixed,
then both forced-software and default-graphics runs timed out waiting for
Runtime.evaluate. No screenshots were produced. Neither hardware-only nor
software-renderer-only causation is established. The original cleanup query
timed out; the follow-up narrowed query found no remaining owned browser and
stopped no process. Current preview is http://127.0.0.1:4362/. Production and
already-open old clients are not upgraded by this local work.

Evidence: qa/revamp-r1/worker-alignment-20260910/summary.json and cleanup-final/.
References: https://docs.npmjs.com/cli/v11/commands/npm-ci/ and
https://github.com/maplibre/maplibre-gl-js/security/advisories/GHSA-jrc7-96c5-q579.

## 2026-09-10: Do Not Patch Map Readiness From CPU Samples Alone

The current build produced both a failed mobile startup and a successful mobile
observation without an application change. The failed probe stalled before its
own rendered-feature query. Its CPU profile samples included shader/program
construction and the application's readiness watcher, but the separately timed
probe measured35 visibility queries at121.1ms combined (maximum23.3ms). It
rejected24 stale-key results before finding four current-key route features.
That is not evidence for throttling queries or weakening selection ownership.
Keep the existing readiness contract and timeout; no performance fix is claimed.

The successful390x844 capture verifies one observed state, not reliability or a
speed improvement. A further viewport run stopped before browser launch when
free RAM fell below1024MiB; exact free RAM was not emitted. Do not retry under
the same pressure, kill unrelated applications, or equate headroom with a proven
hardware-only cause. Resume bounded viewport/retained-client checks when the
host has headroom. No pipeline or deployment is part of this diagnostic work.

Evidence: qa/revamp-r1/map-stall-20260910/analysis.json, source-anchors.json,
terminal-observations.json and the append-only REVAMP-R1-core-walk log.

## 2026-09-10: Retire Verified-Obsolete QA Servers

When a newer QA preview supersedes a test server, check the live process against
its recorded command, creation time and build identity. Check the current proxy's
upstream dependencies before stopping anything. Prefer an authenticated local QA
shutdown where available, retain its terminal receipt, and verify actual process
exit plus continued health of the retained preview/data endpoints. Never infer
ownership from a port alone, stop unrelated apps, or delete snapshots/evidence.

Applied to obsolete4353/4354 only; current4361/4362 and data4321 remain live. The
old pair's observed resident footprint was10.4140625MiB, not enough to justify
attributing the host pressure to it. Free RAM after retirement was643.55078125MiB,
still below the1024MiB browser/pilot gate. No new run or application fix follows
from this cleanup. Older previews of uncertain current purpose remain untouched.

Evidence: qa/revamp-r1/preview-retirement-20260910/result.json; graceful terminal
receipt at qa/revamp-r1/cross-feature-motion-20260910/preview-2/proxy-terminal.json.

## 2026-09-12: Scope Browser Error Acceptance Precisely

Preserve every raw CDP command fault. Classify Invalid InterceptionId only when
the same owned page/session, command, Fetch ID, Network ID, URL and explicit
canceled ERR_ABORTED event join unambiguously. Unknown, duplicate, redirected,
cross-session, runtime, timeout and connection faults still fail. Reuse the
existing tested transport classifier; do not blanket-ignore an error string.
Runtime/Fetch acceptance is separate from complete HTTP/network lifecycle,
retained-client upgrades, physical-device access and representative latency.
The September12 replay passes53runtime/Fetch checks but retains6gzip404s and
one worker entry without a page terminal, so complete transport remains open.
Earlier uncorrelated failures cannot be retroactively assigned this explanation.

Recovered host memory permits bounded checks again, not bypassing other gates.
The current200-record read-only pilot reproduces prior output bytes but its
9111-second projected budget exceeds900seconds. Do not run the full register.
No application, scoring value, pipeline input or production bundle changed.
Evidence: qa/revamp-r1/resume-20260912/summary.json and appended verification log.

## 2026-09-12: Retained-Tab Compatibility Is Not Release Identity

The controlled retained local A/current B sequence now completes with the current
156-source build and existing pinned29-file frontend archive: same old Document
and postal, first uncached old-module request served by actual Next fallback,
four viewport routes, then a new B Document and selected route. Four cached data
samples and foreign/future cache sentinels survive. No production payload copied.

Treat this as acceptance of that local M17 sequence, not identification of the
live previous release, approval of its old6.1.0 runtime, indefinite retention,
complete network lifecycle, representative performance or publication. Those
release/security decisions must name the actual generation and remain separate.
Do not rerun this same local sequence just because broader release gates remain.

Capture synchronization requires consecutive ready states and matching keys,
Document, viewport and URL at both screenshot boundaries. Preserve transitional
captures and bound attempts. The first failed resize observation remains recorded;
the corrected helper has11tests including the real failed snapshot pair.
Evidence: qa/revamp-r1/retained-current-20260912/summary.json.

### 2026-09-12: Publish Settled Geometry With The Initial Selection

When geometry is already available before the score, use it in the first primary
selection rather than briefly publishing an empty geometry state. When geometry
is pending, retain independent score text and existing stale request/attempt guards.
Do not republish the same selection merely because an already-settled promise was
awaited. Three new page regressions cover ready, missing and rejected geometry;
the isolated full suite passes1788tests. This reduces state churn, not an accepted
latency claim: the instrumented browser pair had heavyCPU/paging. Evidence:
qa/revamp-r1/settled-geometry-20260912/summary.json. No pipeline or release change.

### 2026-09-12: Reopen Walk Usability, Keep Technical Evidence Out Of The Main Card

The owner rejected the information-heavy interface despite prior regression passes.
The normal result now contains destination/category, four walk measurements,
Suggested/MRT-LRT/Bus choices and two actions. Walk details holds uncovered sections,
other stops and map display/layers, not the legacy ScoreCard. Preserve that record
behind About data > Technical record instead of deleting evidence or recalculating
scores. Missing raw saved-category paths disable the corresponding tab; this is not
a guarantee that all other categories contain drawable geometry. Existing normalized
availability and missing-metric handling remain authoritative.

Suggested and a specific transit category can legitimately select the same saved
walk. Name the destination type so a station-named bus stop is not mistaken for an
MRT exit. Do not promise a different route merely because a different tab is pressed.
Shorten preview failure copy and keep retry/back targets separate; this does not
resolve online provider availability. That browser failure-flow check is the next
free UX slice. No new data, pipeline, provider activation or deployment is implied.

postplan.html is the owner's readable current plan; PRODUCT-PLAN.md retains detailed
tickets. Implementation DONE is not owner acceptance. Local headless checks cannot
close native-phone usability or representative performance. Current evidence:
qa/revamp-r1/ux-reset-20260912/summary.json. Isolated tests:1788+3=1791 across65files.

### 2026-09-13: Walk-only scope and explicit preview recovery

Owner decision: remove Suggested, home comparison and About data from the UI.
Only MRT/LRT exits and Bus stops remain. Auto-select the shortest usable saved
walking route, across categories on new search and within the clicked category;
preserve explicit stop/category/variant links. "Closest" is not straight-line
distance or complete nearby coverage. Keep validated identity, metrics and geometry
together. Missing saved geometry is not repaired with invented data.

Home no longer mounts comparison, restores its storage, loads shared lists or
shows the legacy technical ScoreCard. Existing storage and historical evidence
remain intact. T08-T11 are retired, not unfinished acceptance work. GitHub README,
ATTRIBUTION and decisions retain data limitations; required map attribution stays.

Night lighting is automatic but remains zoom/viewport bounded, independently
loaded and cached. No all-island fetch, weather or safety promise. Online stop
previews get one bounded request, HTTP validation, a 12-second body-inclusive
deadline, explicit retry and restoration of the last usable saved selection.
Cross-category failure cannot erase that route or mark the failed stop as its
destination. No successful preview inherits authoritative published scores.

The previous local QA proxy rejected every /api/ request. The new owned preview
permits only GET /api/onemap-route, leaves all other API methods/routes blocked,
and can pass existing OneMap server credentials without copying or logging them.
Controlled provider-failure tests do not prove upstream availability. No provider
activation, data refresh, pipeline work or deployment follows from this change.

## 2026-09-13: Bound OneMap provider transactions on the server

Route previews and postal search share one 10-second server deadline across token
acquisition, the existing single 401 retry, and response-body consumption. The
browser's 12-second preview deadline remains a separate outer recovery boundary.
Caller disconnect aborts upstream work. Even a transport ignoring abort cannot
hold the handler open indefinitely or publish a late token into the shared cache.
Successful seven-day caching and deterministic coordinate-error caching remain;
transient upstream errors, timeouts and cancellations are explicitly no-store.
These bounds are not a distributed/global request quota or a guarantee that a
provider has a route. Existing saved geometry remains the recovery baseline.

The broad completion goal is active again. Local report validation and maintenance
delivery components may progress under the owner's completion request, but no
report intake, external account, scheduler, issue, or deployment is activated by
the implementation alone. Outstanding privacy/account/operator choices were asked
explicitly; physical-device acceptance cannot be supplied by an agent.

## 2026-09-13: Prepare private report validation without fake submission

The owner's completion request authorizes local implementation of provider-neutral
report contracts while T13's account/privacy/operator choices are unanswered.
`web/lib/reports.ts` is not an endpoint or persistence adapter. Both mapping errors
and shelter requests accept a finite point or a cumulative segment up to1200m and
32vertices, with up to1000Unicode code points of untrusted note text. The entire
wire body is bounded to8192UTF8bytes; unknown and server-owned fields are rejected.
The OneMap sanity box, lowercase UUIDv4 request syntax and128-character identifier
syntax are explicit proposed validation choices, not jurisdiction or authenticity
claims. No report reference is established as a real bundle/route by syntax alone.

Canonical content has stable schema order and excludes request identity. Future
storage must separately authenticate retries, verify challenges, transact report/
quota/audit writes and return a receipt only after actual durable commit. Current
fixtures cannot prove any of that. No resident service, privacy notice approval,
moderation authority, backend activation or paid plan is implied by these helpers.

## 2026-09-13: Resolve saved MRT identity before optional online preview

The bounded018956 audit found a saved MRT category default whose best_node has
station/exit/name but no published marker ID. Treating every unmatched ID as an
unstored walk made Bayfront Exit E unnecessarily depend on an online preview.
Resolve this alias only when station/exit/name are unique and agree exactly, the
saved source is a routed default without aliases, and validated connected geometry
has the postal and POI as its two outer endpoints on the stored precision-5 grid.
Reject ambiguous/conflicting identity, disconnected geometry and coordinate mismatch.
Existing exact IDs remain first. Use the same resolver for marker clicks, selected
views and deep links; never create geometry or inherit a candidate's unrelated score.

This repairs one frontend identity gap, not all nearby routes. In the bounded
7-cell public example61stop/exit markers contain6saved destinations and55unstored
destinations;7station-parent markers are excluded. It is not an island-wide count
or evidence of lost data. Online preview success and frozen saved coverage remain
separate capabilities. Expanding stored routes requires separate approved data work.

## 2026-09-13: Prepare monitor delivery with explicit adapter limits

The local delivery module plans one bounded issue body, deduplicates exact notice
IDs and returns delivery acknowledgements only after matching issue and receipt
readbacks. It never rewrites the hash-bound source-monitor state/report pair.
Injected adapters must enforce deadlines, byte bounds, conditional updates and
durable receipt publication. Synthetic tests establish neither live delivery nor
GitHub atomic compare-and-swap support; read-then-PATCH is not atomic. A concrete
provider adapter, preserved state/receipts, owner activation and a real scheduled
receipt are still required. No workflow or public issue is activated by this code.

## 2026-09-13: Keep transit popups to identity

The final popup contains stop/exit name, type and bus-stop code where present,
with MapLibre's native close control. The first implementation collapsed service
details; browser review still found this unnecessary for the requested walk-first
surface. Remove that secondary panel entirely. Route selection remains the single
existing marker action; do not add a second Walk here command. The detailed
formatter remains available to existing non-map consumers, and required basemap
attribution is retained. This is a presentation change, not a route-coverage claim.

Final desktop and mobile viewport checks exercise saved-route identity, category
changes, popup dismissal and failed-preview recovery on the rebuilt preview.
They are headless browser checks with controlled provider failures, not physical
phone, representative latency, service-worker release or production acceptance.

## 2026-09-13: Require explicit source-monitor initialization

The local metadata checker must receive exactly one of `--bootstrap` or
`--previous PATH`. Its Python entry point has the same rule before clock, catalog,
anchor, client or output activity. Bootstrap is for an intentional first history;
it is not recovery from a missing or corrupt predecessor. Previously omitting
`--previous` silently discarded cooldown and notice continuity. Existing verified
exit-0 and exit-1 predecessor restoration remains unchanged. Explicit selection
prevents accidental omission, not deliberate reset, predecessor rollback or loss
of persistent storage. No scheduler, source check or notification was activated.

## 2026-09-13: Do not assume atomic GitHub issue edits

Primary GitHub REST guidance excludes conditional unsafe-method requests unless
the endpoint specifically supports them; issue update documents no expected-body
precondition. The injected `IssueTransport.update` CAS contract is therefore not
a ready GitHub adapter. GET/hash/PATCH/readback can overwrite an intervening edit.
Do not implement that sequence and label it atomic. Before activation, review an
append-only notice protocol on the proposed persistent issue, with authenticated
readback, durable receipt/state pins and bounded ambiguous-write reconciliation.
Posting, schedule, account access and storage remain unactivated. Local fake-CAS
tests prove the abstract contract only, not provider support or live delivery.
Source: https://docs.github.com/en/rest/using-the-rest-api/best-practices-for-using-the-rest-api#use-conditional-requests-if-appropriate

## 2026-09-13: Separate sanitizer defects from application exposure

The observed production build UzVn3WiWA2GW7dtvN27rN still loads MapLibre6.1.0;
it is not the e8Hlhkml4c3i_uMGJdd3P build in the local retained-tab test archive.
Keep the patched6.4.1 runtime and versioned assets in current source. Do not
hand-patch, overwrite or delete older files, or present the local archive as an
actual production rollback/retention archive.

Inert native-DOM probes reproduce adjacent-attribute survival in the old live and
archived sanitizers; current6.4.1 removes it. Scoped review found no untrusted
attribution reaching that sink: the reviewed maps disable attribution control and
use literal attribution. Popup safety separately relies on per-field HTML text
escaping, including aliases; `setDOMContent` does not sanitize a previously built
innerHTML string. Preserve these boundaries with focused regression tests.
This is not proof of site-wide non-exploitability or approval to retain affected
code in a new release. No exploit was sent to production, no events were executed
by the inert probe, and no deployment was approved by a passing security test.
Source: https://github.com/maplibre/maplibre-gl-js/security/advisories/GHSA-jrc7-96c5-q579

## 2026-09-13: Append maintenance notices without unsafe issue edits

Replace the proposed GitHub issue-PATCH compare-and-swap adapter with append-only
comments. The old abstract contract remains historical, not an activation path.
Each immutable notice intent is claimed with exclusive file creation, synced and
read back before its one automatic POST. A received comment ID is retained as
unverified evidence; only an authenticated exact destination/author/body/ID GET
and a create-only receipt readback authorize a delivery acknowledgement. This does
not rewrite the hash-bound monitor state or make the scheduler operational.

A timeout is not proof of rejection. Existing intents permit GET recovery only;
no automatic resend, issue-body replacement or deletion is available. Pin numeric
GitHub author identity separately from a login or installation ID. If the POST ID
is unknown, require one complete list page of at most100comments with exactly one
matching marker/body/author. A next-page link stops for operator review: offset
pagination can skip an existing duplicate when unrelated comments are removed.
Known IDs use direct GET, so most readback failures do not depend on issue size.
Incomplete/contradictory pagination, duplicate/edited/forged comments, orphan
receipts/observations or corrupt journal entries stop without acknowledgement.

The claim is at-most-once automatic attempts while the same intact journal is
retained, not exactly-once delivery, authenticated storage, distributed locking,
rollback protection or power-loss durability. Journal initialization is explicit,
has a unique identity pin, and is restricted to a designated local scratch-state
directory. Ancestors must be trusted and stable; pre-open link checks do not defeat
a concurrent local directory-to-junction substitution. Do not deploy this as an
ephemeral Actions journal or treat deliberate reinitialization as recovery.

The concrete HTTP adapter permits only bounded GitHub comment POST/GET operations,
no redirects/retries, and isolated10second requests. Fixture tests exercise fake
HTTP/subprocess boundaries and real local files, not a live request or a measured
stalled-worker kill. Owner activation, trusted hosted persistence/backup pins,
run-wide pacing/cooldowns, monitor acknowledgement integration and a real scheduled
notice remain required. No issue, comment, secret, workflow or service was activated.

Sources:
- https://docs.github.com/en/rest/issues/comments
- https://docs.github.com/en/rest/using-the-rest-api/using-pagination-in-the-rest-api
- https://docs.github.com/en/rest/using-the-rest-api/best-practices-for-using-the-rest-api
- https://docs.github.com/en/apps/oauth-apps/building-oauth-apps/best-practices-for-creating-an-oauth-app#use-the-durable-unique-id-to-store-the-user
- https://docs.github.com/en/rest/about-the-rest-api/api-versions

## 2026-09-13: Keep Git-hook temporary scans inside the working root

The machine's existing global pre-commit hook invokes an identity scanner with a
temporary scan directory. The d8cc7ee commit completed normally without bypassing
the hook, but its inherited Windows TEMP location was outside the repository.
Before subsequent Git operations, set both TEMP and TMP to the existing repository
tmp directory in that process environment. Do not modify the global hook, inspect
or clean its outside temporary files, or treat a delayed hook as permission to
disable it. This covers child-hook scratch files as well as direct project writes.

## 2026-09-13: Acknowledge delivered notices with immutable checkpoints

Keep delivery and source checking separate. A new acknowledgement command verifies
1..8 independently pinned existing receipts with exact authenticated comment GETs.
It never posts, lists, repairs a journal, checks source metadata or rewrites old
state/report files. Bind each receipt to its original monitor pair, then require
that exact notice to remain pending in the chosen current predecessor. Original
and current state/report hashes are different identities and must both be retained.

Publish a new state/report pair only after verification. Its operation is
notice_acknowledgement, not a new metadata check; success is not a claim that a
source is healthy or current. Change only the selected pending-notice entries
and lastAcknowledgedAt. Preserve evaluatedAt, freshness, observations, ETags,
attempt/success times, revisions, episode identity and retry/cooldown state.
The next checker explicitly selects this checkpoint with --previous. Replay the
allowed transition before publication and during restoration, retaining all
referenced predecessor/origin pairs. Missing/changed references, inconsistent
report contents, impossible clocks and partial publication stop restoration.

Ordinary source reports must contain source and pending-notice content consistent
with their state. Removing an acknowledgement operation label must not downgrade
its checks to a header-only legacy restore. Exact original/current notice matching
is deliberately stronger than normalized body equality; equivalent representation
changes stop for review rather than producing an unrestorable checkpoint.

The independently supplied receipt/journal pins and local report history are
trusted operator inputs. Checkpoint replay proves transition consistency, not
remote authorship again, authenticated storage, recursive ancestry, newest-state
selection or rollback protection. A report hash or comment ID alone is not delivery
proof. Hosted persistence and run-wide delivery pacing/cooldowns still need work;
no scheduler, notification, reporting service or production release was activated.

## 2026-09-13: Persist notice request admission without pretending maintenance is active

All production GitHub notice IO must use one retained, pinned local request ledger
inside the comment journal. Explicit initialization is separate from opening;
absence, corruption, gaps or incomplete request/result pairs never authorize
bootstrap or retry. Reserve exclusively before IO, publish a create-only result
afterwards, retain sanitized cooldown deadlines and link records by byte hash.
Unknown outcomes block later IO, including in the same process. This preserves
uncertainty, not remote headers or outcomes that were never received. Operator
recovery and durable hosting still need a reviewed operational implementation.

The local batch cap is24requests/300seconds per shared object, with ten seconds
reserved for the next worker. Space requests one second after completion, using
monotonic time within a process and retained UTC deadlines on reopening. Stop
rather than sleep through long cooldowns. A successful POST that exhausts the
quota still retains its returned ID; postpone its verifying GET. Admit a new
notice request before claiming the notice, then claim before POST, so a known
local cooldown does not strand an unsent notice. No automatic POST retries.

These guarantees cover participating callers using the same intact journal, not
every use of a GitHub account, other hosts, a rolled-back directory or distributed
locks. A new object resets the run cap, not stored cooldowns; retaining/pinning one
authoritative store is mandatory. At4096requests, stop for capacity review rather
than prune history. Existing local-file trust assumptions remain unchanged.

Acknowledgement is GET-only with respect to GitHub and preserves prior notice and
source evidence, but now appends separate request-budget records. Do not describe
it as filesystem-read-only. No scheduler, account, issue or notice is activated by
this change. Fixture tests cannot substitute for an observed scheduled delivery,
an approved destination or physical-device/resident acceptance.

## 2026-09-13: Keep keyboard recovery anchored to the selected walk

A focused Retry or Back button may disappear immediately after activation. Move
its focus synchronously to the existing postal result heading before changing
state, but only when that button currently owns focus. The heading is not an
extra Tab stop and has a visible keyboard outline. Never focus from asynchronous
completion: subsequent search or Tab navigation belongs to the user. Retain the
existing selection/request-attempt guards so stale requests cannot clear the
current loading state or replace the selected route.

Geometry retry is loading, not evidence that a route was never published. Show
that pending state explicitly. Retain saved geometry through online preview
failure; Back restores it without another provider request. These are frontend
recovery changes, not new route coverage or score computation. The controlled
keyboard browser pass complements the prior pointer checks; it does not replace
native zoom, assistive technology, physical-device or release-specific acceptance.

## 2026-09-13: Keep reset focus visible inside a scrolled result panel

The published-default reset can remove its own button. Notify the parent before
selection only if the reset button owns its ownerDocument's focus; the parent
focuses the surviving postal heading with native scrolling. Do not steal focus
for ordinary choices, missing activation events or another focused control.

Back to walk in the uncovered-section explorer also needs native focus scrolling.
At200% page zoom, preventScroll kept its summary focused but hidden above the
panel's scrollport. Keep the existing close-disclosure behaviour; only the Back
action changes. A focus flag and matching rendered route key alone do not prove
that a user can see either target. Check clipping/occlusion and inspect captures.

The native page-zoom check uses an isolated Chrome profile preference, with
measured CSS dimensions halving and DPR changing from1to2; no CSS enlargement,
pinch scale or device-metrics override stands in for it. It does not claim a
same-document browser-menu/shortcut zoom transition or physical-device acceptance.
Source: https://chromium.googlesource.com/chromium/src/+/lkgr/chrome/browser/ui/zoom/chrome_zoom_level_prefs.cc

## 2026-09-13: Inspect notice history without silently repairing it

Maintenance needs an operator-visible distinction between an unknown POST outcome,
an unverified returned comment ID and a locally recorded receipt. Add a bounded
read-only command over one named, independently pinned local journal. Never infer
that intent-only means definitely sent or unsent, or that a recorded receipt means
the remote comment still exists. Inspection does not supply a trusted receipt pin.

Use the same request-history byte validator as delivery admission, over captured
bounded files. Reject links, hard-link aliases, unexpected objects, malformed or
conflicting companions and changed reads. An unresolved request stays blocked
after any cooldown expires. Request reservations contain no notice identity or
HTTP method; do not invent that association. Report the local problem and preserve
all files, not delete, repair, bootstrap or authorize another POST.

Run with Python -B; neither credentials nor network are needed. This supplies
diagnostics, not operator resolution, authenticated backup, a filesystem lock,
hosted persistence, active scheduling or authorization to operate the service.

## 2026-09-13: Retain observed deployment bytes, not an assumed source rebuild

The actual production HTML build is UzVn3WiWA2GW7dtvN27rN. Authorized Vercel
deployment metadata and byte-equal alias/unique-deployment HTML tie the capture
to the Aug30 CLI deployment. Its nominal commit2a99893 carries gitDirty=1; neither
that commit nor today's clean checkout is an exact recovered source identity.

Preserve captured HTML, assets, headers, hashes and failed collection attempts in
fresh QA. Never replace missing old assets with installed vendor bytes, infer
executable closure from a manifest validator, or treat arbitrary URL-like string
constants as actual requests. The26-test reviewed parser rejects extension-only
filenames, uses context for relative references and records computed URLs as
unresolved. The asset collection remains partial despite24verified responses.

The worker trace is static, not browser acceptance: the inspected default uses
an empty worker URL after Turbopack's file-scheme module URL bypasses an HTTP-only
branch. The observed development shared-import404 does not establish that path
executed. Do not fix or rewrite captured code to make a replay pass. Supersede the
unrun, review-rejected QA replay only after its worker network boundary, falsifiable
outcome and total cleanup deadline are reviewed. Physical-device, retained-client,
security and exact deployment approval remain distinct gates. No deploy occurred.

## 2026-09-13: Preserve old-client evidence without promising to repair old code

The captured production frontend now demonstrates an empty native Worker URL
after a real postal Search. The resulting worker request receives the same HTML
as the document and Chromium rejects its module MIME type. The original query-only
observation never selected a postal; it is an inconclusive diagnostic, not a map
failure. Current source already selects the versioned6.4.1 worker before Map.

Keep captured bytes immutable. Retention can preserve old assets but cannot turn
their broken worker initialization into a working renderer. Release acceptance
must distinguish retaining a document from successfully drawing its route, and
test an honest failure/reload transition to the current version. Never rewrite
captured code, substitute a guessed worker URL or count source-feature metadata
as rendered-map evidence. Do not force navigation that discards unsent work.

The diagnostic uses local HTTP, a transparent Worker observer and a browser-wide
blocking proxy with three worker canaries. OneMap tiles are intentionally blocked;
no uninstrumented live-site, returning-client, phone or performance pass follows.
33offline diagnostic tests and two inspected captures support only the recorded
mechanism. Actual release, reporting infrastructure and maintenance activation
remain separately gated. No pipeline, installation or deployment was performed.

## 2026-09-13: Retry focus and clipped transit controls

Apply the existing owned-focus recovery rule to Retry selection and Retry map:
move focus synchronously to the surviving walk heading or search input before
the activating control disappears. Capture the pending selection before loading;
ignore stale handlers without one. Never restore focus from an async completion,
and do not intercept the native Reload path.

Segmented MRT/Bus controls clip overflow by design. Their focus ring must be
inset and distinguishable on both active and inactive backgrounds. A computed
focus-visible flag is not evidence that the ring can be seen: peer inspection
caught this defect despite the first browser check accepting the button bounds.

At native200% zoom the canvas border box reached400px against an innerHeight399;
its3px outline is inset6px and remained visible. Test its actual inset ring
separately while retaining strict full-box checks for ordinary controls. Preserve
the failed diagnostic and screenshots; never broaden every visibility tolerance
to obtain a pass. Current acceptance covers metric reading, keyboard camera and
Tab exit, not screen readers, real phones, same-document zoom changes or release
approval.15new web tests, six diagnostic geometry tests and the bounded corrected
browser support this narrow fix. No pipeline or deployment was authorized.

## 2026-09-13: Captured-client reload evidence is still incomplete

Use the actual captured production frontend and worker for returning-client
acceptance, not a synthetic current worker on both sides. Begin without a postal
query and let the old native search persist it before ordinary Reload. Bind the
received Document to the top frame, loader, exact requested URL and body hash:
an old worker can refetch root as a normal fetch, so Sec-Fetch-Dest alone is not
an adequate identity check. Preserve existing query/hash and explicitly account
for the current app's additional canonical transit=bus parameter.

The first rehearsal visibly recovered the current route but failed its proof
and a background command. The corrected, independently preflight-reviewed run
timed out inspecting the old document after writing its screenshot, before
switching release. Neither is a returning-client PASS. Keep both failures; no
third replay or cache-policy change based on an unproven hardware/worker cause.
Next diagnostic must identify each command and timeout boundary. Browser
deadlines bound waiting; they do not establish why a renderer reply was late.

Publish structured-redacted traces rather than third-party cookie/address
headers. Keep raw hashes and record the redactions. Local request bounds are
not browser-wide egress limits. These checks do not activate reporting,
maintenance, regenerate saved walks or authorize deployment.

## 2026-09-13: Distinguish a late diagnostic reply from a lost browser

Record payload-free CDP command identity, phase/operation, context, dispatch,
deadline, terminal outcome and late-reply timing. Do not attach a late reply to
a later request or ignore the original timeout. The reviewed diagnostic's
preservation-sentinel command timed out at10011ms and received a reply10962ms
after dispatch; its discarded payload means success/error is unknown. A separate
browser-process probe replied1494ms. This does not identify a renderer, cache or
RAM cause. No release switch occurred and the browser result stays failed.

No further browser replay in this checkpoint. The completion audit identified
authorized product work: provider-neutral report lifecycle/revision/duplicate
guards (T14), followed by inactive maintenance runner integration (T23). Implement
these without endpoints, resident storage, scheduler activation or privacy claims
while the explicit service decisions remain unanswered. This does not shrink the
goal to local helpers; actual services, participants and release approval remain.

Superseded preview4418 is retired, not rebuilt. Killing its verified Next child
caused its parent proxy to exit; the second identity guard stopped rather than
target a missing/reused PID. Keep the original failed cleanup receipt alongside
read-only confirmation of both absences and the current4420/data4340 owners.

## 2026-09-13: Plan report moderation without pretending to persist it

T14 now implements the proposed pending->accepted/rejected/duplicate lifecycle
as pure provider-neutral functions. Initial server metadata is separate from a
resident payload. Require a matching source identity/revision, moderator context,
bounded nonblank untrusted reason, and valid server timestamp. Terminal edits or
reopening are not in the approved proposed lifecycle. Acceptance means review or
consideration, not verified shelter, promised construction or changed map truth.

Duplicate decisions retain the immediate target link. Validate every supplied
same-type target until a pending/accepted/rejected endpoint, rejecting missing,
discontinuous, cyclic or oversized snapshots. The32node traversal cap and1000
Unicode-code-point reason cap are explicit local defensive contract choices.
The traversal cap is not a global stored-chain invariant: a pending endpoint may
later become a duplicate and lengthen incoming chains. Do not claim otherwise.

Return one immutable state/audit proposal and a read-set containing the source's
old revision and every traversed target including the endpoint. A future adapter
must authenticate the actor, serialize authoritative existence/revision checks
with both writes, increment revision for relevant changes and never reuse receipt
identities/revisions. Source-only CAS and ordinary snapshot reads can admit
concurrent A->B and B->A; the local sequential Map fixture is not database proof.
Real target deletion/change races belong to T15/T18 adapter integration tests.

No endpoint, storage, receipt, moderator authorization, retention policy, scheduler
or publication is activated by this model. Reporting/privacy/account decisions
remain open.45new unit cases bring the isolated web suite1945+45=1990 in73files;
the unchanged core UI preview is retained, not rebuilt for this unimported module.

## 2026-09-13: Integrate maintenance without resetting notice identity

The inactive runner joins the existing metadata checker, append-only GitHub
comment journal, persistent request pacing and immutable acknowledgement code.
One new check must start from explicit bootstrap or a pinned predecessor with
no pending notices. Finish unresolved notices through explicit resume first;
do not rebuild a comment using a newer check's provenance. Resume names both
the original check and current state by path and state/report SHA-256.

Deliver at most eight notices per batch. One GitHub budget covers delivery and
acknowledgement GETs: eight fresh notices use 8*(POST+GET+GET)=24 requests.
The transport factory is invoked once after metadata work, so the 300-second
GitHub phase does not expire while the separately bounded check runs. No
overall 300-second or credential-wide/distributed-rate-limit claim is made.

Stop at the first uncertain result. Keep send intent, any received comment ID
and verified receipt; retry means readback/reconciliation, never automatic
re-POST. Clear notices only in a fresh, validated acknowledgement pair. Return
original/current pins and partial receipt evidence after expected local IO
failures; do not advance the selected state or repair partial directories.
Delivery success does not change the source-health result of the check.

Independent review found and corrected implicit networking through a None
metadata client, dropped pins between stages, and escaping publication/recheck
IO failures. Validate consumed predecessor and acknowledgement provenance as
well as before/after pinned bytes. These checks require trusted stable local
storage; they are not an atomic sandbox against a hostile local writer.

No CLI, scheduler, credential lookup, journal initialization or latest-state
pointer is activated. Operation still needs approved cadence/destination and
posting identity, authoritative storage/backup, operator ownership, scheduler
integration and an actual observed delivery. Local fixture tests do not close
those decisions, real reporting, physical-device acceptance or deployment.

## 2026-09-14: Preserve cache evidence without freezing canonical HTML

The captured old worker writes navigation HTML into sgshiok-static-v1 at the
exact origin root URL. A reload-preservation harness must not require that one
entry to retain old HTML forever. Permit unchanged bytes or the exact new
browser-received Document hash and length, already bound to frame, loader, URL
and release identity. This exception does not include query URLs, other origins,
immutable assets, data or unrelated caches. Validate both storage sentinels and
one exact unrelated cache sentinel before switching releases. No app cache
policy changes are implied.24new+23retained=47offline cases pass.

One independently reviewed bounded attempt failed before this preparation:
old-page screenshot after-check timed out, then the browser-version probe also
timed out. The saved PNG has no completed after-bracket. It is an old interface
observation, not a new-release acceptance result. Preserve the failure, discarded
late-reply timing and forced owned-browser cleanup. No replay in this checkpoint.

Our initially added zero-page-in admission gate was unsupported. Microsoft notes
that page-ins can include DLLs and memory-mapped files, not only pagefile reads.
Keep the failed preflight, use the established1GiB memory gate without resampling,
and retain strict command/work/supervisor bounds. Counters are observations, not
hardware causation. Runtime free memory of4076.171875MiB did not ensure a
responsive browser. Do not increase deadlines or claim the current app regressed
from a failure before the current release was served.

## 2026-09-14: Approve GitHub-only weekly metadata operations, reject Cloudflare

The owner explicitly rejected Cloudflare and approved weekly metadata-only checks
to one GitHub issue. Issue34 is the destination; the repository owner operates it.
Monday01:17UTC/09:17SGT is the chosen off-hour schedule. Use standard public-repo
GitHub-hosted Actions, no paid service. GITHUB_TOKEN posts as github-actions[bot]
(API-verified ID41898282), with contents/actions read and issues write only.
No GH_PAT or laptop credential migration. Absent DataMall credentials remain an
explicit credentials_required result; metadata notices never imply input refresh.

Reuse existing bounded checker, append-only journal and acknowledgement contracts.
Select the catalogue's independently recorded gitAnchors only in the hosted adapter;
keep local raw-byte pins as the default. Bind profiles into reports and validate
again between notice IO operations. No input conversion, catalogue rewrite or
profile fallback. No pipeline or deployment job is added.

Serialize all runs. The first manual run alone can bootstrap. Restore the immediate
predecessor's named artifact, including failed attempts; never skip history gaps
or rerun any existing run: deleted newer history is invisible to discovery.
Use new dispatches only with intact ready predecessors. Missing/expired/stopped artifacts require
operator investigation, not implicit bootstrap/resend. Each immutable30day artifact
contains the full retained owned history, not unrelated QA or protected inputs.
Capacity is finite:12,000files,64MiB raw/ZIP and4,096 lifetime notice requests.
Before IO reserve14*1MiB+218*64KiB=27.625MiB, ZIP/manifest overhead and free disk.
Publish the validated ZIP exclusively after staging/readback. Stop rather than
delete history. This is operational continuity, not an indefinite archive or data backup.

One metadata phase permits24requests/300s. Each of at most three notice batches
permits8notices/24requests/300s:3*24=72notice requests per workflow, distinct from
Actions control-plane requests. Job cap25min. Backlogged notices drain before
another check. Uncertain sends preserve evidence and stop; no automatic retry.
Independent review found three activation defects in the first adapter draft;
fix them and test before the first external dispatch. A successful manual run does
not establish natural cron execution. Schedules are best effort; the operator must
notice absent runs as well as alerts. GitHub public inactivity can disable cron.

Phone participation was agreed, not completed. Generic tentative deployment assent
does not identify a tested candidate. Reporting stays disabled pending a private
non-Cloudflare provider decision. Neither approval supplies retention/moderation
policy or waives protected data, device acceptance and release gates.

### Activation and continuity observed, 14 September 2026

0eec7fe is pushed. First manual run34798579347:14metadata requests,16verified
notices,48notice requests,0pending,243.331235985s; checkpoint ready. Normal NEW
dispatch34799037563 restored that artifact:14metadata requests,0notice requests,
0pending,169.734610146s. Both return exit1/source attention, not stopped operation.
The same16source comments survive, distinct from one unrelated welcome-bot comment.
Every archive file hash and state/report pin matches; all157previous files remain
byte-identical in the second162file checkpoint. Metadata outcomes on both passes:
14observed+3credentials_required+4unsupported+3manual=24. No source payload changed.
The approved routine is active, not merely proposed. First natural weekly execution
remains unobserved; manual dispatches do not satisfy that separate evidence claim.

For private reporting, a Supabase Free alternative has been offered for owner choice,
not provisioned or approved. The current plan includes500MB database allowance and
can pause for low activity over7days; quota/paused states must be honest unavailability,
not paid upgrades, fake receipts or artificial keepalive traffic. Provider evidence:
https://supabase.com/pricing and https://supabase.com/docs/guides/platform/free-project-pausing.
No replacement of the rejected Cloudflare service is silently authorized.

Public operations evidence must exclude unrelated personal comments. The existing
commit privacy guard caught a welcome-bot handle in four captures before they were
committed. Retain originals locally, publish explicitly redacted copies with origin
hashes, and query only source-notice bodies in future captures. Do not bypass the
guard or exclude a private identity from scanning. This changes no source notice,
artifact, delivery receipt or service result.

## 2026-09-14: Supabase Free approved; Chrome viewport testing clarified

The owner explicitly selected Supabase Free for private resident reports and
clarified that the available browser is desktop Chrome with resized viewports.
Do not ask them to choose the provider again. Cloudflare remains rejected and
the budget remains $0; neither a paid organization nor paid upgrades is approved.
Responsive browser feedback is not a physical-phone test or phone-speed evidence.
This corrects the prior inference that the owner had agreed to a real-phone session.

Use existing Vercel server routes plus private Supabase Postgres storage and
moderator authentication. ARCHITECTURE records the exact implementation sequence:
bounded existing parser, atomic receipt/idempotency/quota transaction, server-only
access, authenticated allowlisted moderation, whole-read-set revision checks,
expiry, failure recovery, then resident form and owner queue. Prove these against
a designated synthetic backend before real intake, not only fixture plans.

No Supabase connection is configured in the repository. Installed CLI2.111.0
lists no project with SHIOK in its name; this does not prove the owner has no
project under a different name/account. Ask for intended project name/dashboard
URL only. Do not choose an unrelated project or request keys/passwords in chat.
Docker's local Linux engine is unavailable; it was not started or installed.
No project, schema, report endpoint, moderation service or resident data was created.

Provider choice does not silently settle the previously proposed retention,
cap, moderator/absence and backup policies. Keep those decisions visible, while
removing the obsolete provider-choice blocker. Supabase Free has no included
automatic backups/PITR, so the rejected D1 proposal's seven-day recovery is not
a promise for this service. Paused/read-only/quota failures must produce honest
unavailability, with no artificial keepalive, paid upgrade or public-issue fallback.
Source metadata notices continue in issue34; resident reports must never go there.

Official sources reviewed14September2026:
- https://supabase.com/docs/guides/database/functions (transactional RPC, invoker
  defaults and explicit execute revocation; RLS alone does not secure functions).
- https://supabase.com/docs/guides/getting-started/api-keys (server-only secret keys).
- https://supabase.com/pricing (Free plan and backup limits).
- https://supabase.com/docs/guides/platform/free-project-pausing (availability limit).

FINDINGS
1. Provider choice is now complete; private reporting itself is not connected.
2. Existing79validation/lifecycle tests do not establish database confidentiality,
   concurrency or durable receipts. No additional service PASS is claimed here.
3. Project identification is the next owner setup action. Account/project names
   and Free plan must be confirmed before any remote schema mutation.

DISAGREEMENTS
1. Desktop Chrome viewport resizing is not physical-phone acceptance. This is a
   correction of our earlier interpretation, not disagreement with the owner's choice.

## 2026-09-14: Private report storage on the designated Supabase project

Owner supplied the existing project name sgbuslaobu. The configured Supabase
environment already accesses it; no token was copied from chat into a file.
The project is healthy in Singapore, its organization plan is free, and existing
transit tables are private. Do not rename, migrate or change that transit schema.
Owner-disclosed credentials must be rotated; never retain their values in public
evidence, commits or application logs. Cloudflare remains unused.

Install reporting separately in shiok_reports, with a single service-role-only
public.shiok_report_submit_v1 RPC. Tables have RLS with no public/authenticated
policies or grants. The schema is not a Data API exposed schema. The function is
security invoker with a fixed empty search_path, not public SECURITY DEFINER.
The server secret bypasses RLS, so future HTTP/moderator authorization is still
mandatory; the management PAT must never become a browser/runtime report key.

Admission serializes on one control row before checking identity and both daily
counters. Exact proof/content retries return the same receipt without charging
again, including at the quota cap. Wrong proof/content conflicts, expiry cannot
resurrect the identity, and new submissions stop at100/day,5/bucket/day,500pending
or5000retained. The opaque bucket must come from future server HMAC, not a claimed
client IP. Approved policy time, allowed bundle and cleanup health are mandatory
activation controls, currently unset with enabled=false.

The CLI-created candidate20260914082919 was tested inside rollback transactions.
Management API assigned version20260914085103 on application; the local new file
was renamed byte-identically to that version before commit. SQL SHA256:
9de35faa5275c5c10706167195df81f1832a246b2d336adab192fd1b6a046604.
One prior remote migration is preserved. Readback confirms0reports and0quota rows;
existing five transit table column/constraint/RLS definitions remain unchanged.
The new three no-policy advisor INFO entries are expected default denial, not a
reason to grant resident SELECT. No report WARN/ERROR was returned by the advisor.

Two rollback experiments exposed the report validator's acceptance of NUL, which
PostgreSQL JSON processing cannot represent. Reject NUL as invalid_note rather than
strip it, silently normalize text or return an opaque storage error. Literal
backslash-u0000 text is unchanged. Keep the maximum-body fixture meaningful by
using escaped SOH instead: identical serialized byte cost, no changed size limit.
Failed experiments remain in report-storage-20260914, not replaced with PASS.

Server transport validates the existing report contract, hashes the separate
retry secret, forbids credential redirects, bounds success bodies to1024bytes and
shares one8second budget across provider/body processing. No logs or automatic
retries. Malformed success, lost replies and timeouts are outcome_unknown, since
the database may already have committed. This is a store adapter, not route.ts.

Fourteen actual PostgreSQL rollback groups and116isolated web tests pass, with
42dependency guards. The36transport tests and1NUL regression extend the79existing
report tests. Real concurrent/HTTP tests, moderator authentication/queue, cleanup,
deletion/tombstones and resident composition remain. The limits are implemented
but inactive; this is not approval of the remaining retention/operations policy
or a deployed reporting feature. No scoring, export, input changes or deployment.

FINDINGS
1. Project identification is resolved; the private disabled schema is applied,
   not merely proposed. Existing transit record contents were not read or changed.
2. Corrected the NUL validation/storage mismatch before installing the schema.
3. Same-ID and quota semantics are proved sequentially on PostgreSQL. Genuine
   concurrency, timeout-after-commit HTTP recovery and moderator access remain
   separate tests; do not inflate their status from an atomic-lock design.

DISAGREEMENTS
1. Broad account credentials are not application authorization. Keep management
   tokens out of the reporting runtime and rotate the credentials disclosed in chat.

## 2026-09-14: Stop the mistaken sgbuslaobu integration

Correction to the preceding project-designation entry: the owner mentioned an
existing project, but did not designate that unrelated app as SHIOK's database.
The agent inferred approval incorrectly and installed reporting objects there.
The owner explicitly stopped that use and will create a dedicated SHIOK project.
Supabase Free remains the chosen provider; the project-identity gate is open.

Do not access sgbuslaobu (ajvenxqkedajbrbnnfko) for SHIOK again. The server adapter
rejects this destination before transport. The three historical remote scripts
abort before reading credentials, creating output directories or making requests.
Keep their original bodies and result files as historical evidence, not recipes
to rerun. Never derive a new target from those old receipts or mere account access.

No public reporting route, resident UI or runtime Supabase configuration was
connected. The existing remote schema was last verified disabled and empty;
this stop does not re-query, delete, migrate or reactivate it. Removing only the
mistaken additions requires separately approved cleanup. Existing transit data
and shared account credentials must not be altered to stop this integration.

The earlier project-list check used a different locally configured PAT. Checking
the exact supplied PAT returned the same ten accessible project names, with no
SHIOK-named project. The owner subsequently confirmed one does not yet exist.
Do not preserve tokens or their comparison hashes in public evidence.

FINDINGS
1. The wrong target existed in operational scripts and current-state docs even
   though no public report endpoint was wired. Both paths required correction.
2. Historical test success cannot substitute for approval of the project target.

DISAGREEMENTS
1. None with the owner's stop instruction. The earlier designation claim was
   an agent error, not an authorization supplied by the owner.

## 2026-09-15: Pin reporting to the dedicated SHIOK project

The owner supplied https://ztjilsfgoephcdcsgcks.supabase.co. Management API
verification confirms name sgshiok, ref ztjilsfgoephcdcsgcks, organization
ixonsqiqglwriirutigr, Singapore ap-southeast-1, ACTIVE_HEALTHY and Free plan.
This explicitly selected project replaces no other app's data. The unrelated
sgbuslaobu project was not accessed, cleaned up, reactivated or migrated.

web/lib/report-project.json is the non-secret target record. The adapter accepts
only its exact origin, not any syntactically valid Supabase hostname. Setup also
requires that exact project argument and verifies project name, organization,
region and Free plan before schema operations. Account access, historical test
receipts and a publishable key do not authorize selecting another project.
The three older wrong-project scripts remain retired before IO.

Existing schema SQL passed all14PostgreSQL groups inside a rollback transaction
on the new project. The before/after catalog and migration history were empty.
Management API then applied it once as version20260914161526. The canonical
migration file was renamed, byte-identically, to that native version; no duplicate
CREATE migration or remote history repair was added. Earlier files/results retain
the old filename as historical evidence in Git. SQL remains6849bytes with sha256
9de35faa5275c5c10706167195df81f1832a246b2d336adab192fd1b6a046604.

Readback: three private RLS tables, service-role-only security-invoker RPC,
enabled=false, no allowed bundles/policy approval/cleanup approval, zero reports
and zero quota rows. Advisor returns three expected INFO no-policy notices,
no report WARN/ERROR. Do not add permissive policies to silence default denial.

Live Data API probes prove the supplied publishable key belongs to this project:
public submission fails401/42501; private schema access fails406/PGRST106;
server-secret submission fails503/PT503 while intake is disabled. Table/control
state is unchanged after the probes. Existing server key was used only in memory
for this verification; no credential was created, committed, stored as a runtime
environment value, or sent to another project. The management PAT is not a runtime
key. The provided database connection string contains a password placeholder,
so no direct password connection was attempted or needed for this setup.

This closes dedicated-project setup, not reporting delivery. Public submission
handler, genuine concurrent admission/uncertain-commit tests, moderator sign-in
and private queue, cleanup/retention and resident UI remain. No frontend deployment,
paid upgrade, source refresh, scoring/export or locked-artifact mutation occurred.
The map and saved walks do not depend on report service availability.

FINDINGS
1. The correct dedicated project now has verified private storage. No unrelated
   project is an allowed fallback for either the adapter or setup script.
2. Real HTTP access-denial tests extend the earlier SQL-role and mocked transport
   evidence; they do not claim successful resident or moderator acceptance.
3. Exact-target restriction fixes the prior adapter's acceptance of other valid
   Supabase project origins. SQL content and published artifacts did not change.

DISAGREEMENTS
1. None with the dedicated project choice. A publishable key is intentionally
   public, but cannot authorize private report writes; management PATs and server
   secrets must remain outside browser code and public records.

## 2026-09-15: Finish build and ship; anonymous report HTTP boundary

The owner explicitly resumed the complete build-and-ship goal. Project setup is
not completion; resident composition, private moderator access, deletion/retention,
failure acceptance and the exact frontend release/deployment remain in scope.
This does not authorize modifying frozen inputs or running a scoring/export job.
Physical-phone participation cannot be substituted by desktop viewport resizing.
Core-map shipping is independent of reporting activation: absent report readiness
must leave intake disabled without preventing the map from operating.

POST /api/reports is now a default-disabled Node handler. It validates the exact
configured HTTPS origin, custom proof header and strict bounded JSON wire body,
rejects public reads and preflight CORS, and makes one storage attempt inside a
single10s upload/storage deadline. All outcomes are no-store. Server configuration
uses only the pinned dedicated project and a modern server secret, never an
account management PAT, NEXT_PUBLIC value or client-selected provider.

Trust x-vercel-forwarded-for only in explicitly configured Vercel production or
preview production-Node deployments; fail closed on standalone/local servers and
missing, list, scoped or malformed IP values. No arbitrary forwarded-header or
loopback fallback. Canonical IPv4/mapped IPv6 and IPv6 /64 are network buckets,
not resident identities. Daily server-HMAC buckets avoid sending raw IPs to the
report database. Refresh that day after body upload, before storage dispatch.
Database/server clock and midnight-boundary alignment still require distributed
acceptance; the per-bucket limit is not a per-person guarantee.

Add a bounded warm-instance request shield before storage, including attempts
that replay, conflict or fail body/proof validation: six/network/minute and
sixty total/minute, with no unbounded key collection. This is not distributed
request-cost enforcement. Atomic database admission limits remain separate;
global abuse, cleanup and moderator controls still gate production intake.

Independent security review found that generic upstream503 was previously treated
as definite unavailability. Corrected: gateway failure after commit is unknown,
and only an exact bounded PT503/reporting_unavailable PostgREST envelope confirms
pre-admission rejection. No automatic retry or replacement report identity. The
browser must create and retain request identity, canonical payload and retry proof
before the first attempt, and reuse all three when recovering an uncertain save.
No private content/proof/IP/credential/provider exception is logged or returned.
Hosting-platform access logs are not covered by the application no-log property.

Sources checked15September:
- https://vercel.com/docs/headers/request-headers (ingress-owned forwarding header).
- https://vercel.com/docs/environment-variables/system-environment-variables
  (deployment identity; headers alone are not a trusted-runtime assertion).

FINDINGS
1. The endpoint is implemented without enabling intake or needing another project.
2. Generic503 handling was an inherited uncertain-commit defect; it is explicitly
   corrected with a simulated commit/gateway-failure/manual-replay regression.
3. A warm-instance rate shield does not close distributed abuse or retention gaps.

DISAGREEMENTS
1. No disagreement with finishing and shipping. A successful helper or focused
   suite alone does not establish resident or release acceptance.

### Owner policy update, 2026-09-15

The owner answered "Use 30-day retention instead" to the proposed private-report
operating policy. Replace the90-day retention proposal with30days after receipt.
The remaining stated boundary is private reports without resident accounts,
contact details or photos; the owner reviews the queue weekly, and intake pauses
when cleanup is unhealthy or limits are reached. This is a policy decision, not
proof of physical deletion. Implement a new migration rather than editing the
already-applied90-day migration. Do not rewrite or delete any existing report to
make that migration pass: conflicting existing expiry rows require an explicit
safe handling decision. Keep intake disabled until deletion, replay-after-expiry,
moderation and distributed failure acceptance are complete. Do not ask the same
retention/provider question again. No paid backup or artificial keepalive is
authorized; recoverable copies require separate retention/deletion safeguards.

Implementation: CLI generated20260914235445; native application assigned
20260915000630. The migration was renamed byte-identically to match that history,
SHAe6ae291c54796909aaf79f19613e8a1ee78f1ed2b8788f4e87d0a1435934f4c6.
Ten PostgreSQL check groups passed before and after apply. Old migration bytes,
private grants, invoker/search-path/timeout boundary and disabled/empty state
remain intact; three expected default-deny advisor INFOs, no WARN/ERROR.
The existing management session credential was explicitly passed to the pinned
project helper; it was not assumed to be the same PAT previously pasted in chat.
No token was saved, no other project accessed and no runtime intake configured.

Independent client review additionally caught two new implementation defects
before publication: no-referrer policy on a same-origin POST nulls Origin, and
a later denied retry could erase a preceding uncertain save. Use referrer:''
with same-origin policy, and retain cumulative uncertainty per envelope until
receipt confirmation. The six added denial-after-unknown tests pass. These fixes
are explicit findings, not silently hidden behind the earlier green mocked tests.
Browser semantics reference: https://fetch.spec.whatwg.org/#append-a-request-origin-header.
Database execution reference: https://supabase.com/docs/reference/api/v1-run-a-query.
Supabase changelog index was checked; no relevant query/migration breaking change
was identified among the current entries. No extensions, auth or realtime changed.

Correction within this checkpoint: the real Chrome152 loopback capture did NOT
reproduce the predicted Origin:null contrast. Both old and new options sent the
exact local Origin without Referer. The preceding claim of a confirmed browser
defect is withdrawn; the explicit policy remains a spec-consistency choice.
The inherited gateway503 uncertainty and cumulative denied-retry uncertainty are
confirmed defects covered by tests. Preserve the failed expected-contrast receipt,
initial harness failure and separate successful owned-process/listener cleanup
verification. This header-only probe is not reporting end-to-end acceptance.

### Thirty-day cleanup and bounded retry identity, 2026-09-15

The owner's 30-day policy remains the release contract. Implemented it without
permanent request tombstones: new request IDs use RFC9562 UUIDv7 timestamps plus
74 random bits; separate proof remains 32 random bytes and saved receipt IDs
remain UUIDv4. New admission permits the preceding24hours and five minutes of
future skew. The database samples receipt time after its singleton lock. Matching
saved receipts survive the initial window and paused intake until expiry.

Why the table requires exactly720hours, not merely at most30days: an authorized
short-expiry insert could be purged while its request ID still passed initial
admission. The new validated constraint and request-time constraint reject that
counterexample without rewriting existing data. Expired-row cleanup atomically
advances a global, monotone time floor, so normal30day purge cannot recreate an
old request even after clock regression. Early moderator/privacy deletion before
the initial24hour window closes still needs a bounded tombstone mechanism; do
not pretend this implements it or store permanent resident-derived identities.

V2 binds each HMAC abuse bucket to the UTC date sampled by HTTP and checks the
same day after acquiring the database lock. A queued midnight request is refused
without splitting the network quota; saved-receipt recovery does not debit again.
Old V1 execution is revoked even for service_role. No silent compatibility path.

Private cleanup deletes only expired reports and quota buckets older than UTC
yesterday. Owner/scheduler executes it; the application cannot purge content or
rewrite health/floor/failure fields. Ordinary delete errors roll back both phases
and persist a content-free failure latch. Actual cancellation/session loss is a
separate case: outer scheduler timeout and health monitoring still need acceptance.
Set statement_timeout before invoking cleanup, not only inside the function.
The26hour stale-success gate remains; no cron extension/job is installed here.
Daily scheduling permits one job interval beyond expiry, while outages and
recovery copies can extend physical retention. No exact30day erasure guarantee.

Both native migrations are applied on the dedicated empty/disabled Free project:
20260915010921_shiok_report_cleanup and20260915013223_restrict_rls_event_trigger.
The latter fixes global advisor WARNs: platform public.rls_auto_enable was
executable by resident roles. Its HTTP400 event_trigger response was not evidence
that exposure was harmless. Revoke only PUBLIC/anon/authenticated execution,
preserving body, owner/service grants and automatic RLS trigger. Independent
review approved this exact change;6actual rollback groups and post-apply readback
confirm it. Advisors now report no WARN/ERROR and3intentional private-table INFOs.
No broad advisor waiver, privilege escalation, auth configuration or paid service.

Validation:23cleanup SQL groups,6ACL groups,476focused tests across6files,2387
isolated web tests across77files plus42dependency guards, and installed TypeScript.
Focused tests overlap the full suite. 2219 +168 =2387; no map/browser speed claim.
SQL rollback acceptance is not actual concurrent-session/scheduler acceptance.
Keep intake disabled until those tests, resident form and moderation are complete.
The full build-and-ship goal remains active; this is not deployment completion.
Evidence: qa/revamp-r1/report-cleanup-20260915 and the appended REVAMP-R1 log.

FINDINGS
1. Exact30day expiry plus bounded request validity closes replay-after-purge and
   short-expiry/direct-insert holes. UTC date binding closes queued-midnight quota
   splitting; these are explicit corrections, not claims based on passing mocks.
2. Global advisor inspection found unnecessary platform helper execution grants.
   The narrow restriction removes both WARNs while automatic RLS remains working.
3. Cleanup is applied and tested but not scheduled; resident submission remains off.

DISAGREEMENTS
1. No disagreement with30days. Expiry is not a physical-erasure deadline, and
   a daily job plus outages cannot promise deletion at the exact expiry instant.
2. Function-local timeout and rollback fixtures do not prove actual cancellation,
   distributed abuse limits or concurrent safety. Those release gates stay open.

## 2026-09-15: Operate daily private-report expiry cleanup

Keep the owner's30-day policy: exact720-hour expiry after receipt, followed by
deletion on the next successful daily run. Migration20260915023644 installs
pg_cron1.6.4 and an initially inactive job. Activate the exact job separately,
only after actual scheduler and concurrency acceptance. The applied operation
enabled job1 at17:17UTC/01:17SGT with a30s outer statement timeout, after initial
zero-row cleanup. This does not enable intake or approve resident activation.

Nine actual distinct-backend races and one outer cancellation pass; three real
scheduler cases verify normal deletion, caught error and canceled deletion.
Namespace-transformed actual function bodies were used, not an invented cleanup.
Temporary schemas/wrappers/jobs were removed. Production reports/usage remained
zero; activation changes only cleanup health/floor and the reviewed job state.

Use the supported cron.alter_job API, not new direct-update grants on cron.job.
Activation verifies job ID, name, host/port, database, role, command and schedule
in one explicitly checked SERIALIZABLE transaction; conflicts fail without retry.
Read both cleanup_failed_at and cleanup_verified_at for health: cron may report
succeeded after the function caught a deletion error. Statement cancellation
rolls back the latch too, so retain the26hour stale-success admission guard.
Natural daily execution and end-to-end health monitoring remain unobserved/open.

FINDINGS
1. Real contention preserves one receipt/debit and rejects conflict/expiry across
   actual blocked sessions, including expiry reached while waiting.
2. Actual scheduled cancellation restores both delete phases and all health/floor
   writes. Ordinary failures instead persist the explicit failure latch.
3. The first activation attempt assumed direct cron table locking privileges.
   Its42501 preceded all writes; serializable activation through the supported
   function corrects that assumption without widening permissions.

DISAGREEMENTS
1. No disagreement with30days. Expiry and physical deletion are distinct; daily
   intervals and outages cannot promise erasure at the exact expiry instant.
2. Neither a cron succeeded label nor synthetic form receipts establish a
   functioning resident service. Moderation, monitoring and release work remain.

## 2026-09-15: Keep unfinished resident reporting off the public map

Integrate the real in-memory composer with bounded point/section selection and
original published-bundle context. Never silently retarget an open report or
replace its identity after an uncertain write. Explicit review precedes sending;
the same report is retried, and a receipt means stored, not accepted as map truth.
Warn before losing unsent or uncertain work. Notes, context and retry proof stay
out of storage, share URLs, telemetry and public issues. Expiry copy is30days.

Keep RESIDENT_REPORT_UI_AVAILABLE=false in the default page until private
moderation, monitoring and integrated navigation/browser acceptance pass. Server
admission stays independently disabled; the UI switch is not authorization.
Hide the entry instead of leading residents through an unsendable report. Map
padding measures only the visible report/walk panel; preserve the existing refs.
Cross-route SPA departures on browsers without cancelable Navigation API still
need a guard; do not treat ordinary unload tests as complete navigation coverage.

FINDINGS
1. The composer and Home integration add real review/retry/receipt behavior,
   frozen location and stale-callback protection; they do not activate storage.
2. Parent review corrected active-panel measurement and removed an unfinished
   public entry. The default map exposes no dormant feedback handler.
3. Standalone browser work achieved21 runtime checks and8 captures, but cleanup
   failures prevent an overall runner PASS. Original failed receipts remain.
4. Earlier database-checkpoint.json mislabeled combined HTTP traffic as
   managementRequestArithmetic: it is244Management+45PostgREST=289total calls,
   not289Management calls. The original record is preserved and corrected here.

DISAGREEMENTS
1. No disagreement with30days. Report implementation and mocked receipts are
   not a launched service; release and authenticated moderation still remain.

## 2026-09-15: Private moderation database and authentication boundary

Install service-role-only queue/context/decision gateways into the dedicated
SHIOK project, with the owner allowlist initially empty and resident intake off.
Before a gateway call, the Node server must verify the exact token with the
pinned Auth `/user` endpoint. Only verified actor/session/expiry are forwarded;
user-editable metadata never authorizes access. Every database operation then
checks the independent allowlist, live session, account ban/deletion and expiry.
Shared authorization row locks make revocation serialize with a decision.
This is not protection against a compromised service secret, which remains trusted.

Require READ COMMITTED explicitly. A singleton row lock cannot refresh an old
REPEATABLE READ snapshot, so a caller using that isolation could otherwise
approve conflicting duplicate edges from different snapshots. All duplicate
targets and endpoint revisions are compared in order while holding the same
control lock as submission and cleanup. Decision and private audit commit together.
The audit expires with its source report, without extending the30-day retention.
Read a source independently of its old duplicate chain; a purged target must not
make a still-retained source impossible to inspect. Limit target traversal to32.

Migration20260915041505 is installed; its bytes match the reviewed CLI-created
candidate20260915034739.39SQLgroups and six unsupported-isolation entry rejections
pass before and after installation. These are rollback synthetic identities,
not successful real Auth logins or overlapping moderation race acceptance.
No real owner, Auth user/session or report exists; intake remains disabled.
The isolated web suite is2482+49=2531tests in78+1=79files, plus42dependency guards.
The94focused tests overlap that suite and must not be added to it.

FINDINGS
1. Implemented atomic private moderation and bounded queue/context reads, with
   audit retention and server Auth verification. No public browser DB grants.
2. Independent review found two defects before apply: stale-snapshot isolation
   and source inspection depending on an expired/overlong target chain. Both
   were fixed and covered by executed SQL tests; the first23-test checkpoint
   did not cover them and is not a complete acceptance claim.
3. Owner sign-in/enrollment, HTTP/queue UI, actual Auth-to-RPC flow, overlapping
   moderation/revocation races and release acceptance remain. This is not T17 done.

DISAGREEMENTS
1. A lock plus sequential green tests is not proof of concurrency safety across
   arbitrary transaction isolation. Unsupported modes now fail explicitly.
2. Authentication alone is not authorization; this helper does not enroll a
   moderator, enable reports or establish a launched private service.

## 2026-09-15: Content-free cleanup health, not a cron-success shortcut

Use a bounded local collector for the pinned SHIOK project. Verify identity and
Free organization first, then issue one fixed read-only diagnostic query. Never
read report rows or expose cron return_message, arbitrary errors or credentials.
GETs require200; the Management query POST requires201. No redirects, retries,
file-stored token, or arbitrary endpoint/query input. Bound response bytes and
the complete child process to30seconds, including stalled network operations.
This is not a scheduled alert service; do not store a broad account PAT in
GitHub Actions merely to automate it. A narrower deployed monitoring boundary
and actual owner alert delivery still need implementation and acceptance.

Require matching job settings, a fresh success timestamp, no failure latch and
agreement with the latest completed scheduled execution. A cron success alone
can hide cleanup's caught failure. No natural execution is unobserved, not healthy.
The first live attempt failed on a timestamp ahead of the local clock. A separate
read-only probe measured a9ms lead at millisecond precision (9.873ms from the raw
timestamps), with one visible job and zero runs. RLS was not hiding scheduler data.
Allow at most five seconds of database-clock lead, but keep all cleanup/run events
strictly at or before that database sample. Evaluate freshness using the later
of the local and database clocks; this never extends the26-hour gate. This is
metadata clock handling, not a tolerance for differing hashes or score values.

The revised live collector correctly returns unobserved with exit1, fresh cleanup,
intakefalse and no first natural run. Its acceptance wrapper exits0 because that
specific observed state was expected, not because cleanup is proven healthy.
61health tests plus41docs/integrity tests pass. The original failed receipt and
the earlier95-test checkpoint remain; seven clock regressions raise95to102.

FINDINGS
1. Content-free health collection is implemented and accepted against the actual
   dedicated Free project. It changes no database settings or report content.
2. Parent review fixed an incorrect HTTP200-only assumption before the first
   live run. Live acceptance then exposed and corrected the zero-clock-skew
   false alarm. Both would have been missed by the initial green fixture suite.
3. Job1 has not yet executed naturally. Alert delivery is not active; the report
   service, owner UI and exact frontend release remain unfinished.

DISAGREEMENTS
1. A collector acceptance pass is not a healthy-cleanup or launched-monitoring
   claim. The actual CLI still exits1 for its explicit unobserved state.
2. No disagreement with30-day retention. The clock correction neither changes
   that policy nor authorizes scoring, data repair or a new release.

## 2026-09-15: Private moderator HTTP and receipt-specific reconciliation

Connect the installed SQL gateways to three POST-only private routes: queue,
context and decision. Require same-origin JSON and an explicit bearer verified
with the dedicated project's Auth endpoint. The database independently checks
the allowlist/live session on every operation. Cookies and user-supplied actor,
session or revision-read-set fields do not grant access. Enablement is separate
from resident intake and remains off. No runtime credentials or accounts were
configured, no Supabase calls were made and nothing was deployed this checkpoint.

Keep keyset timestamps at full microsecond precision; only the lifecycle planner
receives normalized millisecond times and absent optional fields. A decision uses
the command's expected revision, reads the complete target chain and submits its
ordered read set to the atomic SQL write. Context is available independently so
a moderator can reconcile a lost acknowledgement without another decision POST.
A timeout after dispatch is outcome_unknown. A later conflict or absent queue row
does not prove the earlier write failed. The future UI must retain that uncertainty
until a trusted read resolves it, including when data is expired or no longer there.

Bound upload/Auth/RPC completion to15seconds, each store operation to8seconds and
request bodies to8192bytes. The original256KiB reply cap rejected a valid25-row
decided queue page: independent probe312829bytes; regression fixture356404bytes.
Use384KiB (393216bytes), above the conservative25*(8192+6000+1024)=380400 allowance.
The per-token30 and total60 warm-instance attempts/minute are only pressure limits,
not a distributed quota. All responses are private/no-store; no provider errors,
tokens, request IDs, retry proofs or quota buckets are emitted by these routes.

Review also found NUL reasons passed the local lifecycle contract even though
PostgreSQL cannot store them; reject before IO. Reject empty non-final stream
chunks consistently in upload, Auth and store readers. This is stricter than a
generic ReadableStream contract, not a demonstrated exploit against live networking.
Finite regressions produced417passes/2failures before guards and419passes after.
The HTTP deadline test proves pending at14999ms and uncertainty at15000ms, before
the store deadline at16000ms; the earlier version could pass on the wrong timer.

Current acceptance:419focused tests in4files,2531+242store+81HTTP+1lifecycle+1Auth
=REDACTED_HISTORICAL_TOKEN web tests in79+2=81files, plus42dependency guards. Focused tests
overlap full and are not added to it. TypeScript passes. The earlier2854-test
snapshot, failed regression receipt and worker test-correction history remain
recorded. Both subagents completed scoped implementation/review and are closed.

FINDINGS
1. Private HTTP and receipt-specific reconciliation are implemented and tested;
   none of these fixtures establish real owner Auth or a launched report service.
2. Corrected inherited NUL admission, insufficient valid-page capacity and the
   misleading deadline test; strict stream-progress regressions are red/green.
3. Keep owner login/queue UI, real Auth and overlapping database acceptance,
   report navigation, alert delivery and exact frontend release open in the goal.

DISAGREEMENTS
1. No disagreement with30days. Expiry remains exact720hours, followed by the next
   successful daily cleanup; it is not a claim of physical deletion at expiry.
2. More passing fixtures do not make the product shipped. Core-map release remains
   independent of reporting activation, with its own acceptance still required.

## 2026-09-15: Private owner sign-in and review console

Keep the owner console separate at /moderation, off by default. Use the existing
owner's email/password Auth flow with a server-only email traffic filter, exact
token verification and independent database allowlisting/live-session checks.
The email setting is not authorization. Do not introduce resident accounts,
public signup, auto-enrollment, refresh tokens, cookie authority or persistent
browser credentials. Owner email/enrollment and real Auth acceptance remain open.

Keep private geometry local: a north-up coordinate preview sends no report
coordinates to a basemap provider. Queue25 reports at a time with exact cursors;
do not silently cap access at2,500 when retained capacity is5,000. Accept/reject/
duplicate each requires an explicit confirmed command. Unknown writes permit
receipt-specific status reads, not automatic retries. Pending or missing results
cannot prove an earlier write failed. A terminal result is current saved state,
not proof of which attempt or moderator caused it.

Clear content and credentials on sign-out, page departure and session expiry.
Expiry alone may retain an opaque receipt/revision in memory for reconciliation
after login; explicit departure discards that after a warning where possible.
Synchronously clear restored React DOM before unhiding it. Include selected
content and recovered audit reasons in the exact720hour visibility deadline.
Physical deletion remains the next successful daily cleanup, not instant expiry.
Login6/minute; logout6/tokenhash and30total/minute per warm instance are pressure
limits, not global quotas. Failed remote logout still clears this browser without
claiming server revocation. A lost login acknowledgement may leave an Auth session;
no automatic retry or unverified cleanup guarantee is made.

FINDINGS
1. Implemented the private console and existing-owner login/logout.182session +
   233client +33console +21route/cache tests =469;2856+469=3325 isolated tests in
   81+4=85files, plus42dependency guards. TypeScript and41docs tests pass.
2. Review corrected page-restoration privacy, recovered-audit expiry, unbounded
   logout dispatch, hidden later queue pages and focus jumping to the page top.
   Client login bounds now match server254-character email/1024-byte password.
3. Chrome synthetic acceptance:30checks/eight inspected captures, visible local
   canvas and correct focus/recovery/private DOM clearing; owned browser exits0.
   Earlier fixture import/icon errors and the TypeScript failure are preserved.
4. No report project calls, enrollment, runtime secrets, intake activation, new
   production build/deployment, pipeline runs or protected-data changes this step.

DISAGREEMENTS
1. No disagreement with30-day retention. Exact expiry and physical cleanup remain
   distinct; a successfully rendered fixture is not a launched private service.
2. Synthetic page-transition dispatch tests synchronous DOM behavior, not a real
   BFCache hit. Real Auth/overlapping database acceptance, alert delivery and the
   independent core-map release still require completion under the active goal.

## 2026-09-15: preserve supported artifact representations in release staging

The first real immutable stage exposed an overly strict gzip prerequisite.
The existing frontend accepts plain JSON after an optional gzip404, except for
transit H3 tiles, which are compressed-only. Preserve existing plain bytes when
that optional companion is absent. Omit plain bytes only after validating an
existing matching companion. Corruption, differing content and missing logical
references still stop preparation; overlay tiles still require plain JSON.
No data regeneration or mutation is authorized by this packaging correction.

Use the public `next build --webpack` option in the committed release wrapper.
Installed Next16.3.3 Turbopack requires a shared root for linked dependencies;
the earlier QA-only root override is not an exact release build. Do not use
private environment overrides. Sanitize the build environment and test the
actual resulting output before any deployment; compiler choice is not acceptance.
Reference: https://nextjs.org/docs/app/api-reference/cli/next and
https://nextjs.org/docs/app/api-reference/config/next-config-js/turbopack#root-directory.
Evidence: qa/revamp-r1/core-release-20260915/checkpoint.json. The30-day report
policy is unchanged and private reporting does not block core-map preparation.

### 2026-09-15: Finalize interrupted release staging without recopying payloads

An interrupted scratch copy may be verified in place against independently read
committed source and frozen artifacts. Do not derive expected hashes from that
scratch copy. Require an explicitly pinned source revision, exact files and
directories, matching bytes, no links or generated build/dependency trees, and
stable HEAD through the final pass. Write only a new exclusive success ledger;
never repair a mismatch or replace a stranded ledger. This is a quiescent-input
contract and current equality proof, not atomic protection against hostile writers
or proof that the interrupted invocation succeeded.

Candidate2 passed this check without recopying. Preserve its original failed
receipt. The regular verifier also now checks HEAD after its staged hash pass.
Build preflight must verify the approved dependency junction before compiler use.
Bind subsequent compiler output and served responses separately; the stage ledger
does not cover generated .next files and is not deployment approval.
Evidence: qa/revamp-r1/release-finalize-20260915/actual-d0jk_tz3/stage.json.
No pipeline run, frozen-data mutation or report-retention change is authorized.

### 2026-09-15: Validate the production compiler, not only unit tests and tsc

The first exact Webpack build exposed global-only selectors in a CSS module.
Scope the MapLibre root selector to the existing mapCanvas element and vendor
descendants below it. The29selector changes preserve every other stylesheet byte.
Tests now run Next's actual pure-selector plugin, including the rejected old
selector and all nine app/component CSS modules. Do not add the full MapLibre
stylesheet to the first-load layout or disable compiler validation.

The next frontend-only build compiled that fix but rejected14helper value exports
from app/page.tsx during generated route type checks. Ordinary tsc had not caught
that contract. Keep the reserved page entry limited to the route component;
colocate the byte-identical implementation and testable exports in app/home.tsx.
Move existing implementation-level tests with it and separately test the route
entry and its exact component identity. Do not silence generated route checks.

Compile new committed frontend snapshots without repeatedly copying immutable
release data. Such a build is frontend-only, not a complete deployable stage;
served-data identity and final package assembly remain explicit later checks.
Never modify or relabel the earlier candidate, ledger or failed-build receipts.
Evidence: qa/revamp-r1/release-finalize-20260915. No pipeline processing, input
mutation, report activation or deployment is part of these compiler corrections.

## 2026-09-15: Stream the verified source package without restaging data

Assemble release source from the successful frontend snapshot and the existing
immutable data stage. Select only pinned manifest entries and validate their
byte hashes while streaming; do not enumerate private payloads or copy the data
into another working tree. Reject traversal, links, conflicting members and
unsupported stage origins, including a future previous-frontend inventory that
this source-package path cannot preserve. Never silently discard retained assets.

Use one USTAR/gzip stream, split after compression into100MiB parts named
`.vercel/source.tgz.partN`, with SHA1 upload references and SHA256 evidence.
This follows the source-archive protocol in Vercel CLI commit
6331571e2fe14de31a01d00deead9e7a349e53a6:
https://raw.githubusercontent.com/vercel/vercel/6331571e2fe14de31a01d00deead9e7a349e53a6/packages/client/src/utils/archive.ts
The supported archive behavior is documented at
https://vercel.com/changelog/split-tgz-is-now-the-default-cli-archive-deployment-behavior .
Do not infer account quota availability or backend acceptance from local format
compatibility. It is source for a remote build, not the local compiled BUILD_ID.

Choose compression level1 for this bounded local packaging path. The same
133717600-byte prefix took52.407s at level6 and18.297s at level1, with larger
level1 output; caching and host pressure prevent treating this as a controlled
speedup measurement. A single prefix cannot separate fixed, file and byte costs.
Set a1800s full-run cap with an independent1830s process owner instead of treating
a proportional extrapolation as a promise. Full observed total512.829s passed.
Verify the whole resulting stream without extraction before claiming completion.

The five-part archive is only release preparation. Existing public data and
production stay unchanged. Reports retain the approved30-day policy but remain
disabled until private operational acceptance; publishing and feature activation
are separate decisions. Evidence: qa/revamp-r1/source-package-20260915.

## 2026-09-15: Consume the verified source archive without another data stage

Use the existing five compressed parts directly with binary POST /v2/files,
then one POST /v13/deployments referencing their SHA1 values. The installed
CLI's api --input path decodes UTF8 and is not a binary upload transport;
the repository's prior publisher restages/builds instead of consuming these
parts. A small Python HTTPS consumer preserves bytes and validates the pinned
receipt, part hashes and reviewed request hash before external writes.

The consumer has no default execution, credential discovery, automatic retry,
redirect following or alias operation. Scratch must be a fresh direct child of
repository tmp, outside existing stages and archives. Sanitize error receipts;
never include credentials or untrusted provider response text. A timeout or
invalid create response is an unknown outcome, not permission to retry: inspect
the remote before further writes. Truthy API error fields fail closed even when
the response also contains otherwise valid deployment identity fields.

Caller approval and an owned process deadline are mandatory. Creating a preview
still performs external writes and starts a remote build. A created deployment
is not proof of READY, exact served source, quota availability, or browser
acceptance. Do not add undocumented response fields as substitute ownership
checks; inspect the actual deployment after creation. Reports remain disabled.
Preview approval, production publication and report activation are distinct.

Protocol references:
https://vercel.com/docs/rest-api/deployments/upload-deployment-files
https://vercel.com/docs/rest-api/deployments/create-a-new-deployment
Evidence:qa/revamp-r1/source-package-20260915/deployment-consumer.json.
27synthetic tests pass; independent final review has no blocking findings.
No upload, build, deployment, pipeline run, protected-data write or repack was
performed to validate this consumer. Backend acceptance remains unproven.

## 2026-09-15: Correct preview authorization and preserve moderation pagination

The owner's explicit instruction to complete the build and ship work authorizes
a bounded preview in the existing SHIOK project. The assistant's later unanswered
preview question was an unnecessary additional ceremony, not a user prohibition.
Independent review confirmed this distinction. Verify the exact archive, project,
target, Hobby plan and disabled reporting as engineering preflight, then execute
once and inspect that deployment. Do not confuse preview creation with production
promotion, browser acceptance, or permission to invent an owner login. No paid
upgrade, pipeline work or protected-data changes are authorized by this correction.

A fetched moderation page's continuation belongs to the server result, not its
remaining visible rows. Decisions and expiry may remove every row without
removing later reports. Retain only the exact end timestamp and receipt ID, not
the old report body; preserve this cursor through save/reconciliation/expiry.
Clear it when requesting a new page, on failure and when the session clears.
SQL keyset filtering does not require the boundary report to remain present.
Evidence:qa/revamp-r1/ship-continuation-20260915.

## 2026-09-15: Shipping authorization and acceptance exceptions

The existing build-and-ship mandate supplies deployment authorization; T28 must
not ask for that blanket permission again. T27 engineering checks and applicable
T26 user/device acceptance still apply. If a required check cannot be completed,
describe the specific unmet check and risk for an owner limited-release decision.
That exception accepts a named limitation; it does not turn unperformed tests
into passing evidence. Private-report activation and pipeline budgets remain
separate. Review caught contradictory wording between the task board and T28;
the execution ticket now agrees with this distinction.

## 2026-09-15: Dispose failed preview bodies and validate production environment

A failed walking-preview response has no useful route body. Cancel that unused
body without waiting for cancellation or replacing its original HTTP status.
Success parsing and the existing request/body timeout remain unchanged. Four
red regressions established missing disposal; the six new cases also preserve
successful data and absent-body handling. This is resource ownership, not a
claim that persistent socket leakage or a performance improvement was measured.

An actual unauthenticated preview retry returned401; missing credentials alone
would not have established that result. Keep saved-route recovery usable without
pretending every marker has a saved or online route. Reports remain disabled.

Vercel's normal preview-to-production promotion rebuilds under production
environment variables. Use a documented staged-production build without domain
assignment to validate the actual production environment before switching traffic;
do not infer production identity from this preview or guess REST flags. This
decision does not execute a build/promotion or waive returning-client/T26 checks.
Reference:https://vercel.com/docs/deployments/promoting-a-deployment
Evidence:qa/revamp-r1/ship-continuation-20260915/interaction-01/postflight.json.

2026-09-17 - Building-height data source decision for shadow/shelter research:

The owner approved using URA's Building Height Control layer (data.gov.sg, `d_0720d955bce304046d173d9e2a309652` for Master Plan 2025, GeoJSON, free forever under the Open Data Licence, same ingestion pattern already used for other data.gov.sg sources in this pipeline) as the building-height proxy for a future shadow/shelter feature, having confirmed via web research that Singapore has no free as-built LiDAR/3D building survey (OneMap's own 3D viewer has shadow analysis, but that dataset is not confirmed downloadable/free at full-island scale). The height-control layer gives per-zone permitted maximum height as either `NUMBER OF STOREYS` or a direct metres value (`HT_CTL_TYP: "METRES BASED ON SHD"`, e.g. `36m SHD`), not an as-built survey. URA's published floor-to-floor standard (1st storey 5.0m, other storeys 3.6m, top storey 3.6-5.0m depending on GPR) converts storey counts to an approximate metre height. This is a permitted-height proxy, not measured building height; error is expected for older/shorter buildings built below their zone's current permitted cap. Combined with the existing free Master Plan Building footprint layer and a free pure-Python solar-position library (pysolar or pvlib, both offline/no-API), this makes 2.5D shadow-casting technically buildable at $0, but remains unimplemented; estimated 1-2 months of engineering, gated on tree-canopy geometry (NParks currently only publishes species/LAI tables, not crown polygons) and void-deck geometry (no dataset found; existing `covered_linkway` may already capture some void-deck paths and should be checked before assuming new data is needed). No code, pipeline stage, or scoring formula has been implemented for this yet; this decision only fixes the data-source approach for when that work starts. This is a research/decision-log entry only; it does not score, export, mutate public data, protected QA evidence, deployment, or locked weights.

2026-09-18 - Postal-universe v2 recurring 72h retry loop (owner-approved, executed):

Owner explicitly approved a recurring loop ("keep polling... hit the 72 hours period again and again and no downtime", "machine will definitely be on") to keep chipping at the remaining 475 NEEDS_GEOCODE postals across successive OneMap token windows, with a mandatory self-stop and self-cleanup rule. Corrected an earlier scoping error before building: `pipeline.geocode_universe.py` searches OneMap by 6-digit postal code only (`searchVal: postal`), not by address text -- there is no "better candidate text to feed OneMap" mechanism. What Overture Maps actually contributes is direct candidate coordinates for postals it has SG address rows for, bypassing OneMap entirely for those matches; `pipeline.overture_addresses.py` itself explicitly documents Overture as "candidate only until raw archive, hash/provenance, dedupe, coordinate validation, and attribution review pass" -- so Overture matches are logged for owner review, never auto-promoted to READY_TO_SCORE the way an OneMap-confirmed SUCCESS is.

Built `tmp/geocode_v2_cycle.py` (one cycle per invocation) plus `tmp/geocode_v2_cycle_run.bat` (working-directory/env wrapper) and registered Windows Task Scheduler task `SHIOK-GeocodeV2-Cycle` (`schtasks /create ... /sc DAILY /mo 3 /st 19:15 /sd 21/09/2026`, next run 21 Sep 2026 19:15 SGT, exactly 72h after today's OneMap window). Each cycle: (1) checks Overture SG address data against the current remaining NEEDS_GEOCODE list at zero OneMap cost, logging matches to `qa/revamp-r1/geocode-v2-loop-20260918/overture-candidates/` for review only; (2) runs a bounded `geocode_universe_gaps()` OneMap retry capped at the documented 250-call limit, auto-promoting genuine SUCCESS results into a freshly versioned universe parquet exactly as the manual run did; (3) never touches frozen v1 or the separately-running full-batch rescore's inputs/outputs. State (cycle count, latest universe path, consecutive-zero-progress counter, consecutive-error counter, full history) persists in `qa/revamp-r1/geocode-v2-loop-20260918/state.json`.

Stop conditions, each of which makes the cycle script delete its own scheduled task via `schtasks /delete /tn SHIOK-GeocodeV2-Cycle /f` before exiting: (a) NEEDS_GEOCODE reaches 0; (b) two consecutive cycles find zero new OneMap successes AND zero new Overture matches (free sources exhausted for now); (c) a hard cap of 10 cycles (~30 days) regardless; (d) two consecutive cycle errors. The owner can also force-remove the task manually at any time with the same `schtasks /delete` command, independent of the script's own logic.

Verified before registering: state.json seeded with cycle=2 and a history entry for the already-completed manual cycle 1 (476->475, 250 HTTP requests, 1 SUCCESS, run outside this script directly via `pipeline.geocode_universe`); the Overture cross-reference function was test-invoked standalone (zero OneMap cost) and found 1 real candidate coordinate match among the 475 already, logged as evidence only, not promoted. This does not score, export, publish, mutate frozen v1, or touch the running rescore's inputs/outputs; it does not alter locked weights.

2026-09-18 - Postal-universe v2 bounded geocode retry (owner-approved, executed):

Owner explicitly approved and directed immediate execution ("i give green light... complete phase 1 and phase 2... auto promote") of a bounded retry against the 476 `NEEDS_GEOCODE` postals in frozen v1 (confirmed via `tmp/batch-plan-20260916.json` v1_universe.status_counts). Used the existing `pipeline.geocode_universe` tool (never repairs frozen v1 in place; requires explicitly versioned output). Ran dry-run first (`--dry-run`, 0 HTTP requests, confirmed queued_postals=476), then a real bounded run: `uv run python -m pipeline.geocode_universe --input processed\postal_universe_candidate_full_registered_geocoded.parquet --output processed\postal_universe_candidate_full_registered_geocoded_v2.parquet --summary processed\postal_universe_candidate_full_registered_geocoded_v2_summary.json --db raw\geocode_cache_v2.db --limit 250 --retry-cached-failures --confirm-bounded-geocode`. Respected the documented 250-call token-authenticated OneMap cap (decisions.md line 621) exactly: 250 HTTP requests made, 1 SUCCESS, 249 confirmed still NOT_FOUND on retry with unchanged address text. Result: needs_geocode_after=475, ready_to_score_after=123968 (was 123967). New versioned universe written to `processed/postal_universe_candidate_full_registered_geocoded_v2.parquet` (124,443 rows, gitignored local artifact, not committed) and a fresh versioned geocode cache `raw/geocode_cache_v2.db`; the original frozen `processed/postal_universe_candidate_full_registered_geocoded.parquet` was not touched (confirmed by distinct output path). This is the "promotion" the owner approved: a new candidate-universe file with the 1 newly-resolved postal marked ready-to-score, not a scoring/export/publish action.

1/250 (0.4%) resolving matches the low hit-rate expectation set by prior evidence (P379/§1131: 2/2 similar retries either mismatched to a different postal or stayed NOT_FOUND). Overture-sourced candidate evidence (`pipeline.overture_addresses`, a genuinely new-candidate-text source rather than a bare retry) was considered for the remaining 475 but deferred: no local Overture archive exists yet, a fresh pull would require a new remote download competing for disk/network/CPU with the currently-running full-batch rescore (PID 72436, Stage 2, started 2026-09-17 23:25:44), and any newly-sourced candidates still could not be OneMap-validated this session regardless, since the 250-call window is now exhausted. The remaining 226 never-attempted plus 249 confirmed-NOT_FOUND (475 total) need a second bounded batch after the documented 72-hour token refresh, optionally combined with Overture-sourced candidate text at that time for a better hit rate than a bare retry. This does not score, export, publish, mutate frozen v1, or touch the running rescore's inputs/outputs; it does not alter locked weights.

2026-09-19 - Correction: OneMap "250-call window" assumption was wrong; postal-universe v2 OneMap-retry lever now exhausted:

Owner directly challenged the 2026-09-18 entries' assumption ("we sure onemap window exhausted??"). Verified against the raw cached OneMap documentation text itself (`qa/verification/P203-onemap-candidate-controls.md` line 25: "Users onboard the token-based authentication will have a higher API call limit capped at 250") and found two errors in the prior entries: (a) that sentence names token-AUTHENTICATED usage, but `pipeline.geocode_universe.fetch_onemap_postal` never sends an Authorization header or token -- confirmed by reading its source and by a live probe (`GET /api/common/elastic/search?searchVal=018956...`) that returned HTTP 200 with correct real results despite an inline `"error": "Authentication token missing"` field, i.e. the public/unauthenticated tier works fine and is what this tool actually uses; (b) no time window (daily/72h/per-token) was ever stated for that 250 figure in the source documentation at all -- the 72-hour figure only describes token validity/refresh, an unrelated fact the prior entry incorrectly conflated with the call-cap. The actually-tested, documented constraint in this codebase is sustained request RATE (`pipeline/config/params.yaml` `onemap.highest_sustained_clean_rate_rps: 1.0`, halved to `derived_client_throttle_rps: 0.5` for safety margin, from a real empirical ladder probe, `logs/onemap_probe.csv`), not a total-count-per-window cap.

Ran the remaining batch same day rather than waiting until the originally-scheduled 21 September: `uv run python -m pipeline.geocode_universe --input processed\postal_universe_candidate_full_registered_geocoded_v2.parquet --output processed\postal_universe_candidate_full_registered_geocoded_v3.parquet --summary processed\postal_universe_candidate_full_registered_geocoded_v3_summary.json --db raw\geocode_cache_v2.db --limit 475 --confirm-bounded-geocode` (reusing yesterday's cache DB, `--retry-cached-failures` intentionally omitted so the 249 already-confirmed NOT_FOUND postals skipped instantly at zero HTTP cost; only the 226 genuinely-untried postals spent real requests). Result: 226 HTTP requests, 0 new SUCCESS, needs_geocode_after=475 unchanged. Milestone: all 476 original NEEDS_GEOCODE postals have now been queried against OneMap's live search index at least once -- 1 total SUCCESS (from the 2026-09-18 run), 475 confirmed NOT_FOUND. Retrying the same unchanged 6-digit postal-code query against OneMap has 0% further expected yield; this lever is exhausted for these specific postals regardless of how much time passes, since nothing about the query or (most likely) OneMap's own index for these old records is expected to change.

Fixed `tmp/geocode_v2_cycle.py`'s OneMap step to `retry_cached_failures=False` (was `True`) so the still-running `SHIOK-GeocodeV2-Cycle` scheduled task (2026-09-18 loop entry) does not waste future cycles re-asking confirmed-dead queries; each future cycle's OneMap step will now correctly no-op (near-instant cache skip) unless the input universe itself gains new NEEDS_GEOCODE rows, which it will not on its own. Re-ran the Overture cross-reference (zero OneMap cost, unaffected by any of the above) and confirmed the same single candidate persists: postal 756935, source `OpenAddresses/Singapore Land Authority` (via Overture), lon 103.81298 lat 1.46010, address_rows=1 with a ~1.5m bounding-box spread (a precise single-point address, not an averaged cluster) -- logged to `qa/revamp-r1/geocode-v2-loop-20260918/overture-candidates/cycle_02_overture_candidates.json` for owner review, still not auto-promoted per the tool's own validation caveat. State updated in `qa/revamp-r1/geocode-v2-loop-20260918/state.json` (cycle 3 next, consecutive_zero_progress=0 since Overture found something this cycle even though OneMap did not). The scheduled task itself is unchanged (still fires 21 Sep 19:15 SGT next) and its only remaining real function going forward is the recurring free Overture check -- which is correct, since that is genuinely the only lever with any remaining expected value for these 475 postals. This does not score, export, publish, mutate frozen v1, or touch the running rescore's inputs/outputs; it does not alter locked weights.

2026-09-19 - Scheduler deleted, postal 756935 promoted, separate bigger finding flagged (owner-approved, executed):

Owner correctly questioned the scheduled task's continued value ("confused why do we still need scheduler bro?"). Root cause: `pipeline.overture_addresses.DEFAULT_OVERTURE_PATH` is a hardcoded, pinned S3 release path (`s3://overturemaps-us-west-2/release/2026-07-22.0/theme=addresses/type=address/*`), not a live feed -- re-querying it every 72h returns the identical result forever, no new discovery happens without a manual code change to point at a newer Overture release. Combined with OneMap's confirmed exhaustion (this file's other 2026-09-19 entry), there is nothing left for a recurring poll to find. Ran `schtasks /delete /tn SHIOK-GeocodeV2-Cycle /f`, confirmed deleted. `tmp/geocode_v2_cycle.py` and `tmp/geocode_v2_cycle_run.bat` remain on disk but inactive (no trigger); not deleted from disk, since decisions.md is append-only and code cleanup was not separately requested.

Owner approved promoting the single Overture-sourced candidate found earlier ("ye si approve"): postal 756935, lon 103.81298065 lat 1.46010005, source `OpenAddresses/Singapore Land Authority` via Overture. Completed the review pass the tool's own "candidate only until raw archive, hash/provenance, dedupe, coordinate validation, and attribution review pass" caveat requires, before promoting: ran `pipeline.overture_addresses` with `--archive-raw --confirm-overture-addresses`, producing a hashed raw archive at `raw/cded7259e2c1aedf9c2146d5ae4ae3fb107a6b37e3424257bca929eda20ab5ca/overture_addresses_sg_postcode_candidates.parquet` (123,883 rows, sha256 in the path itself); confirmed the coordinate falls well inside Singapore's bounding box (the report's own computed bbox: lat 1.207-1.470, lon 103.611-104.059); confirmed `address_rows=1` with a ~1.5m bounding-box spread (a precise single point, not an averaged/noisy cluster). Wrote `tmp/promote_756935.py` (one-off, mirrors `pipeline.geocode_universe.apply_success_to_row`'s coordinate-transform pattern but tags `coordinate_source=overture_candidate_sla_reviewed`, a distinct value from any OneMap-sourced record, preserving honest provenance) and ran it: wrote `processed/postal_universe_candidate_full_registered_geocoded_v4.parquet` (needs_geocode_after=474, ready_to_score_after=123969), input `..._v3.parquet` untouched. Scoring this postal is still deferred until the separately-running full rescore finishes, same reasoning as the 2026-09-18 promotion.

Separate, unscoped finding surfaced by the same `--archive-raw` run, flagged to the owner but explicitly NOT investigated or acted on: Overture's SG address data covers 123,883 of 124,443 (99.5%) of our whole postal universe, not just the 476-postal gap. Comparing Overture's independently-sourced coordinates against our EXISTING already-scored coordinates found 416 records with >100m deltas (93 with >250m, 23 with >1000m) -- meaning some already-`SCORED` records in the live universe may have coordinate accuracy issues Overture reveals. Separately, `comparison.new_from_overture=1433` -- 1,433 postcodes Overture has that are not in our current 124,443-postal universe at all, and `current_missing_from_overture=1993` -- 1,993 of our postal codes Overture does not have. This is a materially different, larger question (whole-universe coordinate QA and completeness) than the 476-postal NEEDS_GEOCODE gap this thread of work addressed, and would need its own separate scoping/approval before any action, following the same candidate-source-first + owner-approval pattern already established. This does not score, export, publish, mutate frozen v1, or touch the running rescore's inputs/outputs; it does not alter locked weights.

2026-09-19 - Coordinate-mismatch investigation Phase 1 executed (owner-approved, read-only):

Owner approved Phase 1 only of the 2026-09-19 coordinate-mismatch investigation scope (published as an HTML report via postplan, https://86rfn5ioiit0.postplan.dev). Categorized the existing 416-outlier list (from the same-day Overture comparison, no new API calls) by `coordinate_source`, then compared each source's outlier rate against its total population across the full 124,443-record universe (`processed/postal_universe_candidate_full_registered_geocoded_v3.parquet` column counts). Result, written to `qa/p2-1-gap-register/coordinate-mismatch-phase1-20260919.md`:

| coordinate_source | total | outliers>100m | outlier rate | delta max |
|---|---:|---:|---:|---:|
| osm_addr_postcode | 7,174 | 250 | 3.48% | 26,004.4m |
| postal_universe_onemap_2020 | 18,406 | 160 | 0.87% | 1,942.8m |
| hdb_existing_building | 13,436 | 5 | 0.04% | 222.2m |
| ura_no_dwelling_units | 83,432 | 1 | 0.001% | 109.5m |
| sla_dwelling_information | 1,420 | 0 | 0% | -- |
| onemap_search_bounded_geocode | 100 | 0 | 0% | -- |

Hypothesis ("one source disproportionately produces large deltas") confirmed strongly: `osm_addr_postcode` is 5.8% of the universe but 60.1% of all outliers, at 4x the outlier rate of the next-worst source and ~90x the rate of `hdb_existing_building`; it also uniquely produced the extreme tail (all 23 of the >1000m outliers, including both the 26km and 15.9km worst cases). `postal_universe_onemap_2020` has a smaller but non-trivial 0.87% outlier rate, worth a lower-priority Phase 2 pass. Phases 2-4 (manual verification, correction-policy decision, gated re-score) remain unapproved and unstarted; this entry covers Phase 1 only. This does not score, export, publish, mutate frozen v1, or touch the running rescore's inputs/outputs; it does not alter locked weights.

2026-09-19 - Coordinate-mismatch investigation Phase 2 executed, Phase 3 proposed (not decided), Phase 4 explicitly deferred:

Owner said "do phase 2 and 3 and 4 while waiting for rescore". Executed Phase 2 (manual verification of the 23 >1000m outliers) as scoped -- report at `qa/p2-1-gap-register/coordinate-mismatch-phase2-20260919.md`. Method: 3 records independently triangulated against third-party postcode-lookup sites via web search (streetdirectory.com/straitsdata.com for 079000, zip.nowmsg.com for 207663, ipostalcode.com for 757869 -- all three confirm Overture's coordinate and contradict our existing `osm_addr_postcode`-sourced one); the remaining 20 assessed via Singapore's public postal-district convention and specific landmark knowledge (no map/GIS tool used). Result: 11 of 23 have a confident-to-moderate verdict that Overture is correct and our existing coordinate is wrong (all 11 are `osm_addr_postcode`-sourced, consistent with Phase 1); 12 remain genuinely uncertain (deltas 1-3.8km where both coordinates plausibly sit in the same district) and are NOT given a forced verdict, including the one exception sourced from `postal_universe_onemap_2020` rather than `osm_addr_postcode` (postal 627871).

Phase 3 ("decide a correction policy") was explicitly scoped as an owner decision point, not something to execute unilaterally -- a proposal was presented to the owner (correct the 11 high/moderate-confidence records to Overture's coordinates tagged `coordinate_source=overture_verified_manual_review`; leave the 12 uncertain records and the remaining 393 sub-1000m outliers untouched pending further review) but has NOT yet been confirmed as of this entry.

Phase 4 ("corrected re-score") was explicitly NOT executed despite the owner's "do phase 2 and 3 and 4" instruction, because this investigation's own 2026-09-19 scope document states it "must not run alongside the current full rescore" -- and the full rescore (PID confirmed via Get-Process python) was still actively running at the time of this request. Flagged this constraint back to the owner rather than silently executing or silently skipping it. This does not score, export, publish, mutate frozen v1, or touch the running rescore's inputs/outputs; it does not alter locked weights.

2026-09-19 - Phase 3 corrections applied, Phase 4 completion-trigger registered (owner-approved, executed):

Owner approved the Phase 3 proposal ("green light, approve") and asked to schedule Phase 4 for right after the rescore finishes ("can we schedule phase 4 to after the rescoring? thats the purpose right" -- confirmed yes). Applied the 11 approved corrections via `tmp/apply_phase3_corrections.py`: wrote `processed/postal_universe_candidate_full_registered_geocoded_v5.parquet` (builds on v4, which already has postal 756935's promotion), each of the 11 records' `lat`/`lon`/`x`/`y` set to its Overture-verified value, `coordinate_source` set to `overture_verified_manual_review` (distinct from both the OneMap-sourced tag and the `overture_candidate_sla_reviewed` tag used for 756935, since these went through actual manual/triangulated review rather than being a bare candidate). Confirmed all 11 records had `status=READY_TO_SCORE` before correction (they already had data; only the coordinate value was wrong). The 12 genuinely-uncertain records and the other 393 sub-1000m outliers were explicitly left untouched, matching what was actually approved.

Registered a one-shot Windows Task Scheduler task `SHIOK-Phase4-Trigger` (`schtasks /create ... /sc MINUTE /mo 15`, checks every 15 minutes) running `tmp/phase4_trigger.py`. Each check reads `qa/revamp-r1/full-rescore-20260917/rescore.log` for a `"[STAGE 2 EXIT "` marker; if absent, exits quietly (tested manually, confirmed clean exit with the task still registered for the next check). Once the marker appears with exit code 0, it isolates the 12 owner-approved records (756935 + the 11 corrections) into their own throwaway single-purpose universe parquet under `qa/revamp-r1/phase4-trigger-20260919/`, runs `pipeline.score_batch --full-batch --confirm-full-batch` against that tiny 12-row universe using the now-final `processed/network_island.parquet`, writes a completion report, then deletes its own scheduled task (one-shot, unlike the deleted recurring geocode-retry loop -- this has a real, finite completion condition). If the rescore instead exits non-zero, the trigger logs the failure, does not attempt Phase 4, and still self-deletes rather than continuing to poll a failed run.

Explicit boundary, stated in the trigger script and here for the record: this automation will NEVER auto-export or auto-publish anything to the live site. It stops after writing the isolated score report. Exporting/publishing those 12 records into the actual live bundle remains a separate, explicitly-gated owner decision (`pipeline.export --confirm-export --confirm-live-score-export`), to be made after reviewing the trigger's report. This does not score, export, publish, mutate frozen v1, or touch the running rescore's inputs/outputs; it does not alter locked weights.

2026-09-19 - Owner walked back auto-publish, requested a guided manual post-rescore workflow instead:

Owner reconsidered ("oaky do delta, ignore what i say about auto") after being shown that publishing "just" the 12 Phase 3/4 records is not technically possible in isolation -- `pipeline.export` builds one complete, self-consistent site bundle from the whole scored universe, so any auto-publish would necessarily ship the entire freshly-rescored ~124k-record batch unreviewed, not just the small fix. Owner chose to keep the deliberate manual delta-review gate (already established earlier this session for Stage 3) rather than skip it.

Prepared `tmp/full_rescore_delta_report.py` (gitignored, not committed -- consistent with all other `tmp/` orchestration scripts this session) as the concrete tool for that review: a direct port of the proven `qa/p575_compare/p575_build_delta_report.py` subset-test pattern, retargeted from the 1200-record P575 pilot onto the full `processed/score_batches/full_rescore_20260917_232544/` output compared against the currently-published `web/public/data/generated_20260805_prefer_scored_routed/scores`. Computes state transitions, total-score delta distribution, bus zero-to-positive/positive-to-zero transitions (the P576 bus-remodel goal), covered-ratio drift (the network-conflation-repair goal), and four pass/fail assertions. Syntax-verified (`py_compile`, exit 0) but NOT run to completion: the fresh chunk files are 2.5-4GB combined, and attempting a full interactive run competed for disk I/O with the still-running rescore, so the attempt was killed rather than risk contention with the primary job. Will run for real once Stage 2 actually exits.

Documented the full manual post-rescore sequence for the owner: (1) confirm `[STAGE 2 EXIT 0]` in the rescore log; (2) run the delta report above; (3) manually review it -- particularly the four assertions and the largest-total-score-change sample; (4) if clean, run `pipeline.export` to a new versioned output directory; (5) merge in the Phase 4 trigger's separately-scored 12-record output (exact merge mechanics not yet verified -- flagged as unconfirmed rather than assumed); (6) `run.py readiness` and `run.py validate`; (7) explicit, manual, separately-approved publish decision -- no automation touches this step. This does not score, export, publish, mutate frozen v1, or touch the running rescore's inputs/outputs; it does not alter locked weights.

2026-09-21 - Full rescore Stage 2 crashed (exit -1) after 3.5 days, resumed:

`pipeline.score_batch` (the full-batch rescore's Stage 2) exited with code -1 at 21:30:14 SGT after ~3.5 days and ~213,000 CPU-seconds, having written 63 chunks (through record 348,245). Investigated root cause honestly: ruled out reboot (`Get-CimInstance Win32_OperatingSystem` shows last boot 2026-09-12, well before this run started), sleep/hibernate (no such `System` log events found near the crash time), disk exhaustion (167GB free on C:), and a Python-level exception (no traceback/error text anywhere in `rescore.log`, no Windows Error Reporting crash record, no relevant `System`/`Application` event-log entries in the 21:15-21:45 window). **Root cause remains unconfirmed** -- flagged honestly rather than guessed at.

The `SHIOK-Phase4-Trigger` safety design (2026-09-19 entry) worked exactly as intended on this real failure: detected the non-zero exit at 21:59:29 SGT, logged "NOT running Phase 4 automatically -- this needs manual review", and self-deleted (confirmed gone via `schtasks /query`, after one 30-second timeout on the first delete attempt that appears to have still succeeded). This is the first time this session one of the self-terminating trigger scripts actually encountered its failure path in production rather than only being tested for the success/not-yet-finished paths.

Confirmed `pipeline.score_batch --help` lists `--no-resume` as an explicit opt-out flag, meaning resume-by-default is the real, documented behavior; the original rescore command never passed that flag. Wrote `tmp/full-rescore-resume-20260921.ps1` (gitignored) that re-runs the *identical* `score_batch` invocation (same `--postal-universe`, `--network`, `--output-dir`; no `--no-resume`) without re-running Stage 1 (`network_island.parquet` is already valid and untouched). Launched via `Start-Process -WindowStyle Hidden` so it survives independently of the agent session, matching how the original run survived across days. Verified it is genuinely resuming and not restarting: chunk count stayed at 63 with unchanged timestamps while the new worker (confirmed via `Get-Process`) accumulated real CPU time. This does not score, export, publish, mutate frozen v1, or alter locked weights -- it restarts the already-approved one-attempt-only rescore exactly as it was running before the crash.

2026-09-22 - Rescore intentionally paused by owner ("i need to pause this shit, can?"):

Owner requested a pause. Confirmed real progress first: chunks are fixed-size (500 records each, verified by reading several chunk files directly), so 77 chunks = 38,500 of 123,967 READY_TO_SCORE records, ~31% complete; expected total ~248 chunks. Paused cleanly: stopped the full process tree (`powershell.exe` 103256 running `tmp/full-rescore-resume-20260921.ps1` -> venv `python.exe` 101832 -> worker `python.exe` 104232) via `Stop-Process -Force` on each PID in order. Verified no corruption: chunk count stayed at 77 after stopping, and the last chunk file's size was unchanged before/after (117,510,278 bytes) -- confirming the stop happened cleanly without truncating an in-flight write. Logged `[STAGE 2 PAUSED BY OWNER]` in `rescore.log`.

Resuming later is the same procedure already proven safe by the 2026-09-21 crash-recovery: re-run `tmp/full-rescore-resume-20260921.ps1` (or a fresh copy), resume-by-default picks up from chunk 78 onward, no data loss beyond whichever single chunk was in-flight (not yet written) at the moment of the stop. This does not score, export, publish, mutate frozen v1, or alter locked weights.

2026-09-23 - Fixed the CLI-deploy storage bypass in .vercelignore (both root and
web/): removed the `!public/data/generated_20260805_prefer_scored_routed/`
un-ignore rule that had caused `vercel deploy` (CLI) to bundle 5.25GB three
separate times, driving the earlier Vercel Hobby-tier 10GB storage incident.
Verified before changing: this folder (and all sibling generated_* folders,
15.55GB total across 6 folders) is fully gitignored and zero files are
git-tracked, so this had zero effect on normal git-push deploys -- Vercel's
git integration builds from the git tree and never saw these files either
way. The bypass only mattered for local CLI deploys. First attempt at this
fix accidentally deleted the blanket `generated_*/` exclusion line along with
the bypass, which would have exposed all 15.55GB instead of just 5.25GB to a
future CLI deploy -- caught this before committing by checking actual folder
sizes, and corrected it to keep the blanket exclusion while only removing the
un-ignore lines. No data files touched (nothing moved/deleted), no app code
touched (home.tsx has unrelated in-progress edits from another session,
left alone), and no interference with the active pipeline.score_batch rescore
process (PID observed with ~3.9h accumulated CPU time, operates on a separate
processed/postal_universe path, unrelated to this ignore-file change).


## 2026-09-27 - Reviewed workspace maintenance

The owner authorized repository-wide portability/privacy maintenance and publication. Only approved identifier substitutions and development launcher changes are integrated in an isolated checkout, preserving active workspace edits and newer upstream work. Locked data, scoring decisions, deployment controls and recorded verification outcomes are unchanged. Privacy substitutions are the owner-authorized exception to retaining historical verification text verbatim.

- 2026-09-27: Added Linux web development entry point and portable npm selection in the existing dependency helper. Windows/Linux offline dispatch checks passed within fixture scope; frozen data and production-host guards were preserved.

2026-09-30 - Full rescore switched to 3 parallel shards (owner-approved "do it do it fast"):

Between 2026-09-22 and 2026-09-30 the single-worker rescore was resumed (23 Sep), starved at BelowNormal priority then bumped to Normal on owner request, killed by a Windows Update reboot on 27 Sep 23:11 (TrustedInstaller "Operating System: Upgrade (Planned)", chunk 137 already safely written; only in-flight chunk 138 lost), and resumed again. By 30 Sep 08:00 it had 166 of ~248 chunks at ~2 h/chunk on one core (~89% of a single core; 8 logical CPUs on the machine), projecting ~6 more days. Owner asked to speed it up.

Added `--shard-index/--shard-count` to `pipeline.score_batch` (commit 0671b17, TDD: new tests `test_score_batch_shards_partition_chunks_and_final_pass_writes_manifest` and `test_score_batch_rejects_invalid_shard_arguments` RED then GREEN; full `tests/test_score_batch.py` 15/15 pass; ruff findings on the two files are identical to HEAD, no new lint). A shard processes only chunks where `(chunk_index-1) % shard_count == shard_index`, into the same output dir with identical chunk file names and record format, so chunk slicing, scoring code, network, inputs and locked weights are unchanged. Each shard writes `batch_manifest.shard{k}of{n}.json` instead of `batch_manifest.json`; once all chunks exist, one final unsharded resume run (all chunks skip) must be run to write the real `batch_manifest.json`. Default behaviour with no shard flags is unchanged.

Stopped the single worker (8676/23260 and wrapper 8520) with 166 chunks intact, then launched three shards via `tmp/full-rescore-shard.ps1 -ShardIndex k -ShardCount 3` one at a time. Memory is the binding limit, not CPU: 15.8 GB RAM, three opencode sessions holding ~3.7 GB, Memory Compression ~2.3 GB, ~1-1.6 GB available after start-up; each shard peaked ~1.3-1.5 GB while loading and then settled to ~0.1-0.8 GB, with Windows paging/compressing rather than failing. Measured shortly after launch: all three shards at ~55-85% of a core each (vs ~89% for the single worker before), with available memory ~0.7-1.5 GB and non-trivial page-in rates, so the real speed-up is expected to be ~2-2.5x rather than a clean 3x and must be confirmed from chunk timestamps. Per-shard logs: `qa/revamp-r1/full-rescore-20260917/rescore-shard{0,1,2}.log`. Resume after any interruption: relaunch the three shard commands (each skips its own already-written chunks), and after all ~248 chunks exist, run the original unsharded resume command once for the manifest. This does not export, publish, mutate frozen v1, or alter locked weights.

2026-10-01 - Post-rescore steps automated up to the review gate (owner: "auto continue yea i dont have to prompt"):

The agent cannot wake itself between owner messages, so the remaining safe steps run from a Windows scheduled task, `SHIOK-PostRescore` (every 10 min, IgnoreNew, 72 h limit, normal task priority), executing `tmp/post_rescore_trigger.py` via `tmp/post_rescore_trigger_run.bat` with the repo venv python directly. Each run takes a PID lock, then: while any of the 3 shards lacks an `EXIT 0` line in its `rescore-shard{k}.log` and has no live process, it relaunches that shard (max 3 relaunches per shard, one per run so loading peaks do not stack; a shard that dies a 4th time ends the task with FAILED for a human). Once all 3 shards exited 0 and every expected chunk exists (ceil(124,443/500) = 249), it runs, in order: (a) the unsharded `score_batch --full-batch --confirm-full-batch` resume pass, which skips every chunk and writes the real `batch_manifest.json`; (b) Phase 4, `score_batch --limit 12 --confirm-score-batch-run` on `qa/revamp-r1/phase4-trigger-20260919/phase4_isolated_universe.parquet` (the 12 owner-approved records from v5: 756935 plus the 11 Phase 3 coordinate corrections; dry run confirmed 12 selected, 12 READY_TO_SCORE, gate ok) into `.../phase4_score_output`, against the same final `network_island.parquet`; (c) delta reports for the full batch (`qa/revamp-r1/full-rescore-20260917/full_rescore_delta_report.json`) and for the 12 records. It then writes `qa/revamp-r1/post-rescore-20261001/summary.json`, appends a `[POST-RESCORE READY_FOR_REVIEW|FAILED]` line to `rescore.log`, and deletes its own task. It never exports or publishes; that remains the owner's explicit decision after reviewing the delta.

`tmp/full_rescore_delta_report.py` was rewritten before automation because the earlier version loaded every chunk's full records into one dict: the chunk directory had reached 40.4 GB across 237 files (largest 695 MB) on a 15.8 GB machine, which would not fit. The new version decodes each file record by record and keeps five fields per postal (state, total, bus subscore, covered_ratio, direct_bus_fallback flag); it was checked against hand-built fixture files with known answers (records, matches, changed totals, bus transitions, covered-ratio drift, state counts all as expected). Live-run fixes found while testing the task: `uv run` from the task context stalled for several minutes before reaching Python, so the bat calls the venv interpreter directly; the chunk-count helper reads parquet metadata instead of importing pandas. A run from Task Scheduler then completed in about 20 s with result 0, logging 240/249 chunks and all 3 shards alive. This does not export, publish, mutate frozen v1 or alter locked weights.

2026-10-02 - Full rescore and post-rescore steps COMPLETE; delta review findings (nothing exported or published):

`SHIOK-PostRescore` finished 2026-10-01 23:43 SGT with READY_FOR_REVIEW and deleted itself; zero shard relaunches were needed. All 3 shards exited 0 (19:16, 21:46, 22:03), 249/249 chunks written; final unsharded pass wrote `batch_manifest.json` (2449 s, exit 0); Phase 4 12-record score exit 0 (969 s); both delta reports exit 0. Summary: `qa/revamp-r1/post-rescore-20261001/summary.json`.

Full-batch delta vs live `generated_20260805_prefer_scored_routed` (`qa/revamp-r1/full-rescore-20260917/full_rescore_delta_report.json`): all 124,443 postals present in both (0 missing). New states SCORED 57,299 / SCORED_PARTIAL 65,416 / NO_TRANSIT_IN_RANGE 1,252 / NOT_YET_SCORED 476 (published: 95,157 / 18,983 / 9,827 / 476). Intended effects confirmed: bus-zero 39,786 -> 9 with 21,065 zero-to-positive and 0 positive-to-zero (P576 bus remodel); NO_TRANSIT_IN_RANGE 9,827 -> 1,252 with 8,792 moving to SCORED_PARTIAL (network conflation repair). Median absolute total change 0.0; 29,166 totals changed; max 73.9. Covered-ratio differs on 35,001 postals (max 0.864), consistent with the network repair changing shelter attribution. All four delta assertions pass.

UNRESOLVED FLAG, blocks approval: 38,265 SCORED -> SCORED_PARTIAL. A spread sample of SCORED_PARTIAL records shows two null-subscore patterns: `bus` only (most common among records that were SCORED in the live bundle) and `crossing,heat,rain` together (second). This means the live map would show ~38k currently fully scored addresses as partial, contrary to the P576 subset expectation of no regressions. Root cause NOT yet established; needs investigation of why `bus` is null (vs 0.0) and why the shelter-path subscores are null for those records before any export decision. Phase 4 delta (12 records): all present, 9 totals changed (median 9.4, max 25.1), as expected for km-scale coordinate corrections; the median<=5 assertion fails for that reason only. This does not export, publish, mutate frozen v1 or alter locked weights.

2026-10-02 - Decision: keep P577's null bus term in the data; present bus-only-null partials as fully scored (owner chose option 2):

Root cause of the 38,265 SCORED -> SCORED_PARTIAL flag, resolved. It is not a scoring regression. Commit afb24d7 (26 Aug, P577 "bus remodel routed-vs-null semantics", `qa/verification/P577-bus-remodel-tdd.md`) deliberately changed one serialization line in `pipeline/scoring_integration.py`: an address with no bus stop inside the candidate radius (`bus_connectivity.routed_stop_count == 0`, `expected_wait_min == null`) used to serialize `bus: 0.0` and stay SCORED; after P577 it serializes `bus: null`, and because any null subscore sets `SCORED_PARTIAL`, the record flips state. The composite is untouched either way: `calculate_composite_score` already contributes 0 x weight for a sentinel bus term, which is why the delta shows median total change 0.0. Verified on postal 018593: identical total (33.5), identical access/crossing/heat/rain, identical bus_connectivity provenance, identical routing diagnostics in old and new; only `bus` 0.0 -> null and state SCORED -> SCORED_PARTIAL. P577's own note called this "an honest side effect by design" and deferred the downstream count to P578; this delta is that count. The second null pattern (`crossing,heat,rain` together) is the known direct-bus-fallback case: no routed MRT walk, straight-line bus candidate only, which was NO_TRANSIT_IN_RANGE before the network repair and is now partial. That is an improvement, not a regression.

Options put to the owner: (1) revert the P577 line so "no bus stop in range" is 0.0 again (cheap; re-fakes a measured-looking zero; undoes a documented decision); (2) keep null in the data and have the site treat "bus is the only null" as fully scored while naming the missing bus stop; (3) publish as-is with 46% fully scored. Owner chose option 2 and asked for the decision to be recorded.

Implemented (TDD, tests first): `pipeline/export.py` gains `is_bus_only_null_partial(record)` and `locked_score_coverage(records)`; the export manifest now carries `provenance.locked_score_coverage` with `full_locked_score` (SCORED + bus-only-null partials), `scored`, `bus_none_in_range`, `partial_other`, `no_transit_in_range`, `not_yet_scored`, `bus_stop_candidate_radius_m`, and a one-line `rule`. `state_counts` is unchanged, so the raw states stay auditable. Test `test_locked_score_coverage_counts_bus_only_null_partials_as_full`. `web/lib/locked-score-availability.ts` prefers `locked_score_coverage` when present and names the no-bus-stop count in-line ("N of them have no bus stop within 300 m, so the bus term is 0"); it falls back to `state_counts` for older bundles and returns null if the coverage block is internally inconsistent. `web/app/home.tsx` gains `isBusOnlyNullPartial`, `busStopCandidateRadiusM`, `busRadiusText`; for such records the state note reads "No bus stop within 300 m of this address; the locked bus term is 0 and the total is complete. All other locked terms are published." and the bus evidence row reads "No bus stop within range (bus term 0)" with a matching note, instead of "Partial locked score" / "Bus support unavailable". Other partial causes keep the existing partial copy. Tests: `locked-score-availability.test.ts` (+2), `score-card-copy.test.ts` (+1 source contract). Web suite: 3356/3357 pass; the one failure is `deployment.test.ts > uploads the active generated data bundle to Vercel`, which asserts the `.vercelignore` un-ignore line that PR #36 (another agent, 23 Sep) deliberately removed; pre-existing on HEAD, not touched here. Pipeline: `tests/test_export.py` coverage test green; ruff findings on touched files identical to HEAD.

Also fixed in passing: the 2026-09-18 copy polish (21872f9) had left 6 render tests and ~12 source-contract assertions asserting the old strings; updated them to the shipped copy (commit e46739c). Effect on the pending rescore review: with this rule the new batch's full-locked-score count is 57,299 SCORED + bus-only-null partials (to be read from the exported manifest), not 57,299 alone; the remaining partials are the fallback-only records, whose state is honest. This does not export, publish, mutate frozen v1 or alter locked weights; the export/publish decision remains the owner's after re-reading the delta with the new coverage block.

2026-10-02 - Export housekeeping and a correction to the 2026-09-23 .vercelignore decision:

Export of the completed rescore was approved by the owner. Pre-flight found `pipeline.export.load_score_batch_records` reads every chunk with `read_json` and appends all records to one list; the real batch is 249 chunks / 43.9 GB on a 15.8 GB machine with ~0.85 GB free, so an as-is export would exhaust memory. Export is therefore blocked until the records-dir path streams chunk by chunk with byte-identical output (in progress, test-first, equivalence test old-loader vs streaming on a fixture; no commit yet). Nothing has been exported or published.

Correction to the 2026-09-23 entry ("Fixed the CLI-deploy storage bypass in .vercelignore"): the `!...generated_20260805_prefer_scored_routed/**` negation lines are not a bypass that costs upload; they are the lines that INCLUDE the live score bundle in a deploy, since `public/data/generated_*/` is otherwise ignored. PR #36 (5e22ab5) removed them from both files; CI failed; b18cea6 restored them only in the root `.vercelignore`, leaving `web/.vercelignore` without them. `pipeline.publish` deploys from the staged `web/` dir, so that file governs, and the next deploy would have shipped a map with no data. Restored the two lines in `web/.vercelignore` (commit 50465df); `deployment.test.ts` 34/34. The 5.25 GB re-upload on code-only deploys is caused by `--archive=tgz` whole-tree uploads defeating Vercel's per-file dedup (2026-09-21 entry), not by these lines; that fix is still a plain non-archive `vercel deploy` test, on hold.

Test housekeeping: the owner asked to delete the "old render tests". The 6 failing `accessibility-render.test.tsx` cases were not obsolete; they were asserting pre-2026-09-18 copy that the copy-polish commit changed without updating them. They were fixed, not deleted (e46739c), because they guard null-term honesty, fallback evidence and no-transit explanations. No test was removed. A separate background read-only analysis of scoring throughput (why ~485 CPU-hours / ~12 days for 124,443 records; what would make it faster without changing any score) was started; result to `qa/revamp-r1/post-rescore-20261001/scoring-throughput-analysis.md`.

2026-10-03 - Export of the full rescore started; fingerprint split explained and amended in the batch manifest:

Owner closed the other agent sessions (free RAM 0.85 GB -> 2.4 GB) and said go. A 3-chunk rehearsal export first failed with `unresolved scoring fingerprint digest maps: 951c37006178729023c89188`. Cause, proven not assumed: the batch has two scoring fingerprint digests. Chunks 1-166 (single worker, 17-30 Sep) carry `951c3700...`; chunks 167-249 (three shards, 30 Sep - 1 Oct) and the final-pass `batch_manifest.json` carry `ff624d8b...`. `tmp/reconstruct_fingerprints.py` rebuilt both 18-file fingerprint maps from git blobs: `951c...` is the tree at eb84e15 (16 Sep), `ff62...` is the tree at c938b04 (30 Sep, the `--shard-index/--shard-count` commit). Exactly one fingerprinted file differs, `pipeline/score_batch.py` (chunk-loop skip logic; scoring.py, scoring_integration.py, routing.py, weights.yaml, params.yaml all identical). Scores are therefore unaffected by the split; the export's refusal was the provenance check working as designed because the manifest only knew the newer map. Amended `processed/score_batches/full_rescore_20260917_232544/batch_manifest.json` by adding the reconstructed `951c...` map to `scoring_fingerprints_by_digest` (the documented multi-digest path, covered by an existing export test) plus an `amendments` note; verified the map hashes to its digest and that the manifest's `ff62...` map equals the git reconstruction. Backup kept as `batch_manifest.json.before-fingerprint-amend.bak`. Rehearsal then passed end to end (manifest, 82 files, 1,443 records). Real export launched 2026-10-03 10:47 via `tmp/run-export-20261002.ps1` into the NEW directory `web/public/data/generated_20261002_full_rescore_bus_remodel_network_repair/`, followed by `pipeline.export validate`; log at `qa/revamp-r1/post-rescore-20261001/export.log`. `web/data-bundle.json` still points at `generated_20260805_prefer_scored_routed`; nothing is published.

2026-10-03 - Export parallelised (`--workers`), owner-directed; first export killed at 4%:

At 11:15 the single-process export projected ~10.5 h more (4% of 43.9 GB read in 27 min, 95% of one core). Profiled on a real 108 MB chunk: JSON parse 3.7 s, `geom_record` 126 s for 500 records; inside it, shapely WKT decode (25k `from_wkt`), 58k `is_empty` predicate calls and polyline encoding dominate. So the export is CPU-bound on geometry re-encoding, not on disk or on scores. Owner chose "parallelise now" over waiting until ~21:30. Change, test-first: `load_score_batch_chunk()` is now a module-level per-chunk function, `load_score_batch_records(..., workers=N)` runs it through a `ProcessPoolExecutor` with ordered `pool.map` over the sorted chunk paths, duplicate-postal detection stays in the parent merge, final postal sort unchanged; `pipeline.export export --workers N` exposes it (default 1). Two new tests (parallel == serial record-for-record with out-of-order chunk files; duplicate postal still rejected under workers=2) went RED (`unexpected keyword argument 'workers'`) then GREEN; `tests/test_export.py` 70/70. Real-surface check: the 3-chunk rehearsal re-exported with `--workers 2` produced 81/81 files byte-identical to the serial run (only `manifest.json` timestamp differs), 371 s -> 120 s. Sizing: worst chunk (00214, 695 MB) peaks at 1.67 GB working set in a worker and takes 191 s; the parent's retained projection is ~19 MB serialized per chunk. Relaunched 12:11 SGT with `--workers 3` (free RAM 5.8 GB at launch, 4.7 GB after warm-up). Expected ~3.5-4 h. Scores are not touched by any of this; the parallel path only changes who computes the geometry encoding.

2026-10-03 - Scoring throughput analysis written (`qa/revamp-r1/post-rescore-20261001/scoring-throughput-analysis.md`):

Measured from chunk mtimes: single worker 90 min per 500-record chunk (10.8 s/record) for chunks 1-166; the three shards ran 68-79 min per chunk each with no contention, so aggregate throughput tripled when they started on 30 Sep, 12.5 days in. ~350 CPU-hours total. 96% of the 47.2 GB written is WKT geometry (`_candidate_geometries` 52.7%, `_geometry_options` 33.7%, `_geometry` 9.6%) in indent=2 JSON; the export keeps ~4%. Export side measured: `geom_record` 126 s per chunk vs 3.7 s JSON parse, dominated by Python-level shapely overhead on ~116k small objects per 60 records. Ranked score-neutral fixes: (1) `score_batch --workers N` by default, built on the proven shard partitioning, ~12 days -> ~4; (2) compute `geom_record` at scoring time and stop writing raw WKT, 47 GB -> ~2.5 GB and export in minutes; (3) compact chunk JSON; (4) per-origin-node route cache; (5) vectorize shapely post-processing. Scoring-side split (routing vs connector/geometry/WKT) is inferred, not measured, because the network cannot be loaded while the export holds RAM; profiling `score_postal_row` on ~20 postals is the first follow-up once the export finishes. No fix is adopted here; this is the analysis the owner asked for.

2026-10-03 - Full-rescore export complete; validate blocked only by the self-imposed 5,000-file cap; old bundles deleted:

Export `generated_20261002_full_rescore_bus_remodel_network_repair/` finished 16:39 SGT (EXIT 0) after 4 h 28 min: chunk read/projection 2 h 34 min with `--workers 3`, then 1 h 54 min single-process bundle writing. Result: 124,443 records (SCORED 57,299 / SCORED_PARTIAL 65,416 / NO_TRANSIT_IN_RANGE 1,252 / NOT_YET_SCORED 476), `locked_score_coverage.full_locked_score` 71,882 (57,299 scored + 14,583 bus-only-null partials; option 2 of 2026-10-02), `partial_other` 50,833, `data_as_of` 2026-08-25. Provenance: both scoring-fingerprint digests resolved (951c... 83,000 records, ff62... 41,443), `scoring_fingerprint_provenance_complete`, `network_provenance_complete`, `scoring_input_provenance_complete` all true, no mixed network or input digests. 5,211 files, 7.39 GB; geometry postals 122,715 vs 114,140 in the live bundle (+8,575 routed postals, the point of the network repair), hence geom/h3 shards 4,886 vs 3,980. `pipeline.export validate` returned exactly one error, `file count 5211 exceeds 5000`: `MAX_DATA_FILES = 5000` in `pipeline/export.py`, set in the first export commit 87e5462 (2026-07-27) as a sanity cap, not a platform limit. Evidence it is not a platform limit: the live bundle already deploys ~9.7k files once `web/scripts/ensure-data-bundle.mjs` adds gzip twins and the 558 `transit/h3` shards at build time, and `scripts/release_staging.py` separately caps at 20,000. Every other validator check passed on the new bundle (file sizes <= 5 MB, prefix index, transit POIs 6,011, geometry completeness), and the live bundle passes the same validator with 4,848 files. `pipeline/publish.py:validate_stage` runs the same check, so publishing is blocked until the cap is raised; proposal to the owner is `MAX_DATA_FILES = 8000` with a test, no re-export needed. `web/data-bundle.json` unchanged; nothing published. Also deleted today on owner request (5.1 GB freed on an NTFS-compressed volume, 5.2:1 on geom JSON): five superseded 3-4 Aug web bundles (honesty50/55, mayflower_560234, honesty200, pre_picker_fix) and the aborted `full_rescore_20260804_154900`. Held pending the publish decision: `full_rescore_20260804_205430` (source of the live bundle, cited in the 2026-08 provenance) and `full_rescore_20260917_232544` (source of this export).

2026-10-03 - MAX_DATA_FILES raised 5000 -> 8000 (owner "yes"); new bundle validates clean:

Test-first: `test_validate_file_cap_admits_full_rescore_bundle_size` asserts 5,211 files pass and 8,001 fail, went RED (`5000 == 8000`) then GREEN; `tests/test_export.py` 71/71. Rationale recorded next to the constant in `pipeline/export.py`: sanity cap against runaway sharding, not a platform limit (live bundle deploys ~9.7k files after build-time gzip twins and transit/h3 shards; `scripts/release_staging.py` caps at 20,000). `pipeline.export validate --input web/public/data/generated_20261002_full_rescore_bus_remodel_network_repair` now returns ok=true, errors=[], warnings=[], file_count 5,211, indexed_postals 124,443, geometry_postals 122,715, transit_features 6,011 (`qa/revamp-r1/post-rescore-20261001/export.log`). No re-export was needed; the bundle bytes are unchanged. Publish remains a separate explicit owner decision; `web/data-bundle.json` still points at `generated_20260805_prefer_scored_routed`.

2026-10-10 - Lock and published-bundle fixture verification:

Updated only `web/package-lock.json` to resolve the current Next/sharp/source-map packages; `package.json` remains unchanged. A clean isolated install resolved 91 packages, `npm audit` reported zero vulnerabilities, 42 dependency guards and 3,357 web tests passed, and TypeScript passed. Added versioned October manifest/provenance fixtures from the activated bundle and updated data-base/home-comparison diagnostics to follow the active bundle pointer; historical August samples remain intact. The release wrapper was then attempted in an isolated full-source stage and stopped before Next compilation because the source checkout has no `web/frontend-retention.json` or `web/public/_retained`. The local D2v5 asset inventory is hash-checked but does not prove deployed-release identity. No production build, deployment, rescore, or export was run.

GitHub alert follow-up on 2026-10-10: the pushed npm lock update has `npm audit` clean, and GitHub reports its critical Next.js alert fixed. Four remaining Dependabot alerts were all in `uv.lock` on `virtualenv` 21.7.0 (three high, one medium). `uv lock --upgrade-package virtualenv` updated it to 21.14.5 and `python-discovery` to 1.6.2; `uv lock --check` passes. Recheck GitHub after push. This does not close T29: exact deployed-client identity, old MapLibre 6.1.0 asset disposition, and release acceptance remain open.

Post-push query after `a3a11a6`: `origin/main` contains `virtualenv` 21.14.5, but the GitHub default-branch dependency-graph SBOM still reports 21.7.0 and keeps the four alerts open. Treat the graph as not yet refreshed; no alert closure is claimed.

2026-10-10 - T23 natural scheduled routine verified: the first three scheduled Monday runs were observed; run 37275469196 completed metadata checks and a ready immutable checkpoint, delivered the source notice with zero pending items, and ran no pipeline jobs. Its workflow exit 1 is the designed source-health attention signal (`attention_required`), not a scheduler or checkpoint failure. Marked T23 done for establishing the bounded scheduled routine; source-health findings remain operational follow-up. Evidence: GitHub Actions run 37275469196 and issue34.

2026-10-10 - Eight-item continuation audit: Phase 4 merge correction and plain Vercel upload result

The earlier checklist status overstated completion of item 5. The October bundle was exported from `full_rescore_20260917_232544` before the separate Phase 4 batch was merged. A direct comparison of the 12 Phase 4 records against the active October score shards found 0/12 matching state/total/subscores. The full and Phase 4 manifests have the same network digest and scoring fingerprint (`ff624d8b...`); the Phase 4 input digest is distinct (`8280bc94...`). Preserved both scoring-input provenance maps and overlaid all 12 Phase 4 records into a new derived score-batch directory, leaving the source batch and active bundle untouched. The merge receipt `qa/revamp-r1/post-rescore-20261001/phase4_merge_20261010.json` reports 12 replacements across 11 chunks, all exact, with unrelated rows in those chunks unchanged. Re-export into a new versioned bundle and validate before changing `web/data-bundle.json`.

The plain, non-archive Vercel experiment used a verified stage from current `main`, with Preview target, report intake disabled, and deployment-specific dummy overrides for inherited Preview credentials. CLI reported a 7.2 GB upload payload; after about 13 minutes it failed with `fetch failed` and repeated `Upload aborted`. The Vercel Preview list remained empty; no production domain or alias was changed. The team account is Hobby. Vercel documents a 100 MB CLI source-upload limit for Hobby and recommends `--archive` for deployments with thousands of files ([limits](https://vercel.com/docs/limits), [CLI deploy](https://vercel.com/docs/cli/deploy)). This is a completed experiment with an unsuccessful upload: the plain path is unsuitable for the current payload, so keep the existing archive upload behavior and do not retry without materially changing the payload/plan.

2026-10-10 - Phase 4 merged candidate export passed static validation; release readiness is blocked:

Exported the verified derived batch `full_rescore_20260917_232544_phase4_merged_20261010` to the new `web/public/data/generated_20261010_full_rescore_phase4_merged` directory. Export exited 0 with 5,211 files, 124,443 records, 4,884 geometry shards, and state counts SCORED 57,300 / SCORED_PARTIAL 65,417 / NO_TRANSIT_IN_RANGE 1,251 / NOT_YET_SCORED 475. The exporter’s validator and `run.py validate --input ...` both returned `ok:true`, errors=[], warnings=[]; receipts/logs: `qa/revamp-r1/post-rescore-20261001/phase4_merged_export_20261010.log` and `phase4_merged_runpy_validate_20261010.log`. A separate comparison checked state, total, and subscores for the 12 Phase 4 targets; all 12 match the Phase 4 source records exactly (`phase4_export_comparison_20261010.json`).

Candidate readiness returned exit 1 with `release_gate_status=blocked`, although static artifact validation, manifest state counts, and the lamp overlay check passed. Blocking checks are scoring_fingerprints; same-bundle fresh OneMap validation or an explicit waiver; Vercel root directory; and infrastructure readiness (the sole reported error is `Vercel root directory is not web`). The cached OneMap report is for `generated_20260805_prefer_scored_routed`, is stale for this candidate, and itself has failing subsets. The local `web/.vercel/project.json` is linked but has no `settings.rootDirectory`; confirm the actual project root before changing config.

The candidate manifest records two scoring digests across rows: `951c37006178729023c89188` (82,991 records) and `ff624d8ba220ccdb35e750c1` (41,452 records). Their fingerprint maps differ in `pipeline/score_batch.py`; the recorded versions are commits `741b221` and `c938b04`, whose diff adds shard selection and shard-manifest bookkeeping. The core scoring modules match. The run-to-export fingerprint change is in `pipeline/export.py`, which changed after scoring. Input provenance is complete: `be7931b045d4943347d1cd44` covers 124,431 records and the separately retained Phase 4 digest `8280bc942095159c63f77daf` covers the 12 replacements; network digest is uniform across all 124,443 records. Readiness still treats the fingerprint flags as blocking, so do not reinterpret them as passed without resolving the gate's policy or recording an explicit exception.

`web/data-bundle.json` remains on `generated_20261002_full_rescore_bus_remodel_network_repair`; no candidate pointer activation or production deployment occurred. Next: resolve/waive the fingerprint gate with an evidence-based rationale, run candidate-specific OneMap validation or obtain its explicit waiver, confirm the Vercel root-directory setting, rerun readiness, and only then apply the already approved pointer activation if its gate passes. Source-freshness warnings remain separate follow-up.

Machine-specific values in this document use privacy placeholders.
2026-10-10 - Candidate fingerprint variance is score-equivalent when its full maps prove it:

The Phase 4 candidate contains complete 18-file fingerprint maps for all per-record and export snapshots. Every map digest rehashes correctly; per-record counts sum to 124,443; start/export snapshots match their maps. The maps differ only in `pipeline/score_batch.py` and `pipeline/export.py`. Reviewing their recorded source revisions showed the score-batch diff only adds chunk sharding/manifest selection, while the exporter diff only raises `MAX_DATA_FILES` from 5,000 to 8,000. All other scoring, input-preparation, routing, network, and configuration fingerprints match. `scripts/production_readiness.py` now keeps every raw digest and reports the two signals as warnings only when this full-map verification succeeds; incomplete maps or any other file difference still blocks. The candidate provenance gate passes with both original mixed-fingerprint flags preserved.

2026-10-10 - Candidate readiness rerun after provenance review:

`run.py readiness --bundle-dir web/public/data/generated_20261010_full_rescore_phase4_merged --gate-summary` completed its full static scan: 5,211 JSON artifacts, 124,443 score records, 122,717 geometry records across 4,884 shards, and 6,011 transit features. Static validation, manifest counts, score-provenance equivalence, lamp overlay, Vercel root directory, and infrastructure checks passed. Release readiness remains blocked only by missing fresh same-bundle OneMap validation and its waiver flag; the cached 95,157-row report is for the August bundle and failed subset thresholds. The candidate pointer remains on the October 2 bundle. Report: `qa/revamp-r1/post-rescore-20261001/phase4_merged_readiness_policy_20261010.log`.

2026-10-10 - Keep the Phase 4 export unactivated after fresh OneMap validation failed:

The candidate-specific 2,000-row report has 1,999 valid cached results, one invalid zero-meter OneMap response (postal 098138), and no missing responses. Its overall median absolute percentage delta is 17.647% versus the 12% limit; the plausible-filter median is 16.2%, also above the limit. The p95 is within its limit, but nine route subsets fail their median thresholds. Full readiness passes all static, provenance, state-count, lamp, Vercel-root, and infrastructure checks; the release gate remains blocked on fresh OneMap validation and waiver status. Keep `web/data-bundle.json` on the October 2 bundle. Do not reinterpret the invalid response, loosen thresholds, waive the gate, or activate until route evidence has been reviewed and validation passes. A separate owner approval is still required for pointer activation.

2026-10-10 - Correct OneMap validation origins from per-record score provenance:

The candidate planner previously used the default postal universe for every score record, even when a Phase 4 row had been scored from a corrected isolated universe. It now resolves source paths through each record's `scoring_input_digest` and the bundle's `scoring_inputs_by_digest`, verifies the source hash and row count, fails closed if a resolved source omits the postal, and records origin digest counts. The corrected 2,000-row plan differs from the old plan only for postal `348548`; it uses the recorded Phase 4 point (1.329298, 103.874382) and changes one route cache key. Its corrected OneMap comparison remains 50.244%, so the planner defect does not explain the broader gate failure.

The new candidate-specific report has 1,999 valid results and one invalid zero-meter result. Overall median absolute percentage delta is 17.647%; the gate-filtered median is 16.211% against 12%, and filtered p95 is 73.441% against 100%. A separate isolated request for postal `098138` returned the exact same zero-meter response and route geometry as the original cache; both artifacts are preserved. A bounded replay of 100 highest-delta bus rows from the exact plausibility/snap-filtered sample reproduced all 100 candidate distances and best stops exactly, so the replay found no score drift. Fallback and untrusted-route reasons occur in the sample; their route evidence needs review before any scoring change. Keep the candidate blocked, preserve the October 2 pointer, and do not waive or alter thresholds. Fresh readiness otherwise passes static artifact, provenance, Vercel-root, and infrastructure checks. Pointer activation remains a separate approval.

2026-10-10 - Endpoint connector road-crossing evidence (diagnostic only):

Compared candidate route connector geometries against the same bundle's local OSM network for the 2,000-row OneMap sample. Of 252 plausible endpoint-connector rows, 76 selected paths intersect a primary/secondary/tertiary road centerline without an explicit OSM pedestrian-crossing feature within 12 m; 60 of those rows are shorter in the project than in OneMap. This is a screening signal, not proof that a physical crossing is absent. For postal 348612, the selected 44.6 m bus route's bus-stop connector crosses MacPherson Road twice; nearby postals 348610 and 348611 use the same stop/connector and have 48.8/46.3 m project routes versus 447/441 m OneMap routes. The flagged subset's median absolute delta is 28.643% (median signed delta -19.306%). Even hypothetically removing all 76 flagged rows leaves the exact 1,900-row gate sample at a 15.698% median, so this connector class alone cannot meet the 12% gate. No scoring code, thresholds, data, or candidate artifacts were changed; verify crossing evidence and investigate the remaining discrepancies before proposing a rescore.

2026-10-10 - Bounded OneMap check of the Mattar MRT fallback for the MacPherson cluster:
Using the provenance-corrected candidate's exact origins for postals 348609-348612 and the candidate bundle's MATTAR MRT STATION Exit A coordinate (1.327251, 103.882732), collected four OneMap walking routes at the configured two-second pacing. Distances were 907, 914, 920, and 926 m. The earlier in-memory crossing-guard probe selected this MRT exit for the same cluster with estimated project routes of roughly 912-922 m, so the alternative is close for these four records. This is local evidence only: the road-crossing screen is heuristic, the broader bus route class remains discrepant, and removing all 76 screened rows still left a 15.698% median. The four responses are under tmp/onemap_mattar_route_probe_20261010_01; no scoring source, exported bundle, validation threshold, or active pointer changed. The current full candidate gate remains blocked.
2026-10-10 - OneMap route geometry and endpoint-snap audit:
The official OneMap routing documentation specifies WGS84 latitude,longitude for `start` and `end`; the collector sends that order ([Routing API](https://www.onemap.gov.sg/apidocs/routing)). Decoded geometry exists for all 1,999 positive cached routes. Among the exact 1,900 gate rows, 472 route geometries start or end more than 25 m from the requested coordinates; 158 exceed 50 m. The worst reviewed rows include 117408 (102.9 m origin snap) and 506858 (144.6 m origin snap). Alternate endpoint requests for 117408 all snapped to the same 102.9 m offset; four stops returned 2.9-3.4 km, while the opposite stop returned 75 m despite a 150 m direct separation. For 506858 all five tested endpoints shared a 144.6 m origin snap; nearby bus routes were 1.677-1.736 km and MRT routes 1.112-1.269 km.
As a diagnostic only, adding straight-line origin/destination offsets to OneMap distances moves the same 1,900-row median from 16.211% to 13.085% (p95 69.942%); reapplying current sanity rules yields 1,995 rows at 13.166% median. It still does not pass the 12% median limit, so no comparator or threshold change is justified by this alone.
The repeated 098138 response says status 0 / `Found route between points`, but total distance/time are both 0 and its two-point geometry collapses at (1.261080, 103.823490), 653.8 m from the requested start and 567.8 m from the destination. This is an invalid OneMap response, not evidence of candidate score drift. All route probes were read-only diagnostics; no scoring sources, official gate rules, candidate export, or active pointer changed.
2026-10-10 - Candidate endpoint alternatives confirm the OneMap snap problem is broader than the MacPherson connector:
A bounded alternative-stop check for postal 117408 compared all five locally scored bus candidates. Four OneMap routes were 2.891-3.364 km; the opposite stop returned 75 m against a 150 m direct separation, so that response fails the current distance-sanity filter. All five responses snapped the origin to the same point 102.9 m away. For postal 506858, all five tested endpoints shared a 144.6 m origin snap; nearby bus routes returned 1.677-1.736 km against 184-194 m local routes, while MRT routes returned 1.112-1.269 km against 2.131-2.226 km local routes. These rows do not establish which route source is correct, but they show broad origin snapping/topology differences beyond endpoint connectors. The two local best-route geometries did not intersect primary/secondary/tertiary road centerlines in the network screen.
Reviewable receipt: `qa/revamp-r1/post-rescore-20261001/onemap_endpoint_snap_audit_20261010.json`. That receipt rounds endpoint offsets to 0.1 m before compensation and reports 13.099%; the earlier full-precision diagnostic reports 13.085%. Both remain above the 12% gate, with p95 passing. No gate policy or route scoring changed.
2026-10-10 - Trace a repeated bus-route delta to a road-centerline path:

A read-only trace of postals 368119-368121 found OneMap walks of 55/49/45 m against candidate routes of 108.9/106.9/110.6 m. All three candidate geometries share a 63.4 m segment whose exported route segment has no `source_layer` or `confidence`. That geometry matches OSM way 478295478 on MacPherson Road (`highway=primary`, `sidewalk=left`; `foot` and `access` are unset). The remaining route length is 24.7-28.3 m of origin snap plus an 18.9 m destination snap. For postal 368120, the OneMap polyline measures 47.6 m and follows a different path; its first two legs have no edge within 8 m in `network_island.parquet`, while later legs are 4.4-6.5 m from the MacPherson Road centerline. This is direct evidence of a local pedestrian-network topology mismatch for this cluster, not a full explanation of the bundle-wide gate failure.

The existing `bus_edge_is_low_trust_road_centerline` guard does not treat the matched road edge as low trust because `sidewalk=left`; `bus_edge_has_pedestrian_evidence` also treats that tag as pedestrian evidence. These helpers classify edge tags without distinguishing the road-centerline geometry from a separate sidewalk path. This exposes a guard coverage gap, but changing it could alter scores and fallback behavior. No scoring code, source data, candidate export, official gate, or pointer changed. Broader evidence remains: the exact gate median is 16.211% vs 12%; the prior road-crossing screen alone still left 15.698% after its hypothetical exclusions.

A focused audit of the supplied OpenCode session found the user's 2026-10-02 “yes export” after the assistant summarized Phase 4 score changes up to 25 points as expected. That summary did not state that `median_abs_total_delta=9.4` failed the `<=5` assertion. This supports the recorded export approval but does not establish that the failed assertion was explicitly accepted as an exception. The session contains no explicit OneMap waiver.

2026-10-10 - Stratify the candidate OneMap gap by endpoint snap:
Using `onemap_validation_cached_report_provenance_fixed_20261010.json` and its matching local route cache, recomputed the largest distance from each requested endpoint to the decoded OneMap route endpoints for all 1,900 exact gate rows. 472 rows have a snap over 25 m; their median absolute percentage delta is 23.613%. The other 1,428 rows still have a 13.794% median (p95 65.676%), above the unchanged 12% gate. Among rows snapped within 25 m, bus-stop rows (n=956) have a 17.159% median while MRT/LRT rows (n=472) have a 9.625% median. Large OneMap endpoint snaps contribute to the discrepancy, but do not explain it; the bus-stop mismatch remains even with relatively close endpoint snaps. This is diagnostic only: no route rows were removed from the official gate, no comparator/threshold changed, no candidate data or pointer changed. The invalid zero-distance response for 098138 remains a separate issue.

2026-10-10 - Trace two high-delta Bukit Timah bus clusters and alternate stops:
The exact plausible bus-route cohort in BUKIT_TIMAH has 46 rows and a 75.477% median absolute percentage delta; 33 rows are project-shorter. Nineteen rows select Regent Villa, all project-shorter (candidate 181.9-241.6 m; OneMap 992-1,095 m). For postal 266270, four paced live OneMap requests to the other candidate bus stops returned 922-1,367 m against candidate paths of 268.4-481.4 m; the selected Regent Villa cache route is 1,017 m, with only 33.4 m origin snap and 0.2 m destination snap. For postal 266759, the selected St. Margaret’s Sec Sch route is 157.5 m vs cached OneMap 785 m (17.2 m / 0.4 m endpoint snaps); three paced alternate-stop checks returned 596/622/852 m vs candidate paths 240.2/270.8/244.4 m. This shows a local network disagreement across alternatives, not just one bad stop or a large endpoint snap. Live OSM API checks confirm the matched ways exist and are tagged as footway, residential, or service; some include crossing nodes and the bus-stop platform. The map tags do not prove physical access or establish which graph is correct, so no scoring correction is justified yet. Receipt: `qa/revamp-r1/post-rescore-20261001/onemap_bukit_timah_bus_alternative_routes_20261010.json` (SHA256 `fddd547b072ee3e2f39adc3ab5afabb6cb16a9e780e78f14b061f347083f83`).

2026-10-10 - Follow-up OSM access evidence for the Bukit Timah route discrepancy:
For the postal 266759 route, live OSM API responses show way 1328569887 is a current footway with mapped crossing nodes, and way 746517607 is a current covered footway ending at bus-stop platform ref 41101. Neighboring service ways 540456753/540456760 are also current and have no explicit private-access tag. The candidate path uses these network features and an inferred HDB connector; the OneMap route is 785 m with only 17.2 m start snap and 0.4 m end snap. This is evidence of a data/routing-topology disagreement, not proof that the path is physically open or that the OneMap path is wrong. Together with the alternative-stop checks in `onemap_bukit_timah_bus_alternative_routes_20261010.json`, there is no safe score-guard correction to apply from this evidence alone.

2026-10-11 - Owner accepts Phase 4 delta exception and waives candidate OneMap gate:

The owner replied "yes accept yes" to the two explicit decisions: accept the Phase 4 median delta of 9.4 despite the report's <=5 assertion, and waive the OneMap release gate for generated_20261010_full_rescore_phase4_merged. The owner then directed "continue all the way" after the remaining pointer-activation step was explained. This authorizes completion of the release checklist, including recording production-deploy approval and activating this candidate if the refreshed readiness checks pass. Preserve the failed OneMap measurements as warnings; do not change scores, bundle contents, or official thresholds. The waiver is candidate-specific.

2026-10-11 - Phase 4 candidate approved and selected after refreshed readiness:

Candidate-specific readiness for generated_20261010_full_rescore_phase4_merged passed with all non-waived checks green. The OneMap validation remains failed at 17.647% median (12% gate), p95 80.323% (100% gate), nine failing subsets, and one invalid zero-meter 098138 result; the owner waiver is recorded in the report and no metric or threshold was altered. Static validation passed for 5,211 artifacts and 124,443 records; score provenance, Vercel root, lamp overlay, state counts, and infrastructure passed. Readiness report: qa/revamp-r1/post-rescore-20261001/phase4_merged_readiness_owner_approved_20261011.json.

The owner-approved source pointer now selects this candidate. The bundle retains data_as_of 2026-08-25. Production deployment is still pending the committed, archive-based release procedure; no claim of live activation until the deployment is READY and the production aliases serve this bundle.

To satisfy the publisher's prior-frontend identity gate, compared qa/frontend-assets/active-20260916.tgz against the current production alias: only 7 of 45 old assets matched and 38 were 404, so that inventory was rejected. Captured and pinned the current production home/moderation runtime plus the six matching MapLibre assets in qa/frontend-assets/active-production-20261011-dpl_23q7z37TL8w4azb1kCJG22jq9GDW/. Its 17 assets total 1,960,042 bytes and the manifest SHA256 is 0d5b121c36054440a6560dda949a78a91099852374143268c5203203cf83ab8f; the release-staging reader verified the inventory.

2026-10-11 - Phase 4 source metadata and publisher test identity:

The Phase 4 manifest has the same `covered_linkway`, `mrt_lrt_exits`, and `bus_stops` source hashes as the October 2 bundle used by the August 29 manifest-only source-age check. The active freshness card may therefore reference the Phase 4 bundle while retaining that historical check timestamp and source dates; it does not represent a new source check. The comparison is recorded by the selected manifest SHA256 `227f0fa8b906cc0cbc6cbf17d3a97ec5fc0c0ae2f06a31919f78a9be427e68a2` and its source hashes in `web/lib/source-freshness.ts`.

The archive deployment contains only the web project, while the full web test suite also reads repository-level scripts, Python pipeline files, and ignore rules. The publisher now compares the tracked checkout and non-Markdown untracked source files against the pinned Git revision before running the suite from the repository's `web` directory. This makes the test result apply to the exact committed sources used to build the archive. The Vercel allowlists and metadata fixture now identify the Phase 4 pointer; the historical October 2 fixture remains intact.

2026-10-11 - Phase 4 production release completed:

Commit `643c862bd8b69157605952b2b2d9bde788401462` is on `main` and `origin/main`. The archive publisher passed the pinned-source identity check, static and lamp artifact validation, npm audit (zero vulnerabilities), all 3,357 web tests, Next build, and pre/post-build release-manifest identity checks. Release manifest SHA256: `7338227aa7d98ffed479762484191be4d73060661cda1fa1b7df91723d619a38`. A first Vercel `whoami` attempt timed out before submission; a read-only retry passed, then the existing prepared stage was revalidated before the single production submission.

Vercel deployment `dpl_CYm6EAxHRq37XDcptzpQRBi5VEP3` reached `READY` for project `sgshiok`. Its deployment aliases include `sgshiok.vercel.app` and `sgshiok.hong-yi.me`; Vercel reports both project domains verified. Both production home pages returned HTTP 200, both candidate manifest URLs returned HTTP 200 with the exact local SHA256 `227f0fa8b906cc0cbc6cbf17d3a97ec5fc0c0ae2f06a31919f78a9be427e68a2`, and the page JavaScript contains the Phase 4 bundle ID. The bundle remains `generated_20261010_full_rescore_phase4_merged` with `data_as_of` 2026-08-25. Completion evidence is in `qa/revamp-r1/post-rescore-20261001/phase4_production_completion_20261011.json` and its linked publisher/HTTP smoke receipts.

The candidate-specific approvals remain scoped to this release: the owner accepted the 9.4 median-delta exception and waived the OneMap gate. The readiness report still records the failed OneMap metrics (17.647% median vs 12%, 80.323% p95 vs 100%, nine failing subsets, and the invalid 098138 zero-meter result). No score, candidate artifact, or official threshold changed during activation.

2026-10-11 - Production interaction smoke and retained MapLibre runtime audit

A bounded read-only Chromium pass against `https://sgshiok.vercel.app/?postal=018956` returned HTTP 200, rendered the selected walk and map, switched both MRT/LRT and Bus categories, and passed no-overflow/visible-metrics checks at 1440x950, 390x844, 390x667, and 320x667. Screenshots and receipt are in `qa/revamp-r1/post-rescore-20261001/phase4_prod_browser_*_20261011.png` and `phase4_production_browser_smoke_20261011.json`. Nine browser checks passed. That receipt's `/data-bundle.json` probe is invalid because the bundle pointer is compiled into the client; the separate `phase4_production_runtime_smoke_20261011.json` verifies the Phase 4 marker in the deployed route chunk and the production completion receipt verifies the exact manifest hash.

The follow-up response trace observed four 404s: missing `.json.gz` probes for the score prefix index, geometry shard, and score partition, plus an optional transit H3 shard. The first three have local uncompressed files and the data reader falls back to those plain JSON files. The selected route still reached map-ready; no JavaScript exceptions or `/api/` calls were observed. The optional transit H3 shard has neither representation. This is a bounded T02 profiling lead, not a measured speedup/regression or a claim that all transit shards load.

The captured prior-production frontend inventory includes MapLibre 6.1.0 and 6.4.1. Current production returns HTTP 200 for both pinned worker paths with hashes matching that inventory; the active source dependency is 6.4.1. Thus T29 is not fully closed: old 6.1.0 code remains publicly fetchable for retained clients. The owner must choose whether the next release removes those old assets (old tabs may need to reload) or explicitly retains them during compatibility migration. No asset, release, data pointer, or security setting changed during this audit.

T01 production route follow-up: the exact prior page chunk exists in the prepared release under `public/_retained/_next/static/...`, and the staged Next routes manifest contains the expected fallback rewrite. In production, the same chunk's old `/_next/static/...` URL returns 404, while its direct `/_retained/_next/static/...` URL returns 200. Retained bytes exist; the public fallback route is not functioning on the deployed edge. No production configuration or asset changed during this check.

2026-10-11 - T01 worker recovery for retained Next chunks

Because the production edge returned 404 for the old `/_next/static/...` path while the same retained file returned 200 under `/_retained/_next/static/...`, the service worker now retries only 404s in the Next static namespace through the retained namespace. A successful archived response is cached at the original URL; a failed archive retry preserves the original 404. The focused worker and deployment suites pass (106/106). This source fix helps clients controlled by the service worker; T01 still needs a production release and retained-client acceptance. The separate T29 decision about retaining or removing MapLibre 6.1.0 remains open.

2026-10-11 - T02 avoid absent gzip sidecar probes

The Phase 4 production trace showed 404s for `scores/prefix-index.json.gz`, `scores/DOWNTOWN_CORE_PART_001.json.gz`, and `geom/h3/886520db39fffff.json.gz`, followed by successful plain-JSON fetches. Read-only production HEAD checks confirm the plain endpoints are served with `Content-Encoding: gzip`; the candidate's source files contain no matching gzip sidecars. The loader now fetches score prefix/shard and geometry H3 JSON directly, while retaining explicit `.gz` requests for guaranteed compressed indexes/prefix shards and compressed-only transit H3 data. The focused data policy, cache-recovery, and geometry suites pass (29/29). No bundle artifact was altered. This removes the repeated failed requests by source behavior; deployed cold/warm timing and M12 acceptance remain open, so no speed claim is made.

A bounded direct HTTP sample after the source change showed the three missing `.gz` URLs each return a 2,277-byte 404 with 53-78 ms TTFB. Their plain URLs return 200 with `Content-Encoding: gzip` and 4,278, 325,246, and 6,101 transferred bytes, respectively. This is one CDN request sample, not a browser cold/warm profile or a measured page-level speedup. The complete web suite passes 3,357/3,357 and `tsc --noEmit` passes. Vercel's rewrite documentation says filesystem precedence is applied before rewrites, consistent with the observed retained-URL defect; keep the service-worker retry as the current recovery path rather than adding an unverified rewrite ([Vercel rewrites](https://vercel.com/docs/project-configuration/vercel-json)).

2026-10-11 - T01 and T02 source fixes committed and pushed

294bc7d adds the retained-chunk service-worker retry and regression coverage. 92dabcb removes requests for absent gzip sidecars while retaining gzip-only artifact paths. 5f30c26 records the acceptance status and handoff. All three commits are on main and origin/main; Git-based Vercel deployments are disabled, so production still runs the prior build. No deployment or old-runtime asset change was made. The T29 decision and real retained-client, loading-profile, accessibility, and owner/device acceptance remain open.

2026-10-11 - Rechecked retained MapLibre assets on production

Read-only GETs to the production alias returned HTTP 200 for both MapLibre 6.1.0 runtime assets: maplibre-gl-shared.mjs (479,327 bytes; SHA256 ce66c617187b6956d878d3961aceeb7c335eec3f76ee8d80737a917d8e989860) and maplibre-gl-worker.mjs (19,108 bytes; SHA256 5a77b4637ea5ae64f0b1f208e4b1f4d9c681e2575d96e592f2074925597224c6). Both hashes match qa/frontend-assets/active-production-20261011-dpl_23q7z37TL8w4azb1kCJG22jq9GDW/frontend-assets.json; response cache policy is public, max-age=31536000, immutable. The matching 6.4.1 shared and worker files also return 200. GitHub's reviewed [MapLibre advisory](https://github.com/advisories/GHSA-jrc7-96c5-q579) lists versions through 6.4.0 as affected and 6.4.1 as patched, with Critical severity / CVSS 10. This confirms current public exposure of the old files; it does not establish application exploitability. The owner must choose removal versus temporary compatibility retention before the next release. No setting, asset, or deployment changed.

2026-10-11 - T02 production cold/warm baseline

A single read-only 390x844 headless Chrome pair against https://sgshiok.vercel.app/?postal=018956 loaded Phase 4 bundle generated_20261010_full_rescore_phase4_merged. The service worker was bypassed; cold used a fresh profile/cache and warm reused the same profile after a new document. Both screenshots show the map ready with four current selected-route features. Selected text was observed at 5,269 ms cold / 1,030.5 ms warm; the route at 7,348 ms / 2,428 ms wall time (route event 7,281.4 ms / 1,991.8 ms).

Cold capture saw 404s for three absent .json.gz files—score prefix index (2,617 encoded bytes), geometry shard (2,937), and score partition (2,451)—then successful plain JSON with Brotli encoding. It also saw an optional transit H3 404 (2,494 bytes); reading the published 6,011-feature POI collection confirmed zero features in that H3 cell, and the loader treats an absent shard as empty. The warm capture still records the four cached 404 responses with zero network bytes. Source commit 92dabcb avoids the three required absent-sidecar requests, but it was not deployed during this profile.

Host CPU was at or above 90% in 10/11 two-second samples (maximum 100%); available memory stayed between 4,768 and 5,403 MiB, with no page output. The instrumented run also lost its worker CDP session during one warm telemetry query. The wall times and request headers are therefore diagnostic only, not M12 acceptance or a measured speed result. No second profile was run. Optional empty-shard generation was not changed because that would add build metadata for an artifact whose cell contains no POIs. Evidence: qa/revamp-r1/loading-profile-production-20261011-01/analysis.json, cold.json, warm.json, and the two matching-hash screenshots.

## 2026-10-11: Rechecked the MapLibre advisory boundary

The reviewed GitHub advisory identifies CVE-2026-85061, Critical / CVSS 10, affects MapLibre GL JS through 6.4.0, and lists 6.4.1 (or latest) as patched. Production still serves the prior 6.1.0 shared module and worker, while the active source is patched. This confirms public availability of affected bytes; it does not establish an exploitable path in this application or decide how long compatibility assets should remain. The T29 owner choice is still required before the next release. Source: [MapLibre GitHub advisory](https://github.com/maplibre/maplibre-gl-js/security/advisories/GHSA-jrc7-96c5-q579). No asset or deployment changed.

## 2026-10-11: Keep browser acceptance aligned with the current interaction

The production browser runner still expected a retired gap-focus button and scrolled the inner details node even though its parent result panel owns scrolling. Update the harness to open the current “Uncovered sections” disclosure, select a mapped section, verify its line highlight and clearing, and send map gestures to an unobscured map point. Preview tests now select a currently rendered stop and preserve its transit mode in the shared URL. The corrected live-production run passed 34/34 checks with 14 captures. This is the headless browser slice only; it does not close same-document zoom, screen-reader, physical-device, comparison, or unaided-user acceptance. No product code changed.

## 2026-10-11: Keep MapLibre attribution and transit popup values out of HTML parsing

The T29 source-boundary review found that the built-in MapLibre attribution control is disabled and source attribution is a literal constant, but the visible attribution was still inserted with React dangerouslySetInnerHTML. Transit POI fields were escaped before a generated popup string was assigned to element.innerHTML. Although the hostile-input tests passed, both app-owned HTML parsing sinks were avoidable. The map now renders visible attribution as explicit React elements and builds popup elements with DOM APIs, assigning every dynamic field through textContent. The MapLibre source attribution remains literal and attributionControl remains false.

Focused route-popup and transit-popup suites pass 52/52; the full web suite passes 3,355/3,355 across 86 files; installed-dependency guards pass 42/42; TypeScript --noEmit passes. The first focused run caught the map caller defaulting to the full detail mode; the caller now explicitly requests compact mode and the rerun passes. No dependency install, data preparation, production build, asset change, or deployment ran.

This closes the app-owned popup/visible-attribution HTML sink review slice. It does not establish application exploitability or resolve the separate public MapLibre 6.1.0 asset-retention policy. The owner choice remains open before the next release. Advisory: https://github.com/maplibre/maplibre-gl-js/security/advisories/GHSA-jrc7-96c5-q579

Machine-readable result and source hashes: qa/revamp-r1/maplibre-boundary-hardening-20261011/summary.json

## 2026-10-11: Keep the Phase 4 candidate prepared but unsubmitted

The current source and unchanged Phase 4 data bundle passed local release staging, artifact validation, the dependency audit, the full web suite, the guarded Webpack build, and post-build manifest verification. The candidate pins the exact prior production frontend inventory for compatibility. Keep it unsubmitted until T29's public MapLibre 6.1.0 retention policy is decided and the remaining accessibility/owner acceptance gates are addressed. The build's SWC/Next.js version mismatch is recorded for follow-up. This preparation did not deploy, change the live pointer, or export/rescore data. Receipt: `qa/revamp-r1/t27-frontend-preparation-20261011/summary.json`.

## 2026-10-11: Review Vercel Hobby capacity for the T27 candidate

The exact prepared manifest has 7,225 staged files totaling 7,937,900,407 bytes; the largest is 5,242,860 bytes, below Vercel Hobby's 100 MB per-source-file limit. Its file count is below the 15,000 limit. Vercel currently documents a 45-minute deployment build limit, one concurrent deployment, and 10 GB of deployment storage. The compressed CLI archive has not been produced because this candidate has not been submitted. A read-only `vercel usage` query returned `Costs not found (404)`; actual deployment-storage usage/headroom is therefore unknown. Vercel identifies the team Dashboard's Usage page as the place to inspect Deployment Storage per project. Staged input bytes are not equivalent to deployed storage. The prior plain upload failed at 7.2 GB and must not be retried unchanged. Do not submit the T27 candidate until storage headroom and the T25/T26/T29 gates are resolved. No deployment, upgrade, deletion, export, or rescore occurred. Evidence: `qa/revamp-r1/t27-frontend-preparation-20261011/hosting-review.json`; current limits: https://vercel.com/docs/limits and https://vercel.com/changelog/deployment-storage-pricing-expands-to-existing-teams.

## 2026-10-11: Owner chose removal of the archived MapLibre 6.1.0 runtime

The owner chose to remove the archived MapLibre 6.1.0 files from the next release. This resolves the policy choice; it does not change the current production deployment. A fresh read-only check of `sgshiok.vercel.app` still returned HTTP 200 for the 6.1.0 worker (19,108 bytes) and shared module (479,327 bytes), as well as the current 6.4.1 files. The three archived 6.1.0 files (including the 5,984-byte license) total 504,419 bytes. Keep the original immutable T27 stage intact and prepare a replacement stage whose previous-frontend inventory omits all three `maplibre/6.1.0/` paths. The replacement still requires its own build/integrity gate and post-release checks; retained clients using those old URLs may need to reload.

The owner reports the Hobby team's 10 GB deployment storage is full. Read-only Vercel inventory identifies current production `dpl_CYm6EAxHRq37XDcptzpQRBi5VEP3` and older production `dpl_23q7z37TL8w4azb1kCJG22jq9GDW`, marked as a rollback candidate. Vercel did not expose per-deployment storage bytes through the available API. Its current [Hobby retention policy](https://vercel.com/changelog/hobby-projects-now-retain-fewer-deployments-to-free-up-storage) protects the three newest production deployments (and three newest deployments of any type); the two visible production records are within that protected set. The MapLibre removal is far too small to recover meaningful quota. Deleting `dpl_23q7z37TL8w4azb1kCJG22jq9GDW` would remove the known previous-production rollback target, so this remains a separate owner decision. No Vercel deployment or project was deleted, no plan was upgraded, and no release was submitted.

## 2026-10-11: Prepared the MapLibre-removal T27 replacement

A replacement T27 stage from `e810f9850e1b03d9c8a9ee19e996ff582f7a60b3` was created with all three archived 6.1.0 files omitted. Pre-build and post-build stage identity both returned `verified_not_deployed`; the release manifest SHA256 is `f6533a3a3fd9bfd44498b5c1c13fed572d1358a796624c101422ec49b4d2103f` for 7,222 staged files. The Webpack build passed with TypeScript and 8/8 static pages. Its retention manifest contains 14 previous frontend files / 1,455,623 bytes and no 6.1.0 paths. The existing 3,355-test / 86-file suite, 42 dependency guards, and npm audit remain applicable because the web, pipeline, and scripts source paths plus dependency lock did not change from the prior tested revision; they were not rerun. The SWC 16.3.3 / Next.js 16.4.0 warning remains. No deployment occurred. Receipt: `qa/revamp-r1/t27-frontend-preparation-20261011/maplibre-removal-candidate.json`.

## 2026-10-11: Check team-wide Vercel deployment inventory before storage cleanup

A read-only Vercel project listing returned 28 projects in the shared Hobby team. A team-wide deployment listing returned 66 READY deployments across those projects, including 37 production-target deployments. The endpoint exposed deployment IDs, status and commit metadata but no byte sizes; this is not evidence that `sgshiok`'s older production deployment is the main storage consumer. Vercel's documented per-project Deployment Storage readout is Dashboard → Usage. Supersede the earlier prompt to delete `dpl_23q7z37TL8w4azb1kCJG22jq9GDW` until the owner reviews per-project storage usage. Do not delete any deployment or project without identifying the storage contribution and separate owner approval. No Vercel state changed.

## 2026-10-11: Remove the older `sgshiok` rollback deployment after owner approval

The owner approved removing `dpl_23q7z37TL8w4azb1kCJG22jq9GDW` after reporting that the team's 10 GB Deployment Storage quota is full. Before removal, the deployment was READY, had no active aliases, and was the prior `sgshiok` production rollback candidate. The current production deployment `dpl_CYm6EAxHRq37XDcptzpQRBi5VEP3` held all three live aliases. `vercel rm dpl_23q7z37TL8w4azb1kCJG22jq9GDW --yes --scope theprawnvercel` completed successfully; a subsequent lookup returned 404 for the removed deployment, and the current aliases remained attached to the live deployment. This intentionally removes that rollback target. Vercel did not expose per-deployment storage bytes, and team storage usage after removal has not been measured. Check Dashboard → team Usage → Deployment Storage before submitting T27; do not infer a quota fix from the successful deletion.

## 2026-10-11: Align the T27 replacement with current production assets and omit MapLibre 6.1.0 source

The earlier T27 replacement filtered MapLibre 6.1.0 only from one retained archive; its tracked source copy would still have been included in a new release. `scripts/release_staging.py` now omits `web/public/maplibre/6.1.0/` from new release inventories while leaving all three source files in Git. The focused fixture verifies both properties. The full release-staging suite passes 102/102. Commit: `5a77e0db8963cd2b13698e89ef958bef89b2b024` on local `main`.

A separate corrected stage was prepared from that revision with the unchanged Phase 4 bundle and lamp overlay. It pins the filtered older frontend `bld_403kn1yag` and the actual current production frontend `bld_6ji4ku2ks`. Staging and source hashes passed; the release manifest SHA256 is `4198b036a725faecb129338792592e502275477fbb1c8c2080aa0ec1110a4cb4` for 7,229 files / 7,938,687,006 bytes. No MapLibre 6.1.0 paths are present. The guarded Webpack build and post-build identity verification passed; build ID `fyMYuQzDPWC_Qlxu228Rs`, retention manifest SHA256 `a42e42663d58992d9a502fade97304414e5d112f8c68a7013002a713997333ed`, 24 unique retained assets / 3,249,731 bytes. The known SWC 16.3.3 / Next.js 16.4.0 warning remains. The earlier T27 stage remains intact. This corrected stage has not been submitted or deployed. Vercel Deployment Storage headroom remains unmeasured, and T28 exception approval remains pending.

The exact captured-production-A to candidate-B retained-tab acceptance passed locally: 27/27 checks, 7 captures, preserved cache samples/sentinels, the exact retained old chunk hash, four selected-route viewport sizes, desktop/mobile ordinary navigation, and clean browser shutdown. This proves the controlled local transition for the corrected candidate; deployed identity/alias acceptance remains open. The full web suite passes 3,355/3,355 tests across 86 files and dependency guards pass 42/42. A web-only-stage suite attempt had 9 `ENOENT` failures because the stage excludes repository-level `scripts/` and `pipeline/`; running the suite from the repository web root passed. Receipt: `qa/revamp-r1/t01-candidate-local-preflight-20261011/observed-Ssxnkk/browser.json`.

The owner selected preparation of a limited-release exception after confirming the real-phone and unaided-user checks could not be completed. This is authorization to present the exception for review, not approval of the exception or deployment. The proposal is now pinned to the corrected source, manifest and build above; it waives only the named T25/T26 checks and leaves storage, T01 production identity, T02 and MapLibre removal as gates. No candidate was submitted or deployed.

## 2026-10-11: Recheck the current production release gates

Authenticated read-only `vercel inspect https://sgshiok.hong-yi.me` still identifies READY deployment `dpl_CYm6EAxHRq37XDcptzpQRBi5VEP3` with all three production aliases. HTTP HEAD returned 200 for the public MapLibre 6.1.0 shared module, worker and license; T29 is still open. The installed Vercel CLI 59.5.0 help defines `vercel usage` as billing MIUs/costs, with project/region grouping; it offers no Deployment Storage metric. No numeric post-removal storage usage is available through that command, and no new deployment was submitted.

## 2026-10-11: Verify T02 request paths in the corrected candidate

The existing local captured-production-A to candidate-B browser run records candidate B's ordinary navigation. The score-prefix, score-shard and geometry-shard plain JSON requests each returned HTTP 200; those three paths issued no `.json.gz` probes. Compressed postal and transit paths remained; one optional transit H3 request returned 404 for a cell with zero POIs. This confirms the candidate's request-path fix in the local run, not deployed cold/warm timing or M12 acceptance. Evidence: `qa/revamp-r1/t01-candidate-local-preflight-20261011/observed-Ssxnkk/browser.json`.

## 2026-10-11: Confirm the effect of pushing to `main`

The authenticated Vercel project API reports that `sgshiok` is linked to GitHub repository `hongyime/sgSHIOK2026`, production branch `main`, with `gitProviderOptions.createDeployments="enabled"` and no ignore-build command. A push to `main` can trigger a production deployment. Keep the prepared commits local until T27 storage headroom and T28 exception approval are resolved; do not disable Git deployments to bypass those gates.


## 2026-10-11: Approve T28 limited release and record current storage overage

The owner approved the candidate-specific T28 limited-release exception as written. It approves the limited-release exception for one public production release to the existing three aliases using source `5a77e0d`, the unchanged Phase 4 bundle, manifest SHA256 `4198b036a725faecb129338792592e502275477fbb1c8c2080aa0ec1110a4cb4`, and guarded build ID `fyMYuQzDPWC_Qlxu228Rs`. It waives only actual screen-reader/browser-chrome 200% zoom acceptance (T25) and physical-phone/unaided-user U01-U04 acceptance (T26). Those checks remain NOT RUN / NOT ACCEPTED. Reports/intake remain off. The approval does not waive storage, deployed T01 identity/route checks, T02 post-fix acceptance, or production removal of MapLibre 6.1.0 (T29).

The owner-provided Vercel Usage dashboard shows team Deployment Storage at 15.67 GB / 10 GB, 5.67 GB over the Hobby allowance, with “Exceeded free resources”. This is the team total, not a per-project breakdown. Vercel documents that Usage can be viewed by project and that Hobby deployments can be blocked while the team exceeds its 10 GB allowance. Before T27 submission, use Usage → Deployment Storage → Projects to identify the largest project contributors, then choose cleanup only after reviewing each deployment's storage contribution and rollback impact. Do not delete another deployment without specific owner approval. No deployment, further deletion, upgrade, or push occurred. Sources: https://vercel.com/docs/pricing/manage-and-optimize-usage ; https://vercel.com/docs/deployment-storage/optimize ; https://vercel.com/changelog/hobby-projects-now-retain-fewer-deployments-to-free-up-storage.


## 2026-10-11: Verify Vercel storage metric is not available through connected API

Read-only `vercel usage --scope theprawnvercel --group-by project --json` returned `Costs not found (404)`. The authenticated MCP request to `GET /v1/billing/charges` returned the same `costs_not_found` response. The current `vercel api list` route inventory contains billing charges and Blob storage endpoints but no Deployment Storage usage endpoint. Authenticated project/deployment metadata and deployment file listings do not expose the aggregate Deployment Storage amount by project. Vercel documents the project breakdown on Dashboard → Usage → Deployment Storage → Projects. No deployments, settings, aliases, or billing state changed. The owner-provided dashboard total remains 15.67 GB / 10 GB, and the T28 waiver is approved; T27 submission stays gated on storage remediation.


## 2026-10-11: Keep live Vercel sites during deployment cleanup

The owner approved removing older deployments while preserving live sites and the latest `smucourses` preview. Removed two old `spritescavenger` deployments and four older `smucourses` previews. Read-only Vercel inventory now returns only the preserved `spritescavenger` production deployment `dpl_43p4E1JjUQG86pARPCSzhFgmJZWv` and the preserved latest `smucourses` preview `dpl_63RxVyRzy8ZcubrUz9jnVtq2vZo2`. Their domains, projects, and Git repositories were not removed. The post-cleanup Deployment Storage figure has not yet been measured; no capacity reduction is assumed.

The earlier team inventory contained 28 Vercel projects. The owner subsequently deleted the empty `web` project; the current authenticated team list contains 27 projects. Most map to existing app repositories and verified project domains. Hobby already permits one concurrent build, so no concurrency change is needed for that meaning of “one deployment at a time.” Deployment history retention is a separate setting: current Vercel documentation says Hobby retains the last three created deployments and last three Ready production deployments, with active aliases/branches also protected. No retention setting changed. Sources: https://vercel.com/docs/deployment-retention ; https://vercel.com/docs/deployment-storage/optimize ; https://vercel.com/docs/builds/build-queues.


## 2026-10-11: Reconcile refreshed Deployment Storage after cleanup

The owner pasted the refreshed Last 30 Days → All Projects → Deployment Storage breakdown. It remains 15.67 GB / 10 GB: `sgshiok` 7.94 GB, `spritescavenger` 5.64 GB, `smucourses` 1.78 GB, and about 0.31 GB across smaller projects. Authenticated project/deployment API reads show only one retained deployment in each of the three largest projects: current `sgshiok` production `dpl_CYm6EAxHRq37XDcptzpQRBi5VEP3`, `spritescavenger` production `dpl_43p4E1JjUQG86pARPCSzhFgmJZWv`, and latest `smucourses` preview `dpl_63RxVyRzy8ZcubrUz9jnVtq2vZo2`. Thus the already removed older deployments were not the current storage footprint; removing another old deployment from these projects is not available while preserving the requested deployments.

The five 0 B chart entries highlighted by the owner (`web-1791713842791-GxJK`, `prj_A2DTs7DiRkORoiFuffa1acFGgVTf`, `prj_A0otOQrDYEL1AZHsDW4MoRuaH4uX`, `vercel_source_a8b944f18b4d452da1d84353e1ddfb1e-1789563377380-iWA8`, and `prj_1ORJHYa80Y6WWJsFhZpRNaSAEA8h`) all return 404 Project not found and are absent from the current team project list. Treat them as historical rows in the selected usage window; there are no projects to delete for these entries. Vercel documents Deployment Storage as GB-months, recording each project's daily maximum and adding those daily amounts across the billing period, so prior days can remain in the selected period after deletion: https://vercel.com/docs/deployment-storage.

T27 remains gated because the preserved current deployments alone exceed the displayed 10 GB allowance. The owner must decide whether to reduce current deployment outputs or authorize a limited production release with the possible quota rejection or billing impact. No deployment, project deletion, setting change, or push occurred in this recheck.

A read-only payload inspection found 7.38 GB in the 6,296 Phase 4 JSON data files. Gzipping a representative sample of 20 files reduced each from 5.00 MB to 0.21–0.31 MB (94.1–95.7% smaller). The staged candidate manifest already excludes the 0.30 GB scratch `tmp/` tree, so that is not an accidental upload saving. The runtime already requests and decodes selected `.json.gz` artifacts, and release staging omits a plain copy only when a matching gzip companion is already present. However, prior repository decisions explicitly require preserving protected gzip bytes and prohibit regenerating variants or altering frozen public data. This pass made no such change; the owner would need to explicitly authorize a representation-only compression exception before implementation. The new candidate's service-worker path and exact Vercel footprint would then need local verification. No data, code, or deployment changed.


## 2026-10-11: Owner authorizes representation-only gzip staging and temporary deployment removal

The owner authorized a new gzip-only representation for the unchanged `generated_20261010_full_rescore_phase4_merged` main data bundle, with the raw public JSON and existing gzip variants left untouched. New gzip files are written only inside a distinct release stage, carry source path/size/SHA256 metadata, and must decode to the exact original source bytes during preparation and every stage verification. The staged data-bundle pointer marks `jsonEncoding: "gzip"`; the loader uses gzip-only requests for this marked bundle and keeps existing bundle behavior unchanged. The data bundle's records, scores, geometry and source manifests do not change.

The owner also authorized temporarily removing only `spritescavenger` production deployment `dpl_43p4E1JjUQG86pARPCSzhFgmJZWv` and `smucourses` latest preview `dpl_63RxVyRzy8ZcubrUz9jnVtq2vZo2` to create rollout headroom, then publishing SHIOK, removing its old deployment only after production acceptance, and restoring the two removed deployments from their recorded Git commits. No project/domain deletion or other deployment removal is authorized.

The previously approved T28 exception waived only T25 screen-reader/browser-chrome zoom and T26 physical-phone/unaided-user checks, while retaining T01 identity, T02 production route behavior, T29 MapLibre removal and storage gates. That exception was pinned to pre-compression source `5a77e0d`, its prior release manifest, and build `fyMYuQzDPWC_Qlxu228Rs`. The compressed candidate will have new source, manifest, build and deployment identities; record them before cutover and ensure the T28 waiver is applicable to that candidate. No new release deployment or alias change is implied by this representation authorization.


## 2026-10-11: Prepare and verify the gzip-only source archive

Prepared candidate source `b465e79fb9c94f715bc0b1eaba9ef4892ab032d1`, data-stage manifest SHA256 `185494e718ae1a3f76a4f1616000ec9cc22c8f1d34734b2013650baf20c1ea5e`, and local build ID `Wekqj4AvQgNCzLOO9EnQv`. The local T01 captured-production-A to candidate-B browser pass completed 27/27 checks across seven captures. The Phase 4 main artifact is staged as 267,179,699 bytes; every gzip decodes to its original input SHA256. The source archive includes all 7,228 members, including 24 retained frontend assets, and verifies at 246,527,753 compressed bytes in three parts. Archive SHA256: `ff2c787371db2206e3cfdbbc7d255bda17bb36f897aa1b24123646069b2daf3b`. Production request SHA256: `2ec7160ea43fc6a4ed3131e86a6e51c81d2526cb29493a03848ce3220dd3ef28`; it holds custom domains during post-deployment acceptance.

The source archiver needed explicit support for the staging ledger's `previous-frontend` origin. It now includes those assets only under `web/public/_retained/`, separate from the main and overlay data. The source archive was packed and verified with that rule. The production deployment was not submitted, no temporary cleanup deployment was removed, and no alias changed. The previous T28 exception remains pinned to source `5a77e0d` / build `fyMYuQzDPWC_Qlxu228Rs`; owner confirmation to apply the same limited exception to this gzip candidate is pending.

## 2026-10-11: Apply T28 exception to the gzip-only candidate

The owner confirmed that the existing limited T28 exception applies to the exact replacement candidate: source `b465e79fb9c94f715bc0b1eaba9ef4892ab032d1`, gzip-stage manifest SHA256 `185494e718ae1a3f76a4f1616000ec9cc22c8f1d34734b2013650baf20c1ea5e`, and local build `Wekqj4AvQgNCzLOO9EnQv`. It waives only T25 actual screen-reader/browser-UI zoom checks and T26 physical-phone/unaided-user U01-U04 checks; those remain NOT RUN / NOT ACCEPTED. It does not waive storage headroom, deployed T01 identity and route checks, T02, or T29 MapLibre 6.1.0 removal. Reports/intake remain disabled. At approval time, the existing SHIOK aliases still pointed to `dpl_CYm6EAxHRq37XDcptzpQRBi5VEP3`; neither approved temporary cleanup deployment had yet been removed, and no release deployment or alias change had been submitted.

## 2026-10-11: Perform the approved temporary Vercel storage cleanup

After the candidate-specific T28 scope was approved, removed exactly `dpl_43p4E1JjUQG86pARPCSzhFgmJZWv` (`spritescavenger`, production, source `0a3a636c5b34dc7c00528154eae44d549167a72c`) and `dpl_63RxVyRzy8ZcubrUz9jnVtq2vZo2` (`smucourses`, preview, source `db5e87d5e7721595b74a6be3cd61e67b599e1d04`). Read-only Vercel API lookups for both IDs now return 404. No project was deleted. The current SHIOK production deployment `dpl_CYm6EAxHRq37XDcptzpQRBi5VEP3` still owns all three production aliases; the team has no Vercel deployments in BUILDING state. The last owner-provided storage breakdown was 15.67 GB with 5.64 GB and 1.78 GB in these two projects. Subtracting those values gives an estimated 8.25 GB before the new candidate; the authenticated CLI/API does not expose a refreshed aggregate storage figure, so this is an estimate, not a dashboard measurement.

## 2026-10-11: Submit the gzip-only SHIOK candidate with aliases held

After the two approved temporary deployment removals, submitted the verified source archive to production. All three archive parts uploaded successfully and Vercel created deployment `dpl_7mLqLdZmsEaPE9mcKjrqh8pUZmZz` at `sgshiok-4x5z2q430-theprawnvercel.vercel.app`, initially `INITIALIZING`. Source is `b465e79fb9c94f715bc0b1eaba9ef4892ab032d1`, stage manifest SHA256 `185494e718ae1a3f76a4f1616000ec9cc22c8f1d34734b2013650baf20c1ea5e`, archive SHA256 `ff2c787371db2206e3cfdbbc7d255bda17bb36f897aa1b24123646069b2daf3b`, and request SHA256 `2ec7160ea43fc6a4ed3131e86a6e51c81d2526cb29493a03848ce3220dd3ef28`. Custom-domain assignment was disabled. Deployed T01/T02/T29 acceptance has not run; the prior production deployment still holds all three aliases.

## 2026-10-11: Keep all SHIOK aliases on the current production during acceptance

Although the deployment request disabled custom-domain assignment, Vercel assigned `sgshiok-theprawnvercel.vercel.app` (the project system alias) to the new production deployment. Immediately reassigned that alias to current production `dpl_CYm6EAxHRq37XDcptzpQRBi5VEP3`. Vercel's alias API now confirms the old deployment owns all three public aliases and the candidate owns none. The candidate remains accessible through its unique deployment URL for acceptance.

## 2026-10-11: Pass deployed candidate acceptance before alias cutover

Candidate `dpl_7mLqLdZmsEaPE9mcKjrqh8pUZmZz` is READY at `sgshiok-4x5z2q430-theprawnvercel.vercel.app`. Its deployed browser acceptance passed 14/14: postal 018956 and warm 238801 routes both rendered with four route features; 390x844, 390x667, and 320x667 layouts fit without horizontal overflow; main bundle traffic used gzip-only JSON and produced no plain-JSON fallback requests. The gzip manifest probe returned 200 (12,223 bytes); the plain manifest returned 404. Twenty-three main gzip requests were observed; two optional nearby transit H3 shards returned 404 while both routes rendered `ready`. No browser runtime errors were recorded. All three tracked MapLibre 6.1.0 assets (`maplibre-gl-worker.mjs`, `maplibre-gl-shared.mjs`, `LICENSE.txt`) return 404, and no 6.1.0 asset was requested. Report: `qa/revamp-r1/t01-candidate-deployed-20261011/run-03/result-1791721183572.json`. The owner-approved T28 waiver remains limited to the unaccepted T25/T26 human checks. The old deployment still owns all three public aliases; candidate owns none.

## 2026-10-11: Cut over all SHIOK aliases to the accepted candidate

After deployed T01/T02/T29 passed, assigned `sgshiok.hong-yi.me`, `sgshiok.vercel.app`, and `sgshiok-theprawnvercel.vercel.app` to READY candidate `dpl_7mLqLdZmsEaPE9mcKjrqh8pUZmZz`. Vercel's alias API confirms all three map to that exact deployment and project. Both public custom domains return HTTP 200; each alias serves the candidate gzip manifest with HTTP 200. The project team hostname redirects through Vercel SSO on a plain unauthenticated request, as before. The old deployment has not yet been removed; the public-alias browser route check and restoration of temporary cleanup targets remain.

## 2026-10-11: Complete public cutover and restore the temporary cleanup deployments

The public-alias browser route acceptance passed 14/14 at `qa/revamp-r1/t01-candidate-deployed-20261011/run-04/result-1791721373685.json`. It passed against `https://sgshiok.hong-yi.me/` after all three aliases mapped to candidate `dpl_7mLqLdZmsEaPE9mcKjrqh8pUZmZz`. With deployed T01/T02/T29 and public-domain acceptance complete, safely removed superseded deployment `dpl_CYm6EAxHRq37XDcptzpQRBi5VEP3`; Vercel API lookup returns 404 and all three aliases remain on the candidate.

Restored `spritescavenger` production sequentially from Git SHA `0a3a636c5b34dc7c00528154eae44d549167a72c` as READY deployment `dpl_8LSFnLKGAKDoCHeYVDE2tDBZeSXP`. Its `spritescavenger.hong-yi.me` and `spritescavenger.vercel.app` hosts return HTTP 200, and Vercel's alias API confirms the custom and project aliases map to the restored deployment. After that build completed, restored `smucourses` preview from branch `data-sync/2026-10-11`, exact SHA `db5e87d5e7721595b74a6be3cd61e67b599e1d04`, as READY deployment `dpl_BHYEcRy3eTyUFHwqSJDVZKuzaJaQ` (`target: null`). The branch alias `smucourses-git-data-sync-2026-10-11-theprawnvercel.vercel.app` returns HTTP 200. A first API attempt with `target: preview` was reported as a production deployment; canceled it before aliasing, then retried with `target` omitted (Vercel REST API's documented preview default). Canceled deployment `dpl_2NGVUhsnCqzXq48kjB2CjW5Mcq4i` has no aliases. No project or domain was deleted.

The latest owner-provided team Deployment Storage value is still historical: 15.67 GB / 10 GB before this cleanup. The 8.25 GB arithmetic estimate applied only while the two large deployments were absent. After restoring them, a rough current retained-deployment estimate is 15.67 - 7.94 + 0.276 ≈ 8.01 GB, assuming the spritescavenger/smucourses outputs match their previous project rows and the gzip stage reflects SHIOK's stored output. This is not a dashboard measurement. Vercel's 30-day storage metric can retain prior daily highs, and authenticated CLI/API does not expose the aggregate, so refresh Usage before claiming the displayed value is below quota: https://vercel.com/docs/deployment-storage. T28 continues to waive only T25/T26, which remain NOT RUN / NOT ACCEPTED.
