# CS60 — Post CS54 Observability Followup

**Status:** 🔄 In Progress
**Depends on:** CS54
**Parallel-safe with:** CS52, CS53, CS63, CS65, CS66, CS67, CS68
**Notes:** Claimed by yoga-gwn-c3 on 2026-04-26T23:50Z, then released by yoga-gwn on 2026-05-10T17:30Z after the CS60-3 Days 0-14 backfill ([PR #335](https://github.com/henrik-me/guesswhatisnext/pull/335), `0d72172`). Currently unclaimed; any orchestrator may claim the remaining work.
**Origin:** CS54 closed cleanly with verification green, but left four pieces of work that were not actionable on close-out day:
- 3 cost-measurement windows that depend on calendar dates (+24h / +7d / +30d after enable).
- 3 qualitative observability gaps (`dependencies` / `traces` / `exceptions` tables) where the right answer depends on what the +30d cost measurement says about ingest headroom.

CS60 carries all of that forward as discoverable, claimable tasks. CS60 was filed 2026-04-25T23:35Z by yoga-gwn-c2 in response to the policy clarification that **all deferred items must be in a CS — not in an appendix in a done file** — so a future operator browsing `project/clickstops/planned/` sees this work without having to know to read CS54''s done file.

**Predecessor:** [CS54 (done)](../done/done_cs54_enable-app-insights-in-prod.md). The qualitative analysis for CS60-4/5/6 lives in [§ CS54-9 Deferred Work Evaluation appendix](../done/done_cs54_enable-app-insights-in-prod.md#cs54-9--deferred-work-evaluation-appendix) — read it before claiming any of those tasks; it documents the options + recommendations that CS60 implements (or rejects, with rationale).

**Companion data file:** [`cs60-data-appendix.md`](cs60-data-appendix.md) is the durable, append-only record of empirical observability data — baseline from CS54-6, per-deploy ingest summaries appended by CS41 deploys, the windowed measurements for CS60-1/2/3, and CS60-4/5/6 disposition evidence. CS60's task descriptions point at sections of that file for actual recording of values; CS60 itself stays a planning doc.

## Goal

Resolve every piece of observability follow-up from CS54 to either ✅ done, ✅ no-action-needed (with rationale), or ✅ split-into-new-CS (with link). Nothing that was deferred from CS54 may end CS60 in an "unaddressed" state.

## Tasks

| # | Task | Status | Date / trigger | Notes |
|---|------|--------|---------------|-------|
| CS60-1 | (umbrella) +24h cost-watch window. Split into daily sub-tasks CS60-1a..CS60-1n, one per UTC day from baseline (2026-04-25) through the +24h marker. | 🟡 In progress | 2026-04-26T22:39Z | Replaces CS54-8 first window. Per-day split lets each day's measurement land independently and survives noisy/active days without blocking the next. |
| CS60-1a | Day 0 — 2026-04-25 (baseline + activation day). Run [§ Daily KQL](#kql--cost-measurement-cs60-1-cs60-2-cs60-3) against `gwn-ai-staging` + `gwn-ai-production`. Append daily row to data appendix. Compare to CS54-6 baseline. | ⬜ | After CS60 claim | Backfill — captured retroactively on CS60-1a-execution day. |
| CS60-1b | Day 1 — 2026-04-26 (today, +24h). Same KQL pattern as CS60-1a. **Cost comparison vs Day 0 + cumulative since baseline.** | ⬜ | 2026-04-26T22:39Z | Original CS60-1 trigger — this is the canonical "+24h" measurement. |
| CS60-1c | Day 2 — 2026-04-27 backfill. Run workspace-direct KQL, Cost Management DKK, and Container Apps metrics; append daily row to data appendix. | ✅ Done | 2026-04-30 backfill | Recorded in [`cs60-data-appendix.md`](cs60-data-appendix.md#day-2--2026-04-27-cs60-1c). PR: [#320](https://github.com/henrik-me/guesswhatisnext/pull/320). Appendix Manifest remains the source of truth for recorded days. |
| CS60-2c | Day 3 — 2026-04-28 backfill. Same daily KQL/cost/metrics pattern as CS60-1c. | ✅ Done | 2026-04-30 backfill | Recorded in [`cs60-data-appendix.md`](cs60-data-appendix.md#day-3--2026-04-28-cs60-2c). PR: [#320](https://github.com/henrik-me/guesswhatisnext/pull/320). Appendix Manifest remains the source of truth for recorded days. |
| CS60-2d | Day 4 — 2026-04-29 backfill. Same daily KQL/cost/metrics pattern as CS60-1c. | ✅ Done | 2026-04-30 backfill | Recorded in [`cs60-data-appendix.md`](cs60-data-appendix.md#day-4--2026-04-29-cs60-2d). PR: [#320](https://github.com/henrik-me/guesswhatisnext/pull/320). Appendix Manifest remains the source of truth for recorded days. |
| CS60-2 | (umbrella) +7d cost-watch window. Daily sub-tasks recorded as CS60-2c (Day 3), CS60-2d (Day 4), CS60-2e (Day 5), CS60-2f (Day 6 partial), and CS60-2h (Day 7 partial — canonical "+7d" interpretation). Day 2 is recorded under CS60-1c and CS60-2g is unused in this split. | ✅ Done | 2026-04-27T22:39Z..2026-05-02T18:30Z | Closed by yoga-gwn 2026-05-02T18:30Z. Replaces CS54-8 second window. Days 6/7 cost has Cost Management closing-day lag and will retro-fill — will be amended during CS60-3i. Appendix Manifest is the source of truth for recorded days. See [§ +7d cost-watch close-out (CS60-2h)](cs60-data-appendix.md#7d-cost-watch-close-out-cs60-2h). |
| CS60-2e | Day 5 — 2026-04-30. Same daily KQL/cost/metrics pattern as CS60-1c. | ✅ Done | 2026-05-02T18:30Z | Recorded in [`cs60-data-appendix.md`](cs60-data-appendix.md#day-5--2026-04-30-cs60-2e). UTC day fully closed at capture; closed-day Day 5 total 2.54 DKK / 2.07 MB prod AI (re-captured 2026-05-10; original record 2.55 DKK was within ±0.01 rounding). |
| CS60-2f | Day 6 — 2026-05-01. Same daily KQL/cost/metrics pattern as CS60-1c. | ✅ Done (closed-day) | 2026-05-02T18:30Z (orig); re-captured 2026-05-10 | Recorded in [`cs60-data-appendix.md`](cs60-data-appendix.md#day-6--2026-05-01-cs60-2f). **Superseded original "Cost partial (CM lag)" note:** the 2026-05-10 closed-day re-pull (≥9 days after UTC close) confirms the missing `Standard *Idle/Active Usage` meters are a genuine CM compute-meter gap (Days 6-9), NOT lag — see CS60-3 umbrella row Notes for the cross-day finding and recommended follow-up. |
| CS60-2h | Day 7 — 2026-05-02. Canonical "+7d" interpretation point and CS60-2 close. | ✅ Done (closed-day) | 2026-05-02T18:30Z (orig); re-captured 2026-05-10 | Recorded in [`cs60-data-appendix.md`](cs60-data-appendix.md#day-7--2026-05-02-cs60-2h). Original capture was mid-UTC-day (~75 % through). **Superseded original "Recheck during CS60-3i" note:** closed-day re-capture filled workspace ingest (0.03 → 0.08 DKK) but Container Apps compute meters remain absent (same CM gap as Days 6, 8, 9). +7d interpretation refreshed in the close-out section with closed-day data; see CS60-3 umbrella row Notes for the gap finding. |
| CS60-3 | (umbrella) +30d cost-watch window. Daily sub-tasks CS60-3i..CS60-3{?} for Day 8..Day 30 (2026-05-03..2026-05-25). CS60-3{Day30} is the **decision point**: record headroom-vs-5GB-free-tier conclusion. This is the input that CS60-4 / CS60-5 / CS60-6 wait on. | 🟡 In progress (Days 0-14 captured + closed-day; Days 15-30 pending) | 2026-05-03T22:39Z..2026-05-25T22:39Z | Replaces CS54-8 third window. Daily cadence avoids the "skip 23 days then panic" failure mode. **Days 8-14 backfilled 2026-05-10 by yoga-gwn (sub-agent)** — see [`cs60-data-appendix.md` § +14d midpoint roll-up](cs60-data-appendix.md#14d-midpoint-roll-up-cs60-3o) and [§ second-pass projection](cs60-data-appendix.md#cs60-3-second-pass-projection-days-0-14-actuals). **Days 0-7 also re-captured with closed-day CM data** in the same backfill pass — original `Captured:` timestamps preserved with `Re-captured:` annotations; material deltas (Day 1 +1.15 DKK, Day 4 +1.45 DKK) called out per-section. **Material finding:** Days 6-9 (2026-05-01..2026-05-04) show a Cost Management compute-meter gap (no `Standard *Idle/Active Usage` meters emitted for either Container App despite ≥9 days closure) — documented in the +14d roll-up; recommended follow-up CS to file an Azure support ticket / cross-check via Consumption Usage Details API. CS60-3 +30d decision still owed via daily ticks Days 15..30. |
| CS60-3i | Day 8 — 2026-05-03. Same daily KQL/cost/metrics pattern as CS60-1c. | ✅ Done | 2026-05-10 backfill | Recorded in [`cs60-data-appendix.md`](cs60-data-appendix.md#day-8--2026-05-03-cs60-3i). Highest-ingest day in the 14-day window (prod AI 7.50 MB; 8,990 dependencies + 48 exceptions; replicas peaked at 3). UTC day fully closed at capture. **CM compute-meter gap day** — no Container Apps cost meters emitted; only workspace ingestion (0.13 DKK). |
| CS60-3j | Day 9 — 2026-05-04. Same daily KQL/cost/metrics pattern as CS60-1c. | ✅ Done | 2026-05-10 backfill | Recorded in [`cs60-data-appendix.md`](cs60-data-appendix.md#day-9--2026-05-04-cs60-3j). Quiet day; prod AI 0.17 MB / 17 requests. **CM compute-meter gap day** — total cost 0.00 DKK. |
| CS60-3k | Day 10 — 2026-05-05. Same daily KQL/cost/metrics pattern as CS60-1c. | ✅ Done | 2026-05-10 backfill | Recorded in [`cs60-data-appendix.md`](cs60-data-appendix.md#day-10--2026-05-05-cs60-3k). First post-gap day; CM compute meters resume normally (prod 2.12 DKK + staging 0.03 DKK + workspace 0.00 DKK = 2.15 DKK). |
| CS60-3l | Day 11 — 2026-05-06. Same daily KQL/cost/metrics pattern as CS60-1c. | ✅ Done | 2026-05-10 backfill | Recorded in [`cs60-data-appendix.md`](cs60-data-appendix.md#day-11--2026-05-06-cs60-3l). Steady; prod replicas peaked at 2. Total 2.56 DKK. |
| CS60-3m | Day 12 — 2026-05-07. Same daily KQL/cost/metrics pattern as CS60-1c. | ✅ Done | 2026-05-10 backfill | Recorded in [`cs60-data-appendix.md`](cs60-data-appendix.md#day-12--2026-05-07-cs60-3m). Brief staging activity (522 dependencies, 50 requests) — incidental, not a controlled CS60-4 probe. Total 2.67 DKK. |
| CS60-3n | Day 13 — 2026-05-08. Same daily KQL/cost/metrics pattern as CS60-1c. | ✅ Done | 2026-05-10 backfill | Recorded in [`cs60-data-appendix.md`](cs60-data-appendix.md#day-13--2026-05-08-cs60-3n). Highest exception count (68 prod) + first AppTraces row of window. Total 2.66 DKK. |
| CS60-3o | Day 14 — 2026-05-09. Same daily KQL/cost/metrics pattern as CS60-1c. **Canonical "+14d midpoint" interpretation point.** | ✅ Done | 2026-05-10 backfill | Recorded in [`cs60-data-appendix.md`](cs60-data-appendix.md#day-14--2026-05-09-cs60-3o); +14d roll-up added in same PR — see [§ +14d midpoint roll-up](cs60-data-appendix.md#14d-midpoint-roll-up-cs60-3o) and refreshed [§ second-pass projection (Days 0-14 actuals)](cs60-data-appendix.md#cs60-3-second-pass-projection-days-0-14-actuals). 30-day projection: 75-81 DKK/month (≈$10.80-$11.55), 122.7-169.0 MB ingest (2.40-3.30 % of 5 GB free tier). **Free-tier headroom decision: > 4 GB/month margin under every scenario** — CS60-4/5/6 gating input empirically resolved; final confirmation still owed at +30d (2026-05-25). |
| CS60-4 | **Gap 1 — `dependencies` table investigation.** The CS54 done file (Gap 1 + the post-close finding) shows the local OTLP collector receives `execSql gwn` (kind=CLIENT) spans from the `tedious` driver, but `gwn-ai-staging`''s `dependencies` table was empty during CS54-6 verification. Investigate the exporter edge: (a) probe `gwn-ai-staging` with ≥ 20 leaderboard requests; (b) re-run `dependencies | where timestamp > ago(1h)`; (c) if still empty, inspect `instrumentationLibrary.name` on the local `execSql` spans to confirm whether the filter in [`server/telemetry.js:23-27`](../../../server/telemetry.js) drops them on the way to AzMonitorTraceExporter; (d) if filter widening is needed, ship it gated behind container:validate. **Decide-then-do**: if CS60-3 shows headroom > 4GB/month, implement; if headroom ≤ 1GB/month, defer to a future CS and close this task with rationale; if 1-4GB, sample the exporter rather than full-export. | 🟡 Provisional: prod auto-resolved; staging parity still unverified | After CS60-3 final | **Updated 2026-05-02T18:30Z by yoga-gwn during CS60-2 close-out — provisional, NOT yet "auto-resolved":** **Prod side** — `gwn-ai-production` `AppDependencies` is populating every day (Day 4: 465/0.34 MB; Day 5: 2508/1.85 MB; Day 6: 920/0.68 MB; Day 7 partial: 35/0.03 MB; 8-day total ≈ 17.32 MB across the workspace). The `tedious` `execSql` spans ARE flowing through to App Insights. **Filter note:** [`server/telemetry.js:12-27`](../../../server/telemetry.js) explicitly enables only `instrumentation-http` + `instrumentation-express`, so the spans must be bypassing `getNodeAutoInstrumentations()` rather than being admitted by that filter — consistent with the post-CS54 speculation that the `tedious` driver emits OTel client spans directly. Filter-widening work is therefore unlikely to be needed for prod. **Why CS54-6 prod showed 0:** CS54-6's three prod leaderboard probes all hit the `503 capacity-exhausted` path (see `done_cs54...:427-435,563`), making that probe set a non-representative outage-path sample rather than evidence of an exporter bug. **Staging side** — Day 6 produced 69 staging `AppDependencies` rows from incidental deploy/probe traffic (positive signal, but not a controlled verification). Days 5 and 7 staging zeros are non-evidence (CS58 scale-to-zero / no traffic). Still owed: a deliberate ≥ 20-leaderboard-request probe against `gwn-ai-staging` (option (a) of original task) before flipping to "auto-resolved". |
| CS60-5 | **Gap 2 — `traces` table (Pino → AI log forwarding).** CS54-9 Gap 2 recommendation was "stay on cross-table KQL bridge until an incident proves it inadequate." Re-evaluate that recommendation in light of: (a) CS60-3 headroom data; (b) any incident-investigation sessions that ran the bridge query between 2026-04-25 and CS60-3 close. If no incidents proved the bridge inadequate, close as "decided not to do — bridge query in `docs/observability.md` § B.5 is sufficient." If even one incident hit the bridge wall, file a follow-up CS for one of the two implementation options (Pino transport vs OTel logs SDK) — pick based on whichever option the incident artifact most clearly supports. | ⬜ | After CS60-3 | Reads from CS54-9 Gap 2. CS60-3 first-pass already shows 5 GB headroom is not the constraint; final disposition still depends on whether any incident-investigation pain point shows up between now and CS60-3 close. |
| CS60-6 | **Gap 3 — `exceptions` table (typed stack traces).** CS54-9 Gap 3 explicitly depends on the Gap 2 (CS60-5) decision. If CS60-5 implements log forwarding via Option A (Pino transport) and Pino''s `err` field flows through, this is mostly free → close as "decided not to do — covered by CS60-5." If CS60-5 closes as "no action," then this task implements Option A from Gap 3 (explicit `trackException` calls in the error-handler middleware at [`server/app.js:457`](../../../server/app.js) + a global `unhandledRejection` / `uncaughtException` handler). | ⬜ | After CS60-5 | Reads from CS54-9 Gap 3. |
| CS60-7 | Close CS60. Move file to `done/`. Closing summary records: cost-watch actuals; for each of CS60-4/5/6, the resolution (implemented / split-out / cancelled-with-reason); link back to CS54-9 appendix; update CONTEXT.md if any of the implementations affects architecture. | ⬜ | After CS60-4/5/6 all closed | Backfill the long-closed daily windows starting at CS60-3p (Day 15 = 2026-05-10) through the Day 30 decision point, first confirming Cost Management and Log Analytics retention. At close-out, explicitly decide whether the Days 6-9 Cost Management compute-meter gap warrants a follow-up Azure support / Consumption Usage Details API clickstop or should be cancelled with reason. |

> **Task mapping note (CS60-1c backfill):** the CS60-1 umbrella row above is preserved as originally claimed for historical context. The missed Day 2 backfill was recorded as CS60-1c after the PR #293/offline window; the appendix Manifest is the source of truth for which UTC days are recorded, and the current +7d split leaves CS60-2g unused as a daily tick.

## KQL — cost measurement (CS60-1, CS60-2, CS60-3)

> **CS60-1a finding (2026-04-26, refined):** the original CS60 plan KQL queries `requests` / `dependencies` against the AI scope and computes `_BilledSize`. **Empirically observed:** against `gwn-ai-staging` those AI-scope queries return **0 rows** even when the underlying workspace tables (`AppRequests`/`AppDependencies`) clearly contain rows for the same window. Against `gwn-ai-production` the same AI-scope queries return data normally. Both AI components are workspace-mode (`ingestionMode: LogAnalytics`, both → `workspace-gwnrg6bXt`); root cause for the staging-only asymmetry is unknown and tracked under CS60-4 as part of the Gap-1 investigation. **Operational fix:** query the workspace directly via `az monitor log-analytics query` against the workspace `customerId` — that pattern works reliably for both envs. KQL below uses the workspace-direct form.

### Per-day daily measurement (CS60-1a..CS60-3{Day30})

Resolve the workspace customerId once, then run the daily query. Replace `<workspace-customer-id>` with the result.

```powershell
az monitor log-analytics workspace show `
  --ids /subscriptions/<sub>/resourceGroups/gwn-rg/providers/Microsoft.OperationalInsights/workspaces/workspace-gwnrg6bXt `
  --query customerId -o tsv

$cust = '<workspace-customer-id>'
$kql = 'union withsource=Tbl AppRequests, AppDependencies, AppTraces, AppExceptions, AppPerformanceCounters, AppMetrics, AppPageViews, AppBrowserTimings, AppAvailabilityResults, AppSystemEvents | where TimeGenerated > ago(2d) | summarize bytes = sum(_BilledSize), rows = count() by _ResourceId, day = bin(TimeGenerated, 1d), Tbl | order by day asc, _ResourceId asc, bytes desc'
az monitor log-analytics query --workspace $cust --analytics-query $kql -o json
```

The `2d` window is enough overlap for daily ingestion to be complete (Azure ingestion lag is typically < 5 min, can spike to ~15 min). For CS60-3 +30d, change to `30d`.

### Whole-workspace cost (CS60-3 final decision)

The 5 GB free tier is **per workspace**, not per AI component. App Insights tables are usually a small slice of total ingest — `ContainerAppSystemLogs_CL` and `ContainerAppConsoleLogs_CL` typically dominate. Run this against the workspace at +30d before drawing free-tier-headroom conclusions:

```powershell
az monitor log-analytics query --workspace $cust --analytics-query 'union withsource=Tbl * | where TimeGenerated > ago(30d) | summarize bytes = sum(_BilledSize), rows = count() by Tbl | order by bytes desc' -o json
```

### Per-day shape (CS60-3 growth-trend look)

```powershell
az monitor log-analytics query --workspace $cust --analytics-query 'union withsource=Tbl * | where TimeGenerated > ago(30d) | summarize bytes = sum(_BilledSize) by Tbl, day = bin(TimeGenerated, 1d) | order by day asc, bytes desc' -o json
```

## $ cost + Container Apps compute / memory (CS60-1, CS60-2, CS60-3)

> **Per-day report contract (added 2026-04-26).** Each daily measurement (CS60-1a..CS60-3{Day30}) records — for both `gwn-staging` and `gwn-production` — not just the AI ingest bytes but ALSO:
> 1. **Resource cost in DKK**, broken down by meter (Standard vCPU Active / Idle Usage, Standard Memory Active / Idle Usage, Analytics Logs Data Ingestion, etc.) per resource (`gwn-staging`, `gwn-production`, `workspace-gwnrg6bXt`, `gwn-sqldb/*`, `gwn-ai-*`).
> 2. **Container Apps compute** — `UsageNanoCores` daily average + `Replicas` daily max.
> 3. **Container Apps memory** — `WorkingSetBytes` daily average (also max if it deviates materially).
> 4. **Container Apps requests** — `Requests` daily total (cross-check against AI `AppRequests` row count).
> 5. **Container Apps restarts** — `RestartCount` daily max (alerts to silent crash-loops).
>
> Per-day storage cost (Azure SQL `gwn-sqldb`) is captured in the cost-by-meter step automatically; no separate query needed for the per-day cadence. If `gwn-sqldb` shows non-zero cost on a day where the app did NO writes, that's a finding worth investigating in CS60-4.

### Cost query (Cost Management API)

The `az consumption` CLI is in preview and returns inconsistent results for empty days. Use the Cost Management `query` REST endpoint instead:

```powershell
$body = @{
  type = 'Usage'
  timeframe = 'Custom'
  timePeriod = @{ from = '<YYYY-MM-DD>T00:00:00Z'; to = '<YYYY-MM-DD>T23:59:59Z' }
  dataset = @{
    granularity = 'Daily'
    aggregation = @{ totalCost = @{ name = 'Cost'; function = 'Sum' } }
    grouping = @( @{ type = 'Dimension'; name = 'ResourceId' }, @{ type = 'Dimension'; name = 'Meter' } )
  }
} | ConvertTo-Json -Depth 10 -Compress
$body | Out-File -Encoding ascii .\cost_q.json
az rest --method post `
  --uri 'https://management.azure.com/subscriptions/<sub>/resourceGroups/gwn-rg/providers/Microsoft.CostManagement/query?api-version=2023-11-01' `
  --body '@cost_q.json' -o json
Remove-Item .\cost_q.json
```

The response is `properties.rows` shaped `[Cost, UsageDate(YYYYMMDD), ResourceId, Meter, Currency]`. Filter rows where `Cost > 0` and group by ResourceId+Meter for the appendix table.

### Container Apps metrics query (per env per day)

```powershell
$staging = '/subscriptions/<sub>/resourceGroups/gwn-rg/providers/Microsoft.App/containerapps/gwn-staging'
$prod    = '/subscriptions/<sub>/resourceGroups/gwn-rg/providers/Microsoft.App/containerapps/gwn-production'

foreach ($r in @($staging, $prod)) {
  foreach ($spec in @(
    @{m='UsageNanoCores'; agg='Average'},   # divide by 1e9 for cores
    @{m='WorkingSetBytes'; agg='Average'},  # divide by 1024*1024 for MiB
    @{m='Replicas'; agg='Maximum'},
    @{m='Requests'; agg='Total'},
    @{m='RestartCount'; agg='Maximum'}
  )) {
    az monitor metrics list --resource $r --metrics $spec.m --aggregation $spec.agg `
      --interval P1D --start-time '<YYYY-MM-DD>T00:00:00Z' --end-time '<YYYY-MM-DD>T23:59:59Z' -o json
  }
}
```

Available metric definitions discoverable via `az monitor metrics list-definitions --resource <containerapp-id>`.

## KQL — Gap 1 investigation (CS60-4)

> **Note:** consistent with the CS60-1a finding above, classic AI-scope `dependencies` queries return 0 rows against `gwn-ai-staging` (root cause unknown, tracked under CS60-4 Gap-1) but work normally against `gwn-ai-production`. To keep Gap 1 investigation reliable across both envs, query the workspace `AppDependencies` table directly via `az monitor log-analytics query`. The classic AI-scope `dependencies` query against staging would produce a false-empty result and drive an incorrect CS60-4 disposition.

After hitting `gwn-ai-staging` with ≥ 20 `/api/scores/leaderboard` probes, run against the workspace:

```powershell
$cust = '<workspace-customer-id>'   # see § KQL — cost measurement for how to resolve
az monitor log-analytics query --workspace $cust --analytics-query 'AppDependencies | where TimeGenerated > ago(15m) and _ResourceId contains "gwn-ai-staging" | summarize n = count() by Type, Name | order by n desc' -o json
```

If empty, pull the local span shape for comparison (run from a `dev:mssql` container):

```bash
docker cp <collector-container>:/data/traces.json /tmp/traces.json
# Then in Node or jq, look at resourceSpans[].scopeSpans[].scope.name on the execSql spans
# to see what instrumentationLibrary.name AzMonitorTraceExporter would filter on.
```

## Measurements

Daily detail lives in [`cs60-data-appendix.md`](cs60-data-appendix.md). Roll-up summary:

| Window | Date run | `gwn-ai-staging` (MB) | `gwn-ai-production` (MB) | Notes |
|--------|----------|----------------------|-------------------------|-------|
| +24h   | 2026-04-26 (CS60-1a/1b) | _see appendix_ | _see appendix_ | KQL bug fixed mid-execution; appendix has corrected workspace-tables data. |
| +7d    | 2026-05-10 (closed-day refresh) | 9.23 (Days 0-7 sum) | 12.70 (Days 0-7 sum) | 8-day cost total **17.76 DKK** (closed-day, vs original recorded 15.11). Per-day workspace-wide ingest 30.18 MB / 8 days = 3.77 MB/day. Days 6-7 CM compute-meter gap noted; Day 1 +1.15 DKK / Day 4 +1.45 DKK material retro-fills. See [§ +7d cost-watch close-out](cs60-data-appendix.md#7d-cost-watch-close-out-cs60-2h). |
| +14d   | 2026-05-10 (CS60-3o) | 9.69 (Days 0-14 sum) | 37.56 (Days 0-14 sum) | 15-day cost total **30.51 DKK** (lag-corrected ≈ 40.4 DKK accounting for Days 6-9 CM compute-meter gap). Per-day workspace-wide ingest 61.31 MB / 15 days = 4.09 MB/day → 122.7 MB/30day = 2.40 % of 5 GB free tier. Steady-state 30-day cost projection 75-81 DKK/month (≈$10.80-$11.55). Prod AI ingest rising 1.59→3.55 MB/day; staging falling 1.16→0.06 MB/day (CS58 fully effective). See [§ +14d midpoint roll-up](cs60-data-appendix.md#14d-midpoint-roll-up-cs60-3o). |
| +30d   | _pending_ | _pending_ | _pending_ | Decision recorded here. Drives CS60-4/5/6. Final confirmation of free-tier headroom > 4 GB/month decision. |

## Acceptance criteria

- [ ] All three measurement windows (CS60-1/2/3) executed and recorded in the Measurements table.
- [ ] CS60-3 +30d decision recorded (free-tier headroom: ≤ 1GB / 1-4GB / > 4GB).
- [ ] CS60-4 (`dependencies` investigation): closed as one of {implemented, sampled, deferred-with-rationale, no-op-with-rationale}. Local + staging + prod telemetry validation per [CONVENTIONS.md § 4a](../../../CONVENTIONS.md#4a-telemetry--observability-mandatory-for-all-new-work) if implemented.
- [ ] CS60-5 (`traces` table): closed as one of {implemented-via-PinoTransport, implemented-via-OTelLogs, deferred-to-new-CS-with-link, decided-not-to-do-with-rationale}.
- [ ] CS60-6 (`exceptions` table): closed as one of {free-from-CS60-5, implemented-via-trackException, deferred, decided-not-to-do-with-rationale}.
- [ ] No CS54-9 deferred item ends CS60 in an unaddressed state.

## Why CS60 covers all four work items rather than splitting them

Per the project rule that **all deferred items must be in a CS** (current / new / another existing — or explicitly cancelled), the CS54-9 appendix-in-done-file pattern was insufficient because it hid the work from `project/clickstops/planned/` browse. CS60 folds everything together because the four items have a shared decision dependency: CS60-3''s ingest headroom number is what makes CS60-4/5/6 actionable. Splitting them into four separate `planned_` files would create the same lost-context risk in reverse — a future orchestrator picking up "Gap 2 traces" would have to manually correlate it with the cost-watch CS to know whether to implement.

If CS60-4 / CS60-5 / CS60-6 turn out to need significant implementation rather than a "decide and close" disposition, each splits off into its own dedicated CS at that point — recorded in CS60-7''s closing summary and linked from there.

## Acceptance

- All CS60 follow-up windows and observability-gap decisions are recorded or split into discoverable follow-up CS work.

## Cross-references

- [CS54 done file](../done/done_cs54_enable-app-insights-in-prod.md) — origin deferred observability analysis.
- [CS60 data appendix](cs60-data-appendix.md) — empirical measurement record.
