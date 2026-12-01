# Manufacturing Operations Analytics

**[Launch the dashboard presentation](https://greensh33-dot.github.io/manufacturing-operations-analytics/)**

As CI Manager, I owned and extended two complementary Power BI dashboards. **OEE Dashboard** provided graphical reports for Operations huddles and management meetings. **Reliability Reporting** provided numerical summaries and record-level tables for investigating the figures. The tour demonstrates both using synthetic manufacturing data.

— Sean Green

## Reliability as an Operations Management System

Follow production capture, planning, quality and workforce data through SQL processing to the operating review. The case covers my technical ownership as CI Manager and the delivery status of later extensions. [Read the OMS case study](https://greensh33-dot.github.io/manufacturing-operations-analytics/reliability-oms.html)

## Application gallery

[Browse the application gallery](https://greensh33-dot.github.io/manufacturing-operations-analytics/applications.html). Four featured applications cover the MES API, Reliability workflows and mail delivery. Browse all 74 Access application families by discipline, with technology details and documented delivery milestones where available.

## BI architecture case study

[Trace a shift record and a missing planning input](https://greensh33-dot.github.io/manufacturing-operations-analytics/schedule-trace.html). Follow the two sources into reporting, change the input condition, and check which denominator applies after recovery.

## Manufacturing software case study

[Replay the skipped item prompt](https://greensh33-dot.github.io/manufacturing-operations-analytics/workflow.html). See how I traced a missed operator step, directed an agent-assisted repair, and checked the result locally. The short interactive example uses synthetic records.

For a runnable BI example, [compare historical production rates in SQL](https://github.com/greensh33-dot/historical-rate-check).

## Choose a dashboard

| Dashboard | What to look for |
| --- | --- |
| [OEE Dashboard · graphical meeting views](https://greensh33-dot.github.io/manufacturing-operations-analytics/huddles.html) | See the rated and no-rate Daily Charts, SMED actual-split and by-area comparisons, and Employee Utilization used in Operations huddles. Management and Operations also used the right-first-time (RFT) charts. |
| [Reliability Reporting · numerical and tabular views](https://greensh33-dot.github.io/manufacturing-operations-analytics/reporting.html) | Inspect release counts, employee shift records and throughput by operation. Each table retains its own reporting population, units and dates. |

Each dashboard presentation opens with its Power BI Home screen and reporting families. The [Reliability Reporting navigation example](https://greensh33-dot.github.io/manufacturing-operations-analytics/reporting.html#home-screen) follows Employee Utilization from its Home entry to its detailed breakouts.

*OEE Dashboard, Daily Charts. The no-rate companion view supports the same meeting discussion using output, schedule adherence and uptime for a line without a speed target.*

[![Rated Daily Charts showing output, shift OEE, downtime and changeovers](images/daily-rated.jpg)](https://greensh33-dot.github.io/manufacturing-operations-analytics/huddles.html)

## Launch the tour

Open the [live presentation](https://greensh33-dot.github.io/manufacturing-operations-analytics/) in a browser and choose either dashboard. No GitHub account or Power BI installation is required. For a five-minute example, [follow a production order](https://greensh33-dot.github.io/manufacturing-operations-analytics/order.html) from schedule to release. Select **Enlarge exhibit** above a capture to read its fields and values.

## Reporting families

| Chapter | Question the exhibits answer |
| --- | --- |
| [Scheduling and plan execution](https://greensh33-dot.github.io/manufacturing-operations-analytics/planning.html) | Did the plant run what was originally scheduled? |
| [Capacity and demand](https://greensh33-dot.github.io/manufacturing-operations-analytics/capacity.html) | Which plant and dosage form have room for additional demand? |
| [Production performance and losses](https://greensh33-dot.github.io/manufacturing-operations-analytics/performance.html) | How much did the line produce, and where did it lose time? |
| [Quality and release](https://greensh33-dot.github.io/manufacturing-operations-analytics/quality.html) | Which released orders were right first time? |
| [Labor and workforce](https://greensh33-dot.github.io/manufacturing-operations-analytics/workforce.html) | How does employee utilization trace back to a shift record? |
| [Flow and work orders](https://greensh33-dot.github.io/manufacturing-operations-analytics/flow.html) | Where do orders take longer to move through the plant? |
| [Yield, rate, and standards](https://greensh33-dot.github.io/manufacturing-operations-analytics/standards.html) | Did an order meet its applicable material and speed targets? |

The [verification notes](https://greensh33-dot.github.io/manufacturing-operations-analytics/evidence.html) explain how the order was traced and which Power BI Desktop pages and bookmarks were tested.

## Present offline

1. From the repository’s **Code** menu, select **Download ZIP**.
2. Extract the entire ZIP so the HTML files, stylesheet, and images stay together.
3. Open **index.html** in a browser. Both tour routes and the full-size exhibits work from the extracted folder.
