# Performance Monitoring

This course covers how to find and fix software system problems before they disrupt users. It is built around the fictional dairy farm Legendairy, whose IT staff (Ted, Lily, Victoria and Nora) monitor, debug, optimize and analyze the farm's website and apps. The course's stated aims are to:

- explore the key metrics used in application monitoring
- identify the three core design patterns for application monitoring
- compare the efficiency of different optimization algorithms
- analyze industry trends and best practices in data collection and monitoring

The course has four lessons:

| Lesson | Focus |
|---|---|
| 1.1 System Monitoring | What monitoring is, system vs. application monitoring, choosing tools, SLAs and SLOs, summarizing metrics |
| 1.2 Application Monitoring | Maintenance models, metric categories, APM, and the health endpoint, ambassador and sidecar patterns |
| 1.3 Application Logging and Optimization | Log levels, a four-step troubleshooting process, Big O notation, other optimization factors |
| 1.4 Data Collection and Predictive Monitoring | Data types, implicit vs. explicit collection, five types of analysis, reactive vs. proactive use of data, predictive monitoring, SRE, tools |

---

## Lesson 1.1: System Monitoring

**Lesson goals:** Identify the key components of system and application monitoring. Decide which factors matter when choosing a monitoring tool. Survey the key metrics used in application monitoring.

Most of this lesson's slide text was not captured. This section rebuilds it from Quantic's course summary and the lesson's two diagrams.

### What monitoring is

Quantic's top-level definition:

- **Performance monitoring:** "The process of overseeing application and infrastructure operations with the goal of addressing problems before they become serious issues."

Quantic splits monitoring into two layers:

- **System monitoring:** "Watching for issues with low-level software and physical systems."
- **Application monitoring:** "Watching for issues with the programs that run on low-level software and physical systems."

In short, system monitoring watches the platform (hardware, operating systems, networks, low-level software). Application monitoring watches the programs running on that platform. The key idea throughout the course is to be **proactive**: catch problems *before* they become serious.

> **Beyond the course:** In practice the two layers map onto different tools and signals. System monitoring tracks CPU, memory, disk I/O, disk space, network throughput, host up/down state and process health. Brendan Gregg's **USE method** (Utilization, Saturation, Errors for every resource) is a good checklist for this layer. Application monitoring tracks request rates, latencies, error rates, business transactions and user experience. The **RED method** (Rate, Errors, Duration per service) and Google's **four golden signals** (latency, traffic, errors, saturation) are the usual checklists here. A problem often shows up at one layer and is caused at the other: slow checkouts (application) can come from a nearly full disk (system).

### Where monitoring sits in the lifecycle

The lesson shows a staircase-style software development lifecycle. Its stages run left to right along a time axis:

```text
Plan -> Define -> Design -> Build -> Test -> Deploy -> Maintain -> Full version release
```

**Maintain** is a stage in its own right, after Deploy. Monitoring and the maintenance work it drives (Lesson 1.2) belong to that operational part of a system's life. Lesson 1.3 adds that some performance work, such as evaluating an algorithm's Big O, belongs much earlier, in the *design* phase.

### Choosing a monitoring tool

- **Best-fit tool:** "The monitoring tool that's most appropriate for the task at hand."

Quantic stresses that the best-fit tool "does not have to be the best tool in the industry (called the **best-of-breed tool**). What's important is that the best-fit tool meets an organization's specific monitoring needs."

On an exam, if a question contrasts "best-fit" with "best-of-breed", the course's answer is that fit with the organization's needs wins over industry reputation.

> **Beyond the course:** Factors teams usually weigh when choosing a tool:
>
> - **Coverage:** which layers it monitors (system, application, logs, traces, real-user monitoring).
> - **Integration:** whether it works with your stack, such as Kubernetes, your cloud provider or your languages.
> - **Cost model:** per host, per GB ingested or per user. Log-volume pricing can grow fast.
> - **Data retention and query power.**
> - **Alerting and on-call integration.**
> - **Hosting:** self-hosted vs. SaaS, plus data-residency and compliance limits.
> - **Team skills.**
> - **Lock-in risk:** open standards such as OpenTelemetry reduce it.

### SLAs and SLOs

- **Service level agreement (SLA):** "A set of guarantees that a company makes to its clients and users regarding system performance, typically legal agreements with penalties for non-compliance."
- **Service level objectives (SLOs):** "the individual metrics used to verify whether a team and its output complies with the SLA."

The relationship in Quantic's terms: the SLA is the external promise, often contractual, with penalties. The SLOs are the specific measurable items the team tracks to show it is keeping that promise.

> **Beyond the course:** The industry-standard vocabulary, popularized by Google's SRE book, has three terms, not two:
>
> - **SLI (service level indicator):** the measured quantity, e.g., "proportion of HTTP requests that return non-5xx within 300 ms."
> - **SLO (service level objective):** a *target value* for an SLI over a window, e.g., "99.9% of requests meet the SLI over 30 days."
> - **SLA (service level agreement):** a contract with consequences, e.g., "if monthly availability is below 99.5%, the customer gets a 10% credit."
>
> SLOs are usually set *stricter* than the SLA so the team gets warning before it breaches the contract. The gap between 100% and the SLO is the **error budget**: the amount of unreliability allowed before reliability work takes priority over feature work.
>
> Worked example: an SLA promises 99.5% monthly availability. The team sets an internal SLO of 99.9%. A 30-day month has 43,200 minutes, so the SLO allows about 43 minutes of downtime and the SLA allows about 216. After 30 minutes of outage the team has used about 70% of its error budget but is nowhere near breaching the SLA.

### Summarizing metrics: mean, standard deviation and percentiles

Quantic notes that metrics "are often summarized with the mean, standard deviation, and percentiles." Two points are tested:

- "An increasing mean or standard deviation indicates a problem."
- "Percentiles are used to break performance metrics into groups."

The lesson illustrates this with ten requests, one of them an outlier:

| request | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|---|
| time (ms) | 100 | 100 | 100 | 100 | 100 | 100 | 1100 | 100 | 100 | 100 |

Every request takes 100 ms except request 7, which takes 1100 ms. A single slow request stands out and changes the summary statistics.

> **Beyond the course:** Worked numbers for this table:
>
> - **Mean:** (9 × 100 + 1100) / 10 = **200 ms**. That is double what 90% of users actually saw.
> - **Median (p50):** **100 ms**.
> - **Standard deviation (population):** squared deviations are 9 × (−100)² + (900)² = 90,000 + 810,000 = 900,000. Divide by 10 to get a variance of 90,000, so σ = **300 ms**. The sample standard deviation (dividing by 9) is about 316 ms.
> - **Percentiles (nearest-rank):** p90 = 100 ms; p95 and p99 = 1100 ms.
>
> The lesson: one outlier doubles the mean and inflates the standard deviation, while the median doesn't move. That is why production latency monitoring relies on **percentiles** (p50, p95, p99, p99.9) rather than averages. The "tail" percentiles show what your slowest users experience. At scale the tail matters a great deal: a page that makes 100 backend calls will hit at least one p99-slow call on most loads. Also note that you cannot average percentiles across servers. Tools such as Prometheus histograms store bucketed counts so percentiles can be computed correctly across many servers.

### Metrics in application monitoring

The lesson surveys the key metrics. Lesson 1.2 develops them fully: user satisfaction metrics, response time metrics, and availability, security, error-rate and scalability metrics.

### What the practice questions checked

No practice questions were captured for this lesson. Its learning objectives and review prompt point to these checks:

- Telling system monitoring (low-level software and physical systems) apart from application monitoring (the programs running on them).
- Choosing a tool on *fit* to the organization's needs, not best-of-breed status.
- The difference between an SLA (external guarantees, often legal, with penalties) and SLOs (the individual metrics used to verify SLA compliance). The tutor prompt asks exactly this.
- Reading summary statistics: a rising mean or standard deviation signals a problem, and percentiles group performance data. The outlier table shows how one slow request distorts the data.

---

## Lesson 1.2: Application Monitoring

**Lesson goals:** Describe different models of maintenance. Classify application monitoring metrics by type. Identify the three primary design patterns for application monitoring.

The lesson follows Ted, a summer intern at Legendairy, whose internship focuses on application monitoring.

### Application monitoring and preventive maintenance

Quantic frames application monitoring as monitoring **software** (not infrastructure). The goal is "to address problems, hopefully before they have any consequences, and to identify opportunities for improvement."

- **Preventive maintenance:** "The process of proactively identifying and fixing system problems."

Quantic's examples of preventive maintenance tasks:

- Freeing up disk space to keep enough storage available
- Resetting and flushing logs to improve site performance
- Changing passwords regularly for security
- Renewing security certificates that expire regularly

Non-examples from the practice feedback:

- Upgrading to a better-looking website template is "implementing a new feature," not maintenance.
- Coffee runs for the dev team "isn't preventive maintenance in the traditional sense."

### Two categories of preventive maintenance

- **Scheduled maintenance** "is performed at set times."
- **Usage-based maintenance** "is done when monitoring tools identify certain levels of activity."

Quantic's sorting examples:

| Scenario | Category | Why |
|---|---|---|
| High-speed train upkeep after mileage thresholds are met | Usage-based | Triggered by an activity level |
| Superhero Studio's unstable site gets maintenance twice a month | Scheduled | On a set timetable "regardless of usage data." Quantic notes biweekly windows "may have caused some unnecessary downtime, but there wasn't enough data to inform fewer maintenance windows." |
| Bunk B&B's database alerts the DBA at 95% capacity to provision more storage | Usage-based | Threshold alert |
| Penny Pinchers Bank has downtime every two months for updates | Scheduled | Common at big companies such as banks: it lets them "proactively communicate downtimes to customers and avoid causing alarm" |
| River Styx e-commerce: dev team looks for speedups when average page load exceeds 2 seconds | Usage-based | Threshold on a measured metric |

Key facts:

- Only **usage-based maintenance** relies on application monitoring to trigger maintenance tasks.
- Because work happens only when thresholds are reached, usage-based maintenance "usually leads to **less** downtime overall."
- Why scheduled maintenance can cost more downtime, in Quantic's words: "intervals that are too frequent cause more down time than is needed. Intervals that aren't frequent enough may result in unplanned downtime when things go wrong."

### Predictive maintenance

- **Predictive maintenance:** "When data from usage-based maintenance is used to forecast when maintenance will be needed."

"Both real-time data and **historical trends** are used to make projections." Quantic's example: if order volume usually rises around the holidays, prepare to meet that demand.

Common mistake: using test data for forecasts. Quantic: "Test data shouldn't be used for anything except running tests."

> **Beyond the course:** A simple worked example of predictive maintenance. A disk is at 70% and has grown about 2 percentage points per day over the last two weeks. A linear projection says it reaches 95% in (95 − 70) / 2 = 12.5 days, so the ticket to add storage goes out now, not when the 95% alert fires. Monitoring systems have this built in. Prometheus's `predict_linear()` function fits a line to recent samples and lets you alert on "disk will be full within 4 hours" instead of "disk is 95% full". Real forecasting also accounts for seasonality, such as the holiday peak Quantic mentions.

### Optimization

- **Optimization:** "The process of making changes to a system so it runs better."

Monitoring helps a team find parts of a system to optimize. Quantic names three kinds of benefit, with Ted's examples:

| Benefit | Ted's example |
|---|---|
| Improving application and system performance | Infrastructure is slow to validate identity, and code is slow to react when an order is updated at checkout. Monitoring finds components to speed up, i.e., "places where the application consistently responds slowly." |
| Improving issue resolution and turnaround times | Newsletter sign-up shows a server error even though sign-up succeeded. Monitoring catches it "before the customer even calls for support." Even small bugs annoy customers. |
| Lowering the cost of business operations | Monitoring automates time-intensive manual work and lets infrastructure scale with demand. |

### Metrics

Metrics are "key to both maintenance and optimization efforts":

- **Maintenance:** accurate metrics let the team "set thresholds that trigger alerts or events when they're exceeded."
- **Optimization:** metrics "provide insight into qualitative and quantitative measures of the app's performance and the user experience."

#### Optimization metrics

- **User satisfaction metrics:** "measure users' perceptions of an app."
- **Response time metrics:** "measure the time it takes an app to provide different info to its users."

How to collect them:

- Response time metrics are best collected **automatically**, because "users are unlikely to keep track of an app's response times."
- User satisfaction metrics can be collected **with a survey**: "One great way to find out how users perceive an app is to simply ask them!"

Classification examples:

| Example | Category |
|---|---|
| Customer engagement scores from checkout orders and site usage (frequent visitors who order score higher) | User satisfaction |
| Login timing from clicking "login" through back-end credential validation to completion, which "quantifies the efficiency of the login API" | Response time |
| Net Promoter Score (NPS): sorts customers into promoters, neutral parties and detractors, then looks at how those perceptions affect the brand | User satisfaction |
| Time to save a checkout order for later in the back-end database (if it's slow, customers may not come back to finish buying) | Response time |

Note that a user satisfaction metric can be computed from behavioral data (the engagement score). What makes it a satisfaction metric is that it measures *perception*, not speed.

> **Beyond the course:** NPS comes from one question: "How likely are you to recommend us to a friend, 0–10?" Scores of 9–10 are promoters, 7–8 passives and 0–6 detractors. NPS = % promoters − % detractors, so it ranges from −100 to +100. Example: 50% promoters, 30% passives and 20% detractors give NPS = 50 − 20 = +30. For web response time, the related user-facing standard is Google's Core Web Vitals (LCP for loading, INP for responsiveness, CLS for visual stability), measured from real users in the browser.

#### Other metric categories

Beyond optimization metrics, "most companies also measure security, scalability, availability, and error rates":

| Statement | Category | Quantic's explanation |
|---|---|---|
| "Our service only has 6 minutes of downtime per year." | Availability | "Availability is measured by the number of seconds per year a service is available." Quantic gives about 6 minutes down per year as 99.999% availability. |
| "The login form is being hit with an unusual number of requests." | Security | Could be a **dictionary attack** (trying password combinations) or a **denial of service attack** (overwhelming a server with requests). |
| "This API is throwing exceptions 10% of the time it's called." | Error rates | "Error rate metrics measure page faults, exceptions, and system errors." |
| "Our RAM usage is at 87%." | Scalability | "Exceeding certain thresholds of usage may be a sign that an app needs to be scaled up." |

> **Beyond the course:** The "nines" of availability, using a 365.25-day year (525,960 minutes):
>
> | Availability | Downtime per year | Downtime per 30-day month |
> |---|---|---|
> | 99% ("two nines") | about 3.65 days | about 7.2 hours |
> | 99.9% | about 8.77 hours | about 43 minutes |
> | 99.99% | about 52.6 minutes | about 4.3 minutes |
> | 99.999% ("five nines") | about 5.26 minutes | about 26 seconds |
>
> Strictly, 6 minutes per year is about 99.9989%, just short of five nines. Quantic's figure is a rounding. Each extra nine is roughly ten times harder and more expensive to achieve.

### Application Performance Monitoring (APM)

- **Application Performance Monitoring (APM):** "The process of correlating data across a number of tools to create better reports, simpler ways to debug applications, and more automated notifications and actions."

Common APM tools named by Quantic are **Dynatrace, Splunk and AWS CloudWatch**. APM tools provide "**custom** reports and monitoring details **all in one place**." Ted uses APM to look for *trends*, not just individual measurements.

How APM affects operations, per the practice feedback:

- **Operations jobs are streamlined.** One tool shows logs, metrics and endpoints.
- **There's less manual work.** "With traditional application monitoring, logs, endpoints, and metrics are each covered by a separate set of tools and reports. An operations member then has to correlate the information manually to make sense of it all."
- **It's easier to spot trends.** "This is the purpose of APM tools in the first place."
- Common mistake: thinking ops must know implementation details. It's the opposite: "APM tools have simplified this such that operations doesn't need to be as aware of implementation details as they had to be in the past."

> **Beyond the course:** Today APM sits under the broader idea of **observability**: being able to ask new questions about a system's internal state from its outputs. The outputs are usually three "signals": **metrics** (numeric time series), **logs** (timestamped events) and **traces** (the path of one request across services, made of timed spans). Correlating them is exactly what Quantic's APM definition describes. **OpenTelemetry** is the vendor-neutral, CNCF-backed standard for producing all three, and most APM vendors now accept its data. Instrument once and you can switch tools later.

### The three design patterns for application monitoring

#### 1. Health endpoint

- **Health endpoint:** "An API endpoint that's typically built into a system to monitor its health."

What a health endpoint provides:

- Whether a service is **responsive** (availability should be checked regularly)
- Whether a service is **functioning properly**. "If a service returns an unexpected result, the health endpoint will flag it."

What it doesn't provide:

- Detailed error messages from a failed function are "too granular." However, if a function's error takes down a service, the endpoint will detect the outage.
- Metrics about individual users. "A health endpoint is concerned with the health of the overall system."

Health endpoints are "written into the code," and they commonly show red, yellow and green status to give an intuitive picture of an app's health.

#### 2. Ambassador

- **Ambassador:** "A service that sits in front of a service or services to proxy requests and responses." To proxy means to act as an intermediary.

An ambassador monitors "where requests are coming from, what they contain, and the responses to them. Each transaction is logged, including error messages."

Quantic calls this **basic** monitoring: "An ambassador takes no action—it performs no logic and makes no modifications to the requests. Instead, it logs data so devs can take the appropriate actions manually." By contrast, *advanced* monitoring "acts in response to triggers."

#### 3. Sidecar

- **Sidecar:** "An agent that's attached to a service from within its environment, at the OS or container level."

"Because it has access to system-level data, it can monitor individual transaction times." The lesson's diagram shows a sidecar agent and the service code side by side inside the same container.

**Sidecar vs. ambassador:** "A sidecar is inside the environment and an ambassador is outside."

Common mistake: saying a sidecar monitors transactions and an ambassador monitors system-level health. Quantic's correction: "You're thinking of a health endpoint, which monitors system-level responsiveness. An ambassador logs data about requests and responses."

#### Telling them apart: Ted's investigation

| Finding | Pattern | Why |
|---|---|---|
| Ted is alerted that the app is intermittently crashing | Health endpoint | Built into the code. Reports overall health and responsiveness. |
| Message details captured by proxy show failures in the checkout service | Ambassador | "Sits in front of a service and logs requests and errors." |
| Transactions time out when customers have sold-out items in their carts | Sidecar | "Has access to transaction-level data, including transaction times, because it's inside the environment." |

The three patterns work at increasing levels of detail: the health endpoint says *whether* something is wrong, the ambassador says *which requests* fail, and the sidecar says *which transactions* fail and how long they take.

> **Beyond the course:** A minimal health endpoint in Python (Flask) that checks its dependencies and reports a red/yellow/green style status:
>
> ```python
> import shutil
> from flask import Flask, jsonify
>
> app = Flask(__name__)
>
> def database_ok() -> bool:
>     try:
>         run_query("SELECT 1")  # replace with your DB client call
>         return True
>     except Exception:
>         return False
>
> @app.get("/health")
> def health():
>     disk = shutil.disk_usage("/")
>     disk_pct = disk.used / disk.total * 100
>     checks = {"database": database_ok(), "disk_below_90pct": disk_pct < 90}
>     if not checks["database"]:
>         status, code = "red", 503
>     elif not checks["disk_below_90pct"]:
>         status, code = "yellow", 200
>     else:
>         status, code = "green", 200
>     return jsonify(status=status, checks=checks), code
> ```
>
> Kubernetes formalizes this with **liveness probes** (restart the container if it's dead), **readiness probes** (stop sending traffic until it's ready) and **startup probes**. A common best practice is to keep liveness checks cheap and shallow, so a slow database doesn't cause a restart loop, and to put dependency checks in readiness. Secure or rate-limit detailed health endpoints, because they reveal internal information.
>
> In Kubernetes, both sidecars and ambassadors are usually *extra containers in the same pod* as the application. Service meshes such as Istio and Linkerd run an Envoy proxy as a sidecar next to every service to capture per-request metrics and traces without code changes. Microsoft's ambassador pattern describes an out-of-process helper that sends network requests *on behalf of* a client, adding retries, circuit breaking, monitoring and TLS. See the "Where Quantic differs" section.

### What the practice questions checked

- Application monitoring is about *software*, and the goal is fixing problems before they have consequences.
- Which tasks count as preventive maintenance: disk space, log flushing, password rotation and certificate renewal do; new features don't.
- Sorting scenarios into scheduled (set times) vs. usage-based (activity thresholds) maintenance.
- Usage-based maintenance relies on monitoring and usually means *less* downtime. Predictive maintenance uses real-time data plus *historical trends*, never test data.
- Matching optimization examples to performance, issue resolution or cost reduction.
- Response time metrics are collected automatically and satisfaction metrics through surveys. Engagement scores and NPS are satisfaction metrics; login timing and save-for-later timing are response time metrics.
- Matching statements to availability, security, error-rate and scalability metrics.
- APM gives custom reports in one place, streamlines ops, reduces manual correlation, makes trends easier to spot, and does *not* require ops to know implementation details.
- What a health endpoint reports (responsiveness and correct functioning, not detailed errors or per-user metrics).
- The ambassador is *basic* monitoring (it logs, takes no action). The sidecar is inside the environment and the ambassador is outside.
- Matching investigation findings to the health endpoint, ambassador or sidecar.

---

## Lesson 1.3: Application Logging and Optimization

**Lesson goals:** Tell apart the levels of application logging. Identify a process for debugging and troubleshooting. Contrast the efficiencies of different optimization algorithms.

Lily built a Class Visit feature for schools to schedule farm visits online. Victoria, the "algorithm master," helps her optimize its Search utility.

### Application logging

- **Application logging:** "A technique for producing a searchable register of actions and any problems within a feature or set of features."

Writing every possible log message to storage takes significant resources, so "log files are typically created **only when necessary**," not after every user interaction.

### Log levels

- **Log levels:** "Different tiers of log messages."

Logging uses levels so messages aren't written to storage all the time. "During run time, specific log levels can be turned on or off so that only necessary messages are displayed."

Common log levels, from most to least serious: **fatal, error, warn, info, debug, trace**. Of fatal, error, warn and info, **info** is the least serious.

| Level | Quantic's description | Legendairy example |
|---|---|---|
| **fatal** | Logs any application crashes | The mobile app stops working completely. Logging captures critical issues "that require a reboot to resolve." |
| **error** | Logs an action's failure | Double-booking a class with overlapping visits makes the app trip over the requests. |
| **warn** | Logs a potential problem | Search works but shows performance degradation. No failure, just "a heads up." |
| **info** | Informational, no issues | "search parameters entered for available visits" |
| **debug** | Low-level information about code logic or data structures | Breaking down processes and data flows while debugging |
| **trace** | Logs detailed code paths | Every function and method behind the login process. Provides code details "even when there are no code issues." |

Common mistake: calling the degraded-but-working search an *error*. "There's no failure here."

#### Using debug messages wisely

Debug messages "provide low-level information about what's happening in code's logic or data structure," but they generate *a lot* of messages. Quantic's recommended practice is to **enable debug messages only for the parts of the code where they're needed**, restricting debug logging to the code you're currently debugging. Wrong alternatives:

- Avoiding debug logging altogether. It is helpful, so use it wisely.
- Setting debug messages to log only errors. "This would make them error messages, not debug messages."

#### Filtering by level

If Lily turns on logging for *fatal* and *error* only, these messages are written:

```text
2030-06-21 12:43:21
TypeError: unsupported operand type(s)

2030-06-21 12:43:23
search failed; reset required
```

The first is an error message that names the specific type of error. The second is a fatal message. These are **not** written:

```text
2030-06-21 11:52:11
search succeeded with slow response time

2030-06-21 11:50:53
search parameters entered for available visits
```

The first is a warning and the second is informational.

> **Beyond the course:** Most logging libraries implement Quantic's "turn levels on or off" as a **threshold**: setting the level to ERROR emits ERROR and everything more severe. Python's standard `logging` module uses `CRITICAL` (alias `FATAL`), `ERROR`, `WARNING`, `INFO` and `DEBUG`, with no built-in TRACE. Per-module loggers give you Quantic's "debug only where needed":
>
> ```python
> import logging
>
> logging.basicConfig(
>     level=logging.WARNING,
>     format="%(asctime)s %(levelname)s %(name)s %(message)s",
> )
>
> log = logging.getLogger("classvisit.search")
> log.setLevel(logging.DEBUG)  # verbose only for the module under investigation
>
> log.debug("filters=%s", {"day": "Wed", "guide": "any"})
> log.info("search parameters entered for available visits")
> log.warning("search succeeded with slow response time: %d ms", 2300)
> log.error("TypeError: unsupported operand type(s)")
> log.critical("search failed; reset required")
> ```
>
> Production practices worth adopting:
>
> - **Structured logging:** JSON lines with consistent fields such as timestamp, level, service, request/trace ID and user-safe context, so logs are truly searchable.
> - **Correlation IDs** to tie logs to traces.
> - **Never log secrets or personal data.**
> - **Log rotation and retention policies.** This is the "reset and flush logs" maintenance task from Lesson 1.2.
> - **Changing levels at run time** without redeploying, through config reloads or feature flags.

### A troubleshooting process

Quantic's four ordered steps:

1. **Use application monitoring and metrics to identify issues.** You need these first to know *which* areas are in trouble.
2. **Look at specific areas to see what's wrong and why.** Here "enabling debug messages along with other types of messages comes in handy!"
3. **Determine how to correct the issue and confirm it works.** "There are often many ways to fix issues in code, but not all fixes are equal!"
4. **Correct the issue and put it into production.** Keep watching for the issue, and if something similar comes back, restart the whole process.

Common mistake: putting step 4 before step 3. You must "test and validate [the] solution before [putting] it into production."

### Big O notation

Quantic's summary definition:

- **Big O notation:** "A mathematical way of expressing algorithmic complexity, specifically how rapidly code's run time increases as input size increases."

The lesson's fuller wording describes Big O as showing "how quickly runtime *or memory requirements* grow as the input size increases." So Big O covers both **time** and **space** complexity.

Key claims:

- "The more complex an algorithm is, the **more** time and/or space it takes to run and, thus, the **less** scalable it is."
- The name: Big O is shorthand for "on the order of," as in "the time complexity of this algorithm is on the order of the square of its input size."
- Big O "represents the upper limit or worst-case scenario of an algorithm's complexity."
- Notation: written O(f(n)), "where f(n) describes how the time or space required grows relative to the input size n."

#### Common complexities, ranked from least to most for large inputs

| Rank | Complexity | Name | Quantic's example and notes |
|---|---|---|---|
| 1 | O(1) | Constant | Time or space stays the same regardless of input size, e.g., getting an element from a Python list by index |
| 2 | O(log n) | Logarithmic | "Favorable because the time or space requirements increase much more slowly than the input size," e.g., searching a sorted list for a value |
| 3 | O(n) | Linear | Grows in proportion to input size, e.g., searching an unsorted list for a value. "Algorithms with O(n) complexity present challenges when it comes to scalability." |
| 4 | O(n log n) | Linearithmic | "Complexity grows faster than input size." "The most efficient sorting algorithms are linearithmic." |
| 5 | O(n²) | Quadratic | "Even worse than linearithmic complexity with respect to scalability" |

The course chart plots run time against data size (n). O(1) is a flat line and O(log n) flattens out. O(n) is a straight diagonal, O(n log n) curves upward, and O(n²) rises steeply. The caption: "As the data size increases, more complex algorithms generally take longer to run."

Ranking traps from the feedback:

- O(n²) "starts off looking good, but look what happens as input size increases."
- Rankings are about performance **when inputs are largest**.

> **Beyond the course:** Why the ranking matters, in numbers. For n = 1,000,000:
>
> | Complexity | Approximate operations |
> |---|---|
> | O(1) | 1 |
> | O(log n) | about 20 |
> | O(n) | 1,000,000 |
> | O(n log n) | about 20,000,000 |
> | O(n²) | 1,000,000,000,000 |
>
> At a billion simple operations per second, O(n²) takes about 17 minutes where O(n log n) takes 0.02 seconds.
>
> Formally, f(n) = O(g(n)) means there are constants c and n₀ such that f(n) ≤ c·g(n) for all n ≥ n₀. In other words, g bounds f's growth from above, ignoring constant factors and lower-order terms. So 3n² + 50n + 7 is O(n²). Big O is an *upper bound on growth*. Best, average and worst case are separate questions, and each can be given its own bound.
>
> The O(log n) example in code (binary search on a sorted list):
>
> ```python
> def binary_search(items: list[int], target: int) -> int:
>     lo, hi = 0, len(items) - 1
>     while lo <= hi:
>         mid = (lo + hi) // 2
>         if items[mid] == target:
>             return mid
>         if items[mid] < target:
>             lo = mid + 1
>         else:
>             hi = mid - 1
>     return -1  # each loop halves the search range, so about log2(n) iterations
> ```

#### Time vs. space trade-offs: sorting algorithms

"Big O notation can give insights into the tradeoffs between an algorithm's time and space requirements." Using the Big O cheat sheet's array sorting table, Quantic asks which algorithms accept worse time complexity in exchange for better space complexity:

| Algorithm | Time (worst) | Space (worst) | Quantic's note |
|---|---|---|---|
| Bubble sort | O(n²) | O(1) | "Among the least time-efficient array sorting algorithms," used mainly to teach beginners because it's easy to implement |
| Insertion sort | O(n²) | O(1) | Poor worst-case time, but "does well on datasets that are already substantially sorted" |
| Selection sort | O(n²) | O(1) | Poor worst-case *and* poor best-case time |
| Mergesort | O(n log n) | O(n) | *Not* in the answer: better time, worse space. It trades the other way. |

Bubble, insertion and selection sort trade time for space. Mergesort trades space for time.

#### When to evaluate Big O

"The time and space complexity of an algorithm is a function of its design. Therefore, evaluating the Big O of any algorithm used in your code should happen during **the design phase**," not in final testing. "Having this information up front means you can avoid surprises down the line."

### Other optimization factors

Victoria considers other factors alongside Big O, "since they can impact site performance and lead to inconsistent results":

| Factor | Example from the Search utility |
|---|---|
| **Workload** | Traffic slows search at peak hours, so understand typical server loads and optimize for them |
| **Data structure size** | Too many filter options (down to choosing farmhand tour guides). "Reducing data size can improve search speed." |
| **Updating code** | Some search parameters are almost never used. Remove them from the code for faster searches. |
| **Caching** | Locals often search for Wednesday cow-barn visits, so keep those results queued for faster delivery |

#### Big O improvement or some other factor?

| Change | Classification | Note |
|---|---|---|
| Replace a subfunction's selection sort with one that slows down less as data grows | Big O | "Perhaps moving from O(n²) to O(n log n)" |
| Add hash-table indexes on commonly searched farmhands, cows and days | Other | |
| Use cached information wherever possible | Other | |
| An algorithm update gives constant response times for common searches | Big O | "This might be a query against a primary key in a SQL database. A nice O(1)!" |
| Add memory for caching, indexing and unexpected strain | Other | |

The rule of thumb in Quantic's framing: changing the *algorithm's growth rate* counts as Big O. Adding resources, caches and indexes counts as "other".

> **Beyond the course:** Caching is powerful but brings its own problems: staleness and invalidation ("there are only two hard things in computer science: cache invalidation and naming things"), memory limits and eviction policy (LRU, TTL), and cold-start behavior. Measure the **hit rate**. A cache that's rarely hit adds cost and complexity for nothing. Note too that a hash index technically *does* change lookup complexity, from O(n) or O(log n) to O(1) on average. Quantic files it under "other" because it's added infrastructure rather than a rewrite of the search algorithm.

### Other kinds of algorithms

Search is only one need. Algorithms also handle:

- Adding data by **inserting**
- Removing data by **deleting**
- Arranging data by **sorting**
- Bookmarking data by **indexing**

"Each of these types of algorithms can be optimized using the same techniques we applied to search."

### Lesson recap: terms matched to what was done

| Term | What was done at Legendairy |
|---|---|
| Application logging | Detailed messages were made easily searchable |
| Log levels | Messages were stored according to their importance |
| Big O notation | A different, more scalable algorithm was put in place |
| Troubleshooting | Issues were identified and traced to specific areas |
| Caching | Common searches were stored so they'd be returned faster |

### What the practice questions checked

- Log files are created only when necessary, not after every interaction.
- Info is the least serious of fatal, error, warn and info. Matching scenarios to trace, warn, error and fatal, including that degraded performance is warn, not error.
- Debug logging should be limited to the code under investigation, neither avoided nor turned into error logging.
- The four troubleshooting steps in order: identify with monitoring, then investigate specific areas, then determine and confirm a fix, then deploy.
- Which messages get written when only fatal and error are enabled.
- More complex algorithms take more time or space and are less scalable.
- Ranking O(1) < O(log n) < O(n) < O(n log n) < O(n²) for large inputs.
- Bubble, insertion and selection sort trade time for space. Mergesort doesn't.
- Big O should be evaluated in the design phase.
- Matching examples to workload, data structure size, updating code and caching, and telling Big O improvements apart from "other" improvements.
- Inserting, deleting, sorting and indexing as algorithm types.

---

## Lesson 1.4: Data Collection and Predictive Monitoring

**Lesson goals:** Identify data collection methods and tools. Describe the different types of data analysis. Examine industry trends and best practices for data collection and monitoring.

Nora collects and analyzes site data so that Dairy Days registration goes smoothly. Legendairy "takes a data-driven approach to website maintenance."

### Two types of data

- **Quantitative data:** "Numerical and can be used for calculations."
- **Qualitative data:** "Categorical, typically non-numerical." The lesson's slide says simply "non-numerical."

Quantic's illustration uses ice cream. Flavors (vanilla, chocolate) are qualitative. "Cones sold in July: 457" is quantitative.

To make summary graphs, collect **quantitative** data. It helps "spot trends and graph performance." But "qualitative data like statements in customer support tickets are still vital to Legendairy's success."

| Scenario | Type |
|---|---|
| Survey responses with long-form commentary that explain the "why" behind behavior | Qualitative |
| Average of 16 minutes on the Dairy Days activities page | Quantitative: "easy to measure and calculate" |
| Over 50% of unique visitors arrived from a Riverton Herald ad | Quantitative |
| Customer reviews and comments about products and services | Qualitative |

### Implicit vs. explicit data collection

- **Implicit data collection:** "The process of collecting data by simply tracking stats like user counts and page visits. This is implicit, even if users have to give their consent."
- **Explicit data collection:** "The process of collecting data by directly asking users for feedback."

How aware users are:

- **Implicit:** users **sometimes** know. Quantic's example is the "This site uses cookies" notice: savvy users know it means tracking, but "some websites do collect data without informing visitors."
- **Explicit:** users **always** know. "It's safe to assume that people know when they're answering questions!"

Explicit examples: online surveys and interviews with people who registered online. Implicit examples: recording how many pages each user visits and counting clicks per visit.

#### Implicit methods and their limitations

| Method | What it is | Limitation (Quantic's answer) | Wrong answer and correction |
|---|---|---|---|
| **Usage tracking** | Collecting data on how users enter and navigate an app | "You can see what users are doing, but not why." For example, users averaging over half an hour on the cart page is unusual, but the cause remains unknown. | "Can't be used to spot trends" is wrong: it yields quantitative data that is easy to graph. |
| **Acquisition** | Recording where visitors come from | "Doesn't tell you anything about the experience of using the app itself." It answers one narrow question: direct URL, search engine, social media or another site. | "Impossible to track all traffic sources" is wrong: sophisticated tools give granular insight. |
| **Observation** | Capturing a user's reaction to an app in a controlled space | People perform better when they know they're watched (the **Hawthorne Effect**), which can bias results | "Only yields quantitative data" is wrong: the opposite is true, and observers see the emotional impact. |
| **Ethnography** | Watching users use the app in a real-world environment | "Difficult and time consuming to collect," but it can yield insights observation can't. Example: users outdoors wearing gloves, which has design implications. | Treating distractions like noise as a flaw is wrong: "This is a feature of ethnography, not a bug!" A noisy environment might mean not relying only on audio cues. |

### Legal and ethical obligations

With any collection method, Nora abides by **government regulations** (the course links a US Congressional Research Service overview of US data privacy law). "Beyond her duty to minimum legal requirements, she also has an **ethical obligation** to keep her customers' data secure."

Data-breach threats, with figures cited from IBM's *Cost of a Data Breach 2022* report on initial attack vectors:

| Threat | Figure cited |
|---|---|
| Stolen credentials | "The most common type of data breach!" |
| Poorly configured cloud infrastructure | 15% |
| Unsecure third-party software | 13% |
| Intentional insider breach | 8% |
| Lost portable devices | 5% |

This was a poll with no right answer.

> **Beyond the course:** The key regulations to know are the EU's **GDPR** (lawful basis for processing, data minimization, right of access and erasure, breach notification), California's **CCPA/CPRA**, and sector laws such as HIPAA. The US has no single comprehensive federal privacy law. Practical habits for monitoring data:
>
> - Collect only what you need.
> - Pseudonymize user IDs in analytics.
> - Keep personal data out of logs.
> - Set retention limits.
> - Lock down access to observability tools, which often hold very sensitive data.

### Matching the method to the question

"Legendairy should tailor their data collection efforts to the specific questions they're trying to answer."

| Goal | Method | Why |
|---|---|---|
| Understand broad customer sentiment | **Open-ended survey** | Allows responses about issues Nora "may not have considered" |
| Make sure a feature is intuitive *before* release | **Focus group** | A feedback form would be more useful *after* release |
| Learn how a customer complaint was resolved | **Feedback form** | Sent after a purchase or support chat. Unlike a broader survey, it asks about the specific service the user just experienced. |

### The five types of data analysis

"It's not enough to simply collect data; Legendairy also needs to analyze it."

- **Descriptive analysis:** "describing what users are doing"
- **Diagnostic analysis:** "assessing why users are doing something"
- **Predictive analysis:** "forecasting what's likely to happen"
- **Prescriptive analysis:** "figuring out the best way to prevent an issue"
- **Cognitive analysis:** "selecting the correct course of action based on automated decision-making." It "may rely on machine learning and artificial intelligence to make decisions without human intervention."

| Example | Type |
|---|---|
| Survey results reveal *why* customers are shifting to online buying | Diagnostic |
| Most landing-page visitors click the schedule first | Descriptive |
| AI detects which users like calendar reminders and decides automatically whether to send them | Cognitive |
| Data shows where to focus to fix frustrating account setup | Prescriptive |
| Out-of-state visitors are rising, Nora expects more growth, and she tells marketing | Predictive |

#### Putting it together: Nora's review scenario

> "Dairy Days registrations are lower than they were last year" → **quantitative data**. People "spending less time on the activities page" → **usage tracking**. A survey sent to a random set of customers → **explicit collection**. Realizing users struggle with the activity dropdowns → **diagnostic analysis**. Recommending the dropdowns be expanded by default → **prescriptive analysis**.

> **Beyond the course:** These types are often drawn as an "analytics maturity" ladder, each step adding value and difficulty. Descriptive asks "what happened?", diagnostic "why?", predictive "what will happen?", prescriptive "what should we do?", and cognitive (Quantic's fifth step, sometimes called autonomous analytics) lets the system decide and act. In monitoring terms: a dashboard is descriptive, root-cause analysis diagnostic, capacity forecasting predictive, a runbook recommendation prescriptive, and auto-remediation or auto-scaling cognitive.

### Reactive vs. proactive use of data

Data collection and analysis address two kinds of situation:

- **Reactive:** "when things go wrong and the system generates errors or users encounter a problem."
- **Proactive:** using data "to improve the system and the user experience."

The server example: restarting a server that's down is **reactive**. Tracking long-term server usage and adding capacity is **proactive**. An incident like a crash may *prompt* the team to look more closely, but "any long-term improvements they made to the system would be proactive."

| Example | Type | Note |
|---|---|---|
| Two page versions (educational vs. hands-on activities), tracking engagement with each | Proactive | This is **A/B testing** |
| Sessions watching users navigate. 35% add highlighted activities to carts, but slow account setup makes some give up. | Proactive | "There isn't really an error to fix" |
| Users are sent back to the home page whenever they try to sign up for the Cheese Wheel Race | Reactive | An error that needs fixing |
| Collecting support tickets and routing them to team members | Reactive | Responding to issues customers raised |

> **Beyond the course:** A sound A/B test randomizes users into variants and fixes the primary metric and sample size *before* starting. It runs long enough to cover weekly cycles and is judged on statistical significance, not on peeking at early results. Run many tests or slice results many ways and some "wins" will be noise.

### Big O revisited: the username check

Nora decides slow account setup is the most pressing issue. The app checks a new username against a database of existing usernames, a process described as **O(n log n)**. An improvement in efficiency would be **O(n)**. O(n²) would be worse, as the complexity graph shows.

> **Beyond the course:** You can do much better than O(n). Keep usernames in a hash set (O(1) on average per lookup), or put a unique index on the username column in the database. A B-tree index gives O(log n) lookups and enforces uniqueness for you, which also prevents the race where two users claim the same name at once. An O(n log n) check usually means the code sorts the whole list on every request, a classic accidental inefficiency.

### Predictive monitoring

Ideally, developers spend more time on proactive improvements than on reacting to issues. One way to make that happen is predictive monitoring.

- **Predictive monitoring:** "Working to detect potential problems before they occur and initiating fixes."

Predictive monitoring systems detect problems **before** they occur. Detecting them *as* they happen would just be observation, and *after* "doesn't really count as a prediction." Because the system "automatically takes action without the need for human interpretation, it would be considered a **cognitive** analysis."

Predictive monitoring systems "are usually machine learning algorithms that learn which thresholds are most important in certain situations. By tracking which alerts the team responds to, the system actually learns which alerts can be ignored!" The benefit: the team is **alerted only when necessary**, which reduces **noise** ("meaningless alerts that don't actually signal a problem"). Wrong ideas:

- Alerting on every single issue means the system isn't learning.
- Alerting only when asked is wrong too: it learns from alerts that were *responded to*, not alerts that were requested.

> **Beyond the course:** "Noise" leads to **alert fatigue**: on-call engineers start ignoring pages, and a real incident gets missed. Beyond ML-based tuning, standard SRE practice is to page only on *symptoms that hurt users*, ideally on **SLO burn-rate alerts** (how fast the error budget is being used). Lower-urgency signals go to tickets or dashboards. Common ML techniques in monitoring tools include seasonal baselining, anomaly detection on time series, and forecasting resource exhaustion. These come under the heading **AIOps**.

### Industry trends: automation, CI/CD and SRE

Industry trends are moving toward solutions like predictive monitoring and **CI/CD**, where **deployment tasks** are often automated. Writing source code is not.

- **Site reliability engineering (SRE):** "Using automation to improve the availability of applications."

"SRE teams analyze processes to find redundancies and manual tasks that can be replaced by code."

> **Beyond the course:** SRE began at Google, where Ben Treynor Sloss described it as "what happens when you ask a software engineer to design an operations function." Its core practices tie the whole course together:
>
> - **SLOs and error budgets** (Lesson 1.1)
> - **Monitoring and alerting on symptoms**
> - **Eliminating toil:** manual, repetitive, automatable operational work, Quantic's "manual tasks that can be replaced by code"
> - **Blameless postmortems**
> - **Capacity planning:** predictive maintenance at scale
>
> Google's guidance caps toil at about 50% of an SRE's time, so engineering work keeps reducing future toil.

### Tools

| Purpose | Tools named | Collection type |
|---|---|---|
| Directly asking customers for feedback | SurveyMonkey, HubSpot, Qualtrics, Medallia | **Explicit** |
| Usage tracking, performance tracking and logging | Splunk, DataDog, LogStash, Solarwinds, ManageEngine, SemaText | **Implicit** |
| Advanced analysis and data manipulation beyond typical reporting and graphing | Qlik, Power BI, Tableau, Microstrategy | Depends on purpose |

When Nora uses an analysis tool like Qlik to find potential problems that need fixing, the data collection is **reactive**, because "it reveals that a fix needs to be made." Proactive would mean data "collected to make improvements, not fix problems."

### What the practice questions checked

- Quantitative data is used for summary graphs. Classifying survey commentary and reviews as qualitative, and time-on-page and traffic share as quantitative.
- With implicit collection users *sometimes* know. With explicit collection they *always* know.
- Surveys and interviews are explicit. Page and click tracking are implicit.
- The limitations of usage tracking (no "why"), acquisition (says nothing about the experience), observation (Hawthorne Effect) and ethnography (hard and slow to collect).
- Matching goals to an open-ended survey, a focus group or a feedback form.
- Classifying examples as descriptive, diagnostic, predictive, prescriptive or cognitive. The tutor prompt asks for the difference between predictive analysis (forecasting) and prescriptive analysis (finding the best way to prevent an issue).
- Annotating a combined scenario with data type, collection method and analysis type.
- Reactive (fixing errors, handling tickets) vs. proactive (A/B tests, improvement studies, capacity planning).
- O(n) is an improvement over O(n log n). O(n²) isn't.
- Predictive monitoring acts *before* problems occur and counts as *cognitive* analysis. ML learns which alerts matter, which reduces noise.
- CI/CD automates deployment tasks, not writing code.
- Survey tools are explicit, usage-tracking tools are implicit, and analysis aimed at finding fixes is reactive.

---

## Glossary

- **Ambassador:** A service that sits in front of a service or services to proxy requests and responses. It logs where requests come from, what they contain and the responses, but takes no action itself (basic monitoring). It sits outside the service's environment.
- **Application logging:** A technique for producing a searchable register of actions and any problems within a feature or set of features.
- **Application monitoring:** Watching for issues with the programs that run on low-level software and physical systems.
- **Application Performance Monitoring (APM):** The process of correlating data across a number of tools to create better reports, simpler ways to debug applications, and more automated notifications and actions. Examples: Dynatrace, Splunk, AWS CloudWatch.
- **Best-fit tool:** The monitoring tool that's most appropriate for the task at hand. It need not be the best-of-breed tool.
- **Best-of-breed tool:** The best tool in the industry for a category, which is not necessarily the best fit for a given organization.
- **Big O notation:** A mathematical way of expressing algorithmic complexity, specifically how rapidly code's run time (or memory requirement) increases as input size increases. Written O(f(n)). Quantic treats it as the upper limit or worst-case scenario.
- **Cognitive analysis:** Selecting the correct course of action based on automated decision-making, possibly using ML and AI without human intervention.
- **Descriptive analysis:** Describing what users are doing.
- **Diagnostic analysis:** Assessing why users are doing something.
- **Explicit data collection:** The process of collecting data by directly asking users for feedback. Users always know.
- **Health endpoint:** An API endpoint that's typically built into a system to monitor its health, reporting whether a service is responsive and functioning properly.
- **Implicit data collection:** The process of collecting data by simply tracking stats like user counts and page visits. It is implicit even if users have to give consent, and users only sometimes know about it.
- **Log levels:** Different tiers of log messages (commonly fatal, error, warn, info, debug, trace) that can be turned on or off at run time.
- **Noise:** Meaningless alerts that don't actually signal a problem.
- **Optimization:** The process of making changes to a system so it runs better.
- **Performance monitoring (monitoring):** The process of overseeing application and infrastructure operations with the goal of addressing problems before they become serious issues.
- **Predictive analysis:** Forecasting what's likely to happen.
- **Predictive maintenance:** When data from usage-based maintenance is used to forecast when maintenance will be needed, using real-time data and historical trends.
- **Predictive monitoring:** Working to detect potential problems before they occur and initiating fixes. Quantic classes it as cognitive analysis.
- **Prescriptive analysis:** Figuring out the best way to prevent an issue.
- **Preventive maintenance:** The process of proactively identifying and fixing system problems.
- **Proactive (data use):** Using data to improve the system and the user experience.
- **Qualitative data:** Categorical, typically non-numerical data.
- **Quantitative data:** Numerical data that can be used for calculations.
- **Reactive (data use):** Using data when things go wrong, when the system generates errors or users hit a problem.
- **Response time metrics:** Measurements of the time it takes an app to provide different information to its users. Best collected automatically.
- **Scheduled maintenance:** Preventive maintenance performed at set times.
- **Service level agreement (SLA):** A set of guarantees that a company makes to its clients and users regarding system performance, typically legal agreements with penalties for non-compliance.
- **Service level objectives (SLOs):** The individual metrics used to verify whether a team and its output comply with the SLA.
- **Sidecar:** An agent that's attached to a service from within its environment, at the OS or container level. It has access to system-level data, so it can monitor individual transaction times.
- **Site reliability engineering (SRE):** Using automation to improve the availability of applications. SRE teams replace redundancies and manual tasks with code.
- **System monitoring:** Watching for issues with low-level software and physical systems.
- **Usage-based maintenance:** Preventive maintenance done when monitoring tools identify certain levels of activity. It usually leads to less downtime than scheduled maintenance.
- **User satisfaction metrics:** Measurements of users' perceptions of an app, e.g., engagement scores and NPS. Can be collected with surveys.

---

## Where Quantic differs from other sources

- **SLOs are "metrics" in Quantic, targets elsewhere.** Quantic defines SLOs as "the individual metrics used to verify" SLA compliance. In Google's SRE vocabulary, the metric is a **service level indicator (SLI)** and the SLO is the *target value* for that SLI. For the exam, use Quantic's definition. In industry conversations, keep SLI, SLO and SLA separate.
- **Big O as "worst case."** Quantic says Big O "represents the upper limit or worst-case scenario." Formally, Big O is an asymptotic *upper bound on growth* and can be applied to best, average or worst case. Big Ω (lower bound) and Big Θ (tight bound) complete the picture. Saying "worst case" is a common teaching simplification.
- **Where the ambassador sits.** Quantic describes the ambassador as a proxy sitting *in front of* a service, outside its environment, that only logs. That is close to a reverse proxy or API gateway. Microsoft's Azure Architecture Center, which Quantic links, describes the ambassador as a helper that sends network requests *on behalf of a client* service. It is often deployed alongside the client (even as a sidecar container) and can add retries, circuit breaking, routing and security as well as monitoring. Quantic's "inside vs. outside the environment" distinction is the exam answer.
- **Hash indexes classified as "not Big O."** Quantic files adding hash-table indexes under "other" optimization factors. Strictly, an index changes lookup complexity (to O(1) average for hash indexes or O(log n) for B-trees). Quantic's line is between rewriting the algorithm and adding supporting infrastructure.
- **Observation and ethnography as implicit collection.** Quantic lists observation and ethnography among implicit data collection methods. In UX research these are usually treated as direct, behavioral or attitudinal research methods in which participants often know they're being studied. Indeed, the Hawthorne Effect Quantic cites depends on that knowledge.
- **Predictive monitoring counts as cognitive analysis.** Because predictive monitoring acts automatically, Quantic classes it as *cognitive*, not *predictive*, analysis. Watch for this on questions that look like they should be answered "predictive."
- **Averages as a warning sign.** Quantic says a rising mean or standard deviation signals a problem. That's true, but modern practice prefers percentiles (p95, p99) for latency, because means hide tail behavior. The course's own outlier table shows this.
- **Availability figure.** Quantic gives about 6 minutes of downtime per year as 99.999%. Five nines actually allows about 5.26 minutes per year, so 6 minutes is about 99.9989%.
- **Log level names.** Quantic's six levels (fatal, error, warn, info, debug, trace) follow the Log4j/SLF4J family. Python uses CRITICAL (alias FATAL) and WARNING and has no TRACE. Syslog defines eight severities (emergency through debug). Quantic describes turning specific levels on or off, while most libraries use a minimum-severity threshold.

---

## Further reading

### Site reliability engineering, SLOs and alerting

- [Google SRE Book: Service Level Objectives](https://landing.google.com/sre/book/chapters/service-level-objectives.html): The standard explanation of SLIs, SLOs and SLAs, with how to choose and set targets.
- [Google SRE: Monitoring Distributed Systems](https://sre.google/resources/book-update/monitoring-distributed-systems/): Source of the four golden signals and of the philosophy of paging on symptoms, not causes.
- [Google SRE: Implementing Service Level Objectives](https://sre.google/resources/book-update/slos/): A practical, book-length guide to rolling out SLOs and error budgets.
- [Google SRE Workbook: Eliminating Toil](https://sre.google/workbook/eliminating-toil/): How SRE teams find manual work and replace it with code, as Quantic's SRE definition describes.
- [Google SRE Workbook: Table of Contents](https://sre.google/workbook/table-of-contents/): Entry point to the free workbook, including chapters on alerting on SLOs and monitoring.
- [Practical Alerting from Time-Series Data (Google)](https://research.google/pubs/practical-alerting-from-time-series-data/): How threshold- and rule-based alerting on metrics works at scale.

### Monitoring methods and metrics

- [Brendan Gregg: Performance Analysis Methodology](https://www.brendangregg.com/methodology.html): A catalog of performance-analysis methods, including the USE method for system monitoring.
- [Brendan Gregg: The USE Method (talk)](https://www.brendangregg.com/blog/2012-09-21/fisl13-the-use-method.html): A short introduction to checking utilization, saturation and errors for every resource.
- [Prometheus: Histograms and Summaries](https://prometheus.io/docs/practices/histograms/): How to measure latency percentiles correctly and why you can't average percentiles.
- [Prometheus: Metric Types](https://prometheus.io/docs/concepts/metric_types/): Counters, gauges, histograms and summaries, the building blocks of most metrics systems.
- [Azure Architecture Center: Best Practices for Monitoring and Diagnostics](https://learn.microsoft.com/en-us/azure/architecture/best-practices/monitoring): A vendor guide covering the whole monitoring pipeline from instrumentation to alerting.

### Observability and APM

- [What is OpenTelemetry?](https://opentelemetry.io/docs/what-is-opentelemetry/): The vendor-neutral standard for metrics, logs and traces that most APM tools now accept.

### Monitoring design patterns

- [Health Endpoint Monitoring Pattern (Microsoft)](https://learn.microsoft.com/en-us/azure/architecture/patterns/health-endpoint-monitoring): The reference Quantic links, covering what to check, response codes and securing the endpoint.
- [Ambassador Pattern (Microsoft)](https://learn.microsoft.com/en-us/azure/architecture/patterns/ambassador): The full pattern description Quantic links. Compare it with Quantic's simplified version.
- [Sidecar Pattern (Microsoft)](https://learn.microsoft.com/en-us/azure/architecture/patterns/sidecar): When and how to deploy helper components alongside a service.
- [Kubernetes: Liveness, Readiness, and Startup Probes](https://kubernetes.io/docs/concepts/workloads/pods/probes/): How health endpoints are used by the most common container orchestrator.
- [Kubernetes: Configure Liveness, Readiness and Startup Probes](https://kubernetes.io/docs/tasks/configure-pod-container/configure-liveness-readiness-startup-probes/): Hands-on examples of HTTP, TCP and command probes.

### Logging

- [Python `logging` module documentation](https://docs.python.org/3/library/logging.html): The official reference for levels, loggers, handlers and per-module configuration.

### Algorithms and Big O

- [Big-O Algorithm Complexity Cheat Sheet](https://www.bigocheatsheet.com/): The cheat sheet Quantic asks you to bookmark, with time and space complexities for common data structures and sorts.
- [freeCodeCamp: Big O Cheat Sheet](https://www.freecodecamp.org/news/big-o-cheat-sheet-time-complexity-chart/): A readable walkthrough of each complexity class with code examples.

### Data collection and analysis

- [HBR: A Refresher on A/B Testing](https://hbr.org/2017/06/a-refresher-on-ab-testing): The article Quantic links on proactive experimentation and its common pitfalls.
- [Hawthorne effect (Wikipedia)](https://en.wikipedia.org/wiki/Hawthorne_effect): The origin of the observer effect Quantic cites, and the debate over how strong it really is.

---

*Generated 2026-12-09 by `summarize.py` with claude-opus-5-5 from 4 ungraded lessons and Quantic's course PDFs. Quoted definitions are Quantic's; blockquotes marked Beyond the course are not.*
