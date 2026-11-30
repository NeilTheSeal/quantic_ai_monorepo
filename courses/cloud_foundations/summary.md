# Cloud Foundations

Cloud Foundations covers the decisions involved in hosting a web app's back end. You decide which server operating system to run, how to scale as demand grows, how to share hardware safely through virtualization and containers, whether to build a monolithic or microservices back end, which cloud deployment model to buy, and what each of those choices costs. Quantic states the course's purpose as: "Assess various system architecture and hosting options to determine the best fit for your application's needs."

Quantic's stated learning outcomes:

- Assess the strengths of Windows and Linux server operating systems.
- Weigh the benefits of vertical versus horizontal scaling strategies.
- Compare how cloud computing enhances small and mid-size IT operations.
- Contrast monolithic and microservices architectures, highlighting their unique advantages.

**How the course is organized.** There are eight short lessons. They follow one running story: Aisha, an engineer, is deploying **LessTravelled**, a route-planning app for avoiding major highways. She also works on **Windscreens**, a VR app for scenic drives from home. In the last lesson, **Moira**, the company's new CFO, asks about costs. The app is hosted by a fictional cloud service provider, **Shelley Systems**. The lessons build on each other:

| Lesson | Topic | Core question |
| --- | --- | --- |
| 1.1 | Server Operating Systems | Linux or Windows? |
| 1.2 | Scaling | How do we handle more demand? |
| 1.3 | Virtualization | How do we share one machine safely? |
| 1.4 | Cloud Computing | Why rent remote servers? |
| 1.5 | Back-End Architectures | One big program or many small ones? |
| 1.6 | Containerization | A lighter alternative to VMs |
| 1.7 | Cloud Deployment Models | IaaS, PaaS, FaaS, SaaS |
| 1.8 | The Economics of App Hosting | TCO, CAPEX, OPEX, and cost tradeoffs |

A note on sources: the captured slides for Lessons 1.4, 1.6, and 1.7 are mostly interactive, and their text wasn't preserved. Those sections are built from Quantic's course summary PDF, the lesson goals, the diagrams, the review prompts, and references to them in other lessons. Everything else comes from the slides directly.

---

## Lesson 1.1: Server Operating Systems

**Lesson goals:** Explain why an effective operating system matters by describing the demands typically placed on one. Evaluate the Windows and Linux server operating systems.

### Hosting and the operating system

**Hosting:** "Deploying a web app's back end to servers." Choosing a server operating system is the first step.

**Operating system (OS):** "A program that serves as an intermediary between a device's user apps and hardware." The slide puts it more fully: an OS is "a program that does many important things, the most important of which is serving as an intermediary between a device's user apps and hardware."

Because the OS sits in the middle, several apps on one device can share its hardware (hard drive, keyboard, monitor, and so on) without interfering with each other. Quantic's analogy: the OS is like a hotel desk clerk who fetches keys for one guest and mail for another. Neither guest ever goes behind the desk.

```text
   app        app        app
     \         |         /
      [ operating system ]
     /         |         \
  storage   keyboard   monitor
```

**How an app reads a file (Quantic's animation):**

1. The app asks the OS to get a file from the hard drive.
2. The OS accesses the hard drive.
3. The hard drive gives the file's data to the OS, which passes it to the app.

Why it works this way:

- The OS knows where files are physically stored on the drive. Apps don't need that detail.
- The hard drive only knows it must return data from a given location. Remembering which app asked is the OS's job.
- Apps don't access the hard drive directly. In most systems they rely on the OS.

> **Beyond the course:** In real systems, apps make this request through a *system call*. Ordinary file I/O in any language becomes system calls such as `open` and `read`. The OS runs in a privileged CPU mode (kernel space). Apps run in an unprivileged mode (user space) and can't touch hardware directly.
>
> ```python
> # Each line below turns into system calls; the kernel does the disk work.
> with open("routes.csv") as f:   # open(): the app asks the OS for the file
>     data = f.read()             # read(): the OS fetches the blocks and copies them to the app
> ```
>
> On Linux, `strace python3 script.py` lists every system call the program makes. It's a quick way to see the intermediary at work.

### Consumer OSs versus server OSs

Quantic contrasts familiar consumer operating systems with server operating systems:

- **iOS and Android** handle touch gestures, manage installed apps, and connect to cell networks. They're designed for a single user and a small number of concurrent apps.
- **macOS and Windows (on PCs)** manage network connections and pass mouse movements to apps. They're designed for at most a few users and a small number of concurrent apps.
- **Linux** is also a popular server OS. Server distributions "often lack a GUI but include additional server software and may include better tech support."

**What makes server demands special** (Quantic's "this or that" exercise):

| Observation | Special? | Why |
| --- | --- | --- |
| Servers support hundreds or thousands of users at once | Yes | User devices rarely support more than one user. Large user pools increase the demand on the OS to manage competing access to system resources. |
| Servers use memory and storage | **No** | Managing memory and giving apps access to storage are core OS tasks on every device. |
| Servers usually have vast memory and storage | Yes | A high-end server might have as many as 36 disk/solid-state drives and 12 terabytes of memory. Server OSs are specially configured for such machines. |
| Servers are often "headless" (no monitor, keyboard, or mouse) | Yes | Servers don't need GUIs, and not running one makes them more efficient. Administrators log in over network connections. |
| Servers manage multiple processors in a single machine | Yes | From the end-of-lesson review. |

**Common mistakes:**

- "Access memory and storage" is not a unique server requirement. Every OS does it.
- Performing computations for apps is not a key OS job. "Apps are themselves responsible for most computation."

> **Beyond the course:** Administering a headless server usually looks like this:
>
> ```bash
> ssh admin@203.0.113.10      # log in over the network; there's no local screen
> uname -a                    # show kernel name and version
> systemctl status nginx      # check a server program (here, a web server)
> ```

### Linux versus Windows Server

Almost all web app servers run a server version of either Linux or Windows.

**Cost and licensing.** "Linux is open-source software, built and maintained by a community of volunteers." It's free to acquire. Windows Server is a commercial Microsoft product, so it must be purchased. Quantic adds:

- Some companies sell commercial Linux packages that bundle proprietary services and support with the Linux core. The core OS is still free.
- You can't sell Linux itself, but you can run commercial services on it. Saying "it can't be used for commercial purposes" is wrong.
- Saying open-source software "requires a subscription" is also wrong. Open-source software is free to acquire.

**Security.** Quantic says both are "very secure operating systems," but most experts agree Linux has an edge. The course gives two reasons:

1. *Attack incentive.* Windows is installed on over 1.3 billion devices, against just over 40 million for Linux. Hackers have more incentive to attack Windows.
2. *Code review.* Thousands of developers constantly review Linux's open-source code. Only Microsoft's developers review Windows' code. Windows is therefore more likely to have undiscovered vulnerabilities.

Conclusion: Windows "is exposed to more attacks and is more likely to have undiscovered vulnerabilities."

**Efficiency.** Linux is "also slightly more efficient. Given identical server machines, apps will generally run quicker on those using Linux than on those using Windows." The explanation comes from kernel design.

### Kernels: monolithic versus microkernel

The **kernel** of an OS "is the part that interacts with the system hardware." There are two basic types:

- **Monolithic kernels** "are more expansive, providing all essential services of the OS."
- **Microkernels** "are more limited, providing the bare minimum and relying on separate programs to flesh out OS capabilities."

```text
   monolithic kernel                microkernel

        app                            app ─────────┐
         │                              │           │
 ┌───────────────────┐       ┌─────────────────────┐   ┌──────────────────┐
 │  all OS services  │kernel │ minimal OS services │◄─►│ other OS services│
 └───────────────────┘       └─────────────────────┘   │ (separate progs) │
         │                              │              └──────────────────┘
      hardware                       hardware
```

- With a monolithic kernel, apps talk directly to the kernel for all their OS support.
- With a microkernel, apps must talk to other programs, which then talk to the kernel. The extra step makes microkernels **less** efficient.
- **Linux** has a monolithic kernel, which makes it **more** efficient.
- **Windows** "incorporates characteristics both of monolithic kernels and microkernels," which makes it **less** efficient overall.
- Why use microkernels at all? "They're easier to build, maintain, and deploy than monolithic kernels are."

> **Beyond the course:** Windows NT's design is usually called a *hybrid kernel*. macOS (XNU) is also hybrid. Linux is monolithic but modular: drivers can be loaded as kernel modules at runtime and still run in kernel space. Textbooks usually stress a different microkernel advantage, *reliability and isolation*. A crashing driver running as a separate user-space process can't take down the kernel. The usual cost is the extra inter-process communication (IPC) Quantic describes. Pure microkernels such as seL4, QNX, and MINIX 3 are common in embedded and safety-critical systems.

### Compatibility

The last consideration is compatibility.

- If Aisha wrote LessTravelled with Microsoft programming technologies, or wants to run Microsoft's email or collaboration servers, she'll probably choose **Windows over Linux**. Microsoft tech can run on Linux, "but it's generally harder to do and less efficient."
- If she isn't using Microsoft tech, she **can choose either OS**. Most server programs have versions that run fine on Windows.

**Summary table (Quantic):**

| Linux | Windows Server |
| --- | --- |
| Open-source | Commercial product |
| Free | Must be purchased |
| Maintained by volunteers | Compatible with Microsoft tech |
| Slightly more secure and efficient | |

> **Beyond the course:** The picture has shifted since "Microsoft tech means Windows" was a firm rule. Modern .NET runs natively on Linux, and SQL Server has a Linux edition. Older .NET Framework apps, IIS-specific apps, and Active Directory–centric setups still point to Windows.

### What the practice questions checked

- The order of an app's file request: app asks OS, OS accesses drive, drive returns data to OS, OS gives it to app.
- Which server demands are special: many users, vast memory and storage, headless operation, multiple processors. Plain memory and storage access is not special.
- That apps, not the OS, do most computation.
- Linux is free, Windows must be purchased, and commercial Linux bundles don't make the core OS paid.
- Why Windows is attacked more and more likely to have undiscovered vulnerabilities.
- That microkernels are less efficient because apps go through intermediary programs, and that they're easier to build, maintain, and deploy.
- Choosing Windows when using Microsoft tech, and either OS otherwise.

---

## Lesson 1.2: Scaling

**Lesson goals:** Identify why web apps need to be scalable. Explain the advantages of vertical and horizontal scaling. Apply both approaches to the example web app.

### Scalability

Engineers make back ends **scalable**, meaning "their capacity can easily expand or contract in response to changing demand." (Summary: **Scalability**: "The ability to easily expand or contract capacity in response to changing demand.")

- Apps must scale **up** when demand **increases** and **down** when demand **decreases**.
- Why scale down? "Maintaining server capacity isn't free, and it makes little sense to incur those costs for capacity that isn't used."

**What increases server demand:**

- **More users.** Each additional simultaneous user adds load on computing, memory, networking, and storage. When those are overtaxed, users see "slower responses, random glitches, or outright app crashes."
- **More data stored, or more requests for server data.** This needs more storage, more network capacity, and often more computing power.
- **More app features.** Example: adding purchase-history recommendations to a shopping app increases server workload.
- **Not** more competing apps with similar features. Those run on other servers.

### Vertical scaling

**Vertical scaling** (scaling up): "adding processors, storage, and network capacity to our existing server machine." Quantic calls it "the most straightforward approach."

It has limits:

1. **A single machine's capacity is limited.** Added capability also brings **diminishing returns** per dollar. Quantic's cost-versus-performance graph rises steeply at first and then flattens.
2. **Single point of failure.** If the back end runs on one server, the back end is unavailable whenever that server is down. "Worse yet, the whole app becomes unavailable if the client is a browser!" (If the app could work fully without its back end, it wouldn't need one.)

### Horizontal scaling and workloads

**Horizontal scaling** (scaling out): "distributing the work in manageable chunks to multiple server machines." Quantic recommends it in addition to vertical scaling, because a back end can outgrow a single machine, and depending on one machine "leaves you more vulnerable to downtime and system failures."

The first step is to define each **workload**: "each category of tasks that the back end executes." Basic workloads are **database, business logic, and web server**.

| Task | Server workload? |
| --- | --- |
| Showing a beautiful picture on the user's screen | No. A client does this. |
| Receiving and responding to requests for the app's services | Yes. This is the **web server**. |
| Finding and retrieving data from a large database (e.g., all of an account's transactions in a date range) | Yes. This is the **database**. |
| Performing computations on data before giving it to clients | Yes. This is **business logic**. |

**Applying it to LessTravelled:**

```text
Before (one machine)            After (horizontal scaling, step 1)

┌──────────────────┐            ┌────────────┐  ┌────────────┐  ┌────────────────┐
│ web server       │            │ web server │  │  database  │  │ business logic │
│ database         │   ──►      └────────────┘  └────────────┘  └────────────────┘
│ business logic   │              machine 1       machine 2        machine 3
└──────────────────┘
```

- Horizontal scaling means splitting the workloads among multiple machines. Upgrading one machine's memory is vertical scaling.
- Valid splits include one machine per workload, or web server plus business logic on one machine and the database on another. "Both would be examples of horizontal scaling."
- Splitting three workloads across three machines gives **almost three times** the server power. Why "almost"? Programs on the same machine communicate very quickly. "Communication between separate machines is significantly slower."
- Each machine can be **tailored to its workload**. If the route planner needs lots of compute and memory but little disk or network, Aisha can skimp on disks and networking for that machine.

**What the one-machine-per-workload setup still fails to solve:**

1. One workload could still exceed a single machine's capacity. ("Could you imagine if every Google search request went to the same server machine?")
2. One machine going down could disable part or all of the back end. If clients only reach the app through the web server and it fails, the other two machines can't help.

**The fix is to split even single workloads across multiple machines.** This "allows us to increase total server power and provide redundancy for key server components."

```text
 web server:      [m1] [m2] [m3]
 database:        [m4] [m5] [m6]
 business logic:  [m7] [m8] [m9]
```

### The cost of horizontal scaling

"Horizontal scaling is powerful, but it comes at the cost of making back ends more complex."

- Keeping multiple machines in sync is **harder** than running one.
- Splitting single workloads across machines "requires additional programs (and perhaps even dedicated machines) to ensure that workloads are distributed equally."
- Quantic's review calls complexity "the primary drawback to horizontal scaling."

> **Beyond the course:** The "additional programs" that spread work evenly are **load balancers** (e.g., NGINX, HAProxy, or cloud load balancers). Horizontal scaling works best when servers are **stateless**, meaning any request can go to any copy. Session data then lives in a shared store such as Redis or the database. Databases are the hardest workload to scale out. Reads can be spread across **replicas**, but spreading writes requires **sharding** (partitioning data across machines). That is where most of the "keeping machines in sync" difficulty sits (see the CAP theorem). In the cloud, "vertical scaling" usually means resizing to a larger instance type, which typically needs a restart. That's the availability cost Quantic describes.
>
> **Worked example of "almost three times":** a same-machine call might take microseconds, while a network round trip inside a data center is often around half a millisecond. A request that crosses tiers several times pays that cost each time. Three machines give three times the raw capacity, but some of it is spent waiting on the network.

### What the practice questions checked

- Scale up for increased demand, scale down for decreased demand, because unused capacity costs money.
- More users, data, and features increase load. Competing apps don't.
- Vertical scaling's limits: finite and diminishing returns per machine, and a single point of failure.
- Telling server workloads (web server, database, business logic) from client work.
- That splitting workloads is horizontal scaling and upgrading memory is vertical scaling.
- Why three machines give "almost" three times the power.
- The two problems that remain after one-machine-per-workload, and that splitting single workloads solves them.
- Complexity as the primary drawback of horizontal scaling.
- Correcting the false claim that horizontal scaling means adding hardware to one machine.
- A workload is "a category of tasks that the back end executes," not a packet of data sent from the front end.

---

## Lesson 1.3: Virtualization

**Lesson goals:** Identify the purpose of virtualization. Decide when virtualization is a better option than additional servers.

### Running two back ends on one machine

Aisha's two apps, LessTravelled and Windscreens, each use only a small fraction of a server's capacity. Can both run on one server? The simple answer is **yes**, just as a laptop runs several programs at once.

- That works well when **neither back end needs much storage or computing power**.
- It doesn't make sense when **both back ends need horizontal scaling**. If you already need multiple machines, sharing one machine between two apps adds little.

There are two **hurdles**: **system compatibility** and **system security**. (System efficiency is not one of them, according to the review.)

| Scenario (assume one OS on the machine) | Problem? |
| --- | --- |
| LessTravelled must run on Linux; Windscreens was built for Windows | **Yes.** Aisha could rewrite one, "but who has time for that?" |
| LessTravelled peaks in the morning, Windscreens in the evening | **No.** Peaks rarely overlap, which actually works out well. |
| Both run on Linux but each needs app-specific OS settings | **Yes.** They need differently configured OSs. |
| Separate admin teams who shouldn't have system-level access to each other's back end | **Yes.** Admins generally have access to everything on the machines they run, so there's no way to prevent shared access. |

Running each back end on its own machine with its own OS would resolve different OSs, incompatible OS settings, and separation for security reasons. "But—huzzah!—she wouldn't need multiple *physical* machines to do this."

### Virtual machines and virtualization

**Virtual machine (VM):** "system software that emulates the computing environment of a physical machine. VMs have their own operating systems, and each one uses a portion of the total capacity of the physical machine running it." Here "emulates" means VMs can imitate physical machines, reproducing all their functions. The summary shortens this to "Software that emulates the computing environment of a physical machine."

**Virtualization:** "creating virtual representations of servers." It "allows one physical machine to provide the functionality of many."

```text
                 physical machine
   ┌──────────┬──────────┬──────────┐
   │processor │  memory  │   disk   │   (each split into slices)
   └────┬─────┴────┬─────┴────┬─────┘
   ┌────▼───┐ ┌────▼───┐ ┌────▼───┐
   │   VM   │ │   VM   │ │   VM   │
   │   OS   │ │   OS   │ │   OS   │
   │program │ │program │ │program │
   └────────┘ └────────┘ └────────┘
```

**Configuring Aisha's server:** the LessTravelled VM runs **Linux** and the Windscreens VM runs **Windows**. Since they're separate VMs, they don't need the same OS type. The same setup works for back ends that use one OS with different configurations, or that need separation for security reasons.

### Isolation

"From the perspective of the operating systems and back ends running in each VM, they're running on their own, separate machine." As far as they know, they're physically isolated. So **administrators of one VM don't have system-level access to other VMs** on the same machine. This lets completely unrelated teams share a physical machine. Quantic flags it as the key idea behind cloud computing.

### The cost of virtualization

Running multiple VMs uses **more** server resources than running a single OS, because "each VM's operating system consumes its own share of disk space, memory, and processor time." Virtualization "usually comes with reductions in overall system speed and efficiency." Even so, "this cost is usually outweighed by not having to maintain multiple servers."

### "The cloud"

At the end of the lesson Quantic defines the term: "The cloud" refers to "data storage and processing centers that are available on-demand for use over the internet."

> **Beyond the course:** The software that creates and runs VMs is the **hypervisor**.
>
> - **Type 1 (bare-metal)** hypervisors run directly on hardware: VMware ESXi, Microsoft Hyper-V, Xen, and KVM (built into the Linux kernel). Cloud providers use these. AWS, for example, uses its Nitro system, which is based on KVM.
> - **Type 2 (hosted)** hypervisors run as apps on a desktop OS: VirtualBox, VMware Workstation.
>
> Modern VMs mostly don't *emulate* hardware in the strict sense of translating instructions. CPU extensions (Intel VT-x, AMD-V) let guest code run directly on the processor, and the hypervisor steps in only for privileged operations. That keeps the overhead fairly small. The overhead Quantic describes (each guest OS's own memory, disk, and CPU) is real and is mainly what containers remove (Lesson 1.6). One related risk is the **noisy neighbor**: VMs are isolated for security but still share physical resources, so a busy VM can affect others' performance.

### What the practice questions checked

- One server can host two back ends if neither needs much capacity, but not if both need horizontal scaling.
- The two hurdles are compatibility and security, not efficiency.
- Different OSs, different OS settings, and admin separation are problems on a shared single OS. Offset peak times are not.
- VM and virtualization definitions, including the trap answers "a physical machine that preserves the computing environment for a piece of software" and "serving the same back end to multiple machines."
- Each VM runs its own OS, VMs can mix OS types, and VM admins don't have system-level access to other VMs.
- Multiple VMs use more resources than a single OS, not fewer.

---

## Lesson 1.4: Cloud Computing

**Lesson goals:** Identify the value of cloud computing for business applications. Compare the benefits cloud computing gives small and mid-size IT operations.

*Most of this lesson's slide text wasn't captured. This section draws on Quantic's course summary, the lesson's diagrams, and later lessons that refer back to it.*

### Definitions

**Cloud computing:** "Hosting on remote servers through the internet."

**Cloud service providers (CSPs):** "Companies that provide cloud computing services." The top three CSPs are **Amazon Web Services (AWS), Microsoft Azure, and Google Cloud**.

The lesson's diagram shows user devices and Aisha's office both connecting through the internet to a CSP's data center (rows of server racks). Users and the company's own staff all reach the back end remotely, rather than the company running servers on site.

### Benefits of CSPs (Quantic's three)

- **Scalability:** "They can create and delete VMs according to demand." The lesson's animation shows a demand gauge alongside separate web server, database, and business logic servers, each scaled as demand changes.
- **Availability:** "If a server crashes, they can quickly start a new VM on a different server."
- **Responsiveness:** "Because CSPs have global footprints, they can distribute workloads close to customers." The lesson's world map shows servers on every inhabited continent.

These build directly on Lessons 1.2 and 1.3. VMs are what let a CSP add and remove capacity, move work off a failed machine, and let unrelated customers safely share hardware. Admins of one VM have no system-level access to others, so CSP customers are isolated from each other.

### Types of server capacity

| Capacity | Meaning |
| --- | --- |
| Processing | Performing calculations |
| Storage | Holding data for later retrieval |
| Networking | Moving data between computers |

### Benefits for small and mid-size IT operations

Lesson 1.8 lists these benefits of hosting with a CSP:

- **Faster time to market.** New capability can be started "nearly instantly instead of having to wait for new equipment to be delivered, installed, and configured." That also supports experimentation, which fits Agile development.
- **Improved strategic focus.** "We don't have to hire skill sets that aren't central to our business model."
- **Improved customer satisfaction.** "The CSP provides 24/7 response to hardware and network outages."
- **Lower costs**, through economies of scale, cost sharing, and paying only for what you use (details in Lesson 1.8).

> **Beyond the course:** The standard reference definition is NIST SP 800-145. It lists five essential characteristics of cloud computing: **on-demand self-service, broad network access, resource pooling, rapid elasticity, and measured service**. Quantic's three benefits correspond to these. Scalability is rapid elasticity, cost sharing is resource pooling, and pay-per-use is measured service.
>
> In practice, a CSP's "global footprint" is organized into **regions** (geographic areas) and **availability zones** (separate data centers within a region). High availability comes from spreading instances across zones, so the failure of one data center doesn't take the app down. This is Lesson 1.2's redundancy idea at data-center scale.
>
> **Elasticity** is often distinguished from **scalability**. Elasticity means scaling *automatically and in both directions*, closely tracking demand. Quantic's definition of scalability ("expand or contract") already includes the both-directions part.

### What the practice questions checked

The practice questions for this lesson weren't captured. Its review prompts ask how cloud providers ensure workload isolation and security for customers (answer: virtualization, where admins of one VM have no system-level access to others) and how virtualization enables secure separation between workloads.

---

## Lesson 1.5: Back-End Architectures

**Lesson goal:** Distinguish between monolithic and microservices approaches to back-end architecture, and evaluate their merits.

### Monolithic architecture

**Monolithic architecture:** "all the code runs as a single program." Its key characteristics are that it is **indivisible**, **unified**, and **self-contained**.

Quantic's important convention: "Few web-app back ends are truly monolithic." A truly monolithic back end would have all components unified in a single program running at once. But "developers still refer to them as such if they're composed of only a few major programs." **A back end of just three programs (a web server, business logic, and a database) is considered monolithic.**

The three program types:

| Program | What it does |
| --- | --- |
| Web server | Receives and responds to requests from front ends |
| Business logic | Processes data and governs how it flows through the app |
| Database | Stores data persistently in an organized way for later retrieval |

### Microservices architecture

**Microservices architecture:** "the back end is made up of many small programs that each contribute a small portion of the back end's total functionality."

A monolith might pack all business logic into one program. A microservices back end splits it into discrete programs, "say, one for user authentication, one for billing, and so on."

**A simple way to tell them apart: the number and size of programs.**

| | Number of programs | Size of programs |
| --- | --- | --- |
| Monolithic | Fewer | Larger |
| Microservices | More | Smaller |

- No exact count makes a back end one or the other. "If a back end is composed of small programs that are each intended to focus on single tasks, then it's microservices based."
- Monoliths are comparatively simpler, which makes them easier for small dev teams to maintain.

**Classifying LessTravelled's design options:**

| Option | Approach | Quantic's reasoning |
| --- | --- | --- |
| Separate programs for logging users in, optimizing routes for scenery, and scanning traffic cameras | Microservices | Splitting business logic into discrete programs goes against a single business-logic program. |
| Route lengths, scenery ratings, and hotel prices combined in one database | Monolithic | "Any time you see the word 'combine' with respect to functions or data, you should be thinking monolithic." |
| One program queries route lengths, a second queries scenery ratings, a third combines their output to suggest routes | Microservices | Combining data "is considered a microservice as long as the combining program is separate." Microservices often include components whose job is to get data from other components. |

### Advantage 1: More efficient scaling

Suppose LessTravelled's business logic is a monolith containing three functions (**get reviews**, **get distances**, **suggest route**) in one indivisible server program. Demand spikes for *get reviews* only.

- **Monolith:** Aisha must **start a second instance of the whole server program**. She has to add capacity for everything to get more capacity for one function. She can't start an instance of just *get reviews*, because a monolith is indivisible.
- **Microservices:** she can run another instance of **just the get reviews program**, in its own separate server program, without adding capacity for the others.

```text
Monolith, scaled                       Microservices, scaled
┌─────────────────────────────┐        ┌─────────────┐
│ [reviews][distances][route] │        │ [reviews]   │  ← extra instance only
└─────────────────────────────┘        └─────────────┘
┌─────────────────────────────┐        ┌─────────────┐ ┌─────────────┐ ┌─────────────┐
│ [reviews][distances][route] │        │ [reviews]   │ │ [distances] │ │ [route]     │
└─────────────────────────────┘        └─────────────┘ └─────────────┘ └─────────────┘
```

Big web apps can involve **thousands of microservice instances**. Nobody starts and stops them by hand. "She can run special system software that monitors demand, automatically starting just the instance(s) needed and stopping them when demand drops." The result: "you only use the server capacity you need to use at any given time." Common mistakes from the feedback:

- Stopping instances "after a set amount of time" only works if you could guarantee demand drops before then.
- Starting "all the microservices as a single program" is monolithic thinking.

### Advantage 2: Flexible development and deployment

- Teams can "divide large, complex coding challenges into small, comparatively simple tasks." Each program is small enough for a team of just a few developers.
- "Changes to one part of a microservices back end can usually be deployed without having to redeploy the whole thing," so modifications are quicker and easier. Microservices often avoid downtime during changes. "Upgrading a monolithic back end is more likely to require downtime."

### Disadvantages of microservices and advantages of monoliths

- **Complexity.** Microservices are more complex to build and run. "All those individual programs interacting can make for some complex coding challenges." A monolith "is sometimes the right choice because it's simpler, especially if the dev team or the back end it's building is small."
- **Efficiency.** "While they don't scale as well, monoliths are often more efficient than equivalent sets of microservices."
- **Fault tolerance favors microservices.** "Because a monolithic app's code is so tightly interconnected, a failure in one area is more likely to crash the whole thing than is a similar failure in a microservices-based app."

### Real back ends mix approaches

"In the real world, back ends usually involve some combination of architectural approaches." LessTravelled has separate small programs for route comparison, traffic analysis, and generating directions, which is **microservices**. All of its data sits in one large database, which is **monolithic**.

**Summary (Quantic):**

| Benefits of monoliths | Benefits of microservices |
| --- | --- |
| More efficient | Scale more efficiently |
| Less complex to build and run | Allow flexible development and deployment |
| | Less likely to crash if one component fails |

> **Beyond the course:** Why monoliths are "more efficient": calls between microservices are network requests. They need serialization, a network hop, and error handling. Calls inside a monolith are plain function calls. That's Lesson 1.2's "almost three times" effect again, multiplied across many services.
>
> "Less likely to crash if one component fails" depends on design. Microservices can suffer **cascading failures**, where one slow service ties up its callers, and those tie up theirs. Resilience patterns such as timeouts, retries with backoff, **circuit breakers**, and bulkheads are what deliver the fault isolation.
>
> Microservices also add operational work: service discovery, distributed tracing, centralized logging, and keeping data consistent across services. Each microservice ideally owns its data. LessTravelled's shared database is a common compromise but couples the services. Martin Fowler's "Monolith First" argues that most new systems should start as a well-structured (modular) monolith and split out services only once the boundaries are clear. That is consistent with Quantic's advice about small teams.

### What the practice questions checked

- Monolithic is indivisible, unified, and self-contained, and a three-program back end still counts as monolithic.
- Matching web server, business logic, and database to their roles.
- Monoliths have fewer, larger programs, and microservices have more, smaller ones.
- Classifying design options, including "combine" signaling monolithic and a separate combining program signaling microservices.
- Scaling a monolith requires a whole extra instance, while microservices scale just the needed program.
- Automated systems start only the needed instances and stop them when demand drops.
- Monoliths are less complex, and microservices are more compartmentalized, better for dividing work, independently deployable, and more efficiently scalable.
- A monolith's tight interconnection makes a crash of the whole app more likely.
- Identifying the mixed architecture in LessTravelled.

---

## Lesson 1.6: Containerization

**Lesson goals:** Compare containers to virtual machines. Explain the advantages containers provide when used with CI/CD.

*Most of this lesson's slide text wasn't captured. This section draws on Quantic's course summary, the lesson's diagrams, and its review prompts.*

### Definition and key facts

**Containers:** "Isolated environments that can be created for programs running on either physical or virtual machines."

Quantic's key points:

- "Containers running on the same machine share a single operating system."
- "Containers should be kept small to realize the most benefit."
- "Containers are most often used with microservices architectures."
- "Containers will contain microservice code and any external code or libraries the microservice depends on."

```text
            physical or virtual machine
   ┌──────────┬──────────┬──────────┐
   │processor │  memory  │   disk   │
   └──────────┴──────────┴──────────┘
   ┌──────────────────────────────────┐
   │        operating system          │   ← one shared OS
   └──────────────────────────────────┘
   ┌─────────┐  ┌─────────┐  ┌─────────┐
   │ program │  │ program │  │ program │
   │container│  │container│  │container│
   └─────────┘  └─────────┘  └─────────┘
```

The lesson uses a sandbox image: a container is an isolated area where a program can play without affecting what's around it.

### Containers versus VMs

The lesson places the VM diagram (one OS per VM) next to the container diagram (one shared OS). It then compares nine microservices running in VMs, each needing its own full OS, with the same nine microservices running as containers on a server, with no per-unit OS. Containers are lighter.

| | Virtual machines | Containers |
| --- | --- | --- |
| Operating system | Each VM has its own OS | All containers on a machine share one OS |
| Runs on | A physical machine | A physical *or* virtual machine |
| Overhead | Each OS uses its own disk, memory, and CPU | Much less; no duplicated OS |
| Typical use | Separating whole back ends, mixing OSs | Packaging individual microservices |
| What's inside | A full OS plus programs | Program code plus its external code and libraries |

This answers the review prompt "why are containers more resource-efficient than VMs?" Lesson 1.3 showed that VMs cost extra because each VM's OS consumes its own disk, memory, and processor time. Containers share one OS, so they avoid that duplicated cost.

### Containers and security between microservices

Two diagrams show LessTravelled's microservices running in containers, connected by arrows and talking over network connections. In the first, one service asks another for "top-secret route data" and gets "Sure!" In the second (titled *fending off intruder*), an unconnected container asks for the same data and the others answer "No way!" The point: containerized microservices communicate over defined connections, and isolation means an outside or unauthorized container can't simply help itself to another service's data.

### Containers and CI/CD

The lesson's second goal is the advantages containers bring with CI/CD (continuous integration / continuous delivery or deployment). The slide text wasn't captured. The lesson's review prompt asks how containers help ensure consistency across development, staging, and production environments. A container carries its code *and* its dependencies, so the same container runs the same way in every environment.

Lesson 1.5 ended by noting that containers are "an alternative to virtual machines that makes deployment a snap."

> **Beyond the course:** **How containers work on Linux.** A container is an ordinary process that the kernel isolates with **namespaces** and limits with **control groups (cgroups)**. Namespaces give it a private view of process IDs, the filesystem, network, and hostnames. Cgroups cap its CPU and memory. "Share a single operating system" more precisely means **share the host kernel**. A container image usually includes userland files (libraries, maybe a minimal distro such as Alpine or Debian slim), but no kernel. That's why a Linux container needs a Linux kernel underneath. Docker Desktop on Windows and macOS quietly runs a small Linux VM for that reason.
>
> **Images and containers.** You build an **image**, an immutable package of code plus dependencies, from a recipe. A **container** is a running instance of an image. The same image can run many containers, which is how a single microservice scales out.
>
> ```dockerfile
> # Dockerfile for a hypothetical LessTravelled "get-reviews" microservice
> FROM python:3.12-slim
> WORKDIR /app
> COPY requirements.txt .
> RUN pip install --no-cache-dir -r requirements.txt   # external libraries baked in
> COPY . .
> EXPOSE 8080
> CMD ["python", "server.py"]
> ```
>
> ```bash
> docker build -t lesstravelled/get-reviews:1.4.2 .
> docker run -d -p 8080:8080 lesstravelled/get-reviews:1.4.2
> docker run -d -p 8081:8080 lesstravelled/get-reviews:1.4.2   # a second instance
> ```
>
> **Why containers fit CI/CD.** A typical pipeline goes: commit → automated tests → build image once → push to a registry → deploy *the same image* to staging, then production. Because the artifact never changes between environments, "works on my machine" problems largely go away. Rollback means redeploying the previous image tag. Small images (Quantic's "keep containers small") build, upload, and start faster, and give attackers less to exploit.
>
> **Orchestration.** The "special system software that monitors demand" from Lesson 1.5 is typically a container **orchestrator**, most commonly **Kubernetes**. It schedules containers onto machines, restarts failed ones, scales replicas based on load (e.g., the Horizontal Pod Autoscaler), and handles service discovery and network policies. Network policies are a real-world version of "fending off the intruder."
>
> **Isolation strength.** Containers share a kernel, so their isolation is weaker than VMs'. A kernel vulnerability can let a process escape its container. Multi-tenant platforms often run containers *inside* VMs, or use lightweight microVMs such as AWS Firecracker, to get both density and strong isolation. This matches Quantic's note that containers can run on virtual machines.

### What the practice questions checked

The practice questions for this lesson weren't captured. Its review prompts ask why containers are more resource-efficient than VMs (they share one OS instead of each carrying its own) and how containers keep development, staging, and production consistent (the container bundles the code with all its dependencies).

---

## Lesson 1.7: Cloud Deployment Models

**Lesson goal:** Identify the four major cloud deployment models and evaluate their merits.

*Most of this lesson's slide text wasn't captured. This section draws on Quantic's course summary, the lesson's diagrams, and Lesson 1.8, which uses these models heavily.*

### The four models

**Infrastructure as a Service (IaaS):** "A customer hosts their back end on VMs that run in the CSP's data center."

**Platform as a Service (PaaS):** "The CSP configures a server with the OS and all the supporting software, and the customer manages individual programs."

**Functions as a Service (FaaS):** "Back-end code is divided into small units called functions that only run when they're needed."

**Software as a Service (SaaS):** "The CSP provides a subscription-based web app that they create and manage. The customer configures the app for their specific use." The lesson uses Slack as an example.

### Who manages what

Quantic's comparison grid:

| Layer | IaaS | PaaS | FaaS | SaaS |
| --- | --- | --- | --- | --- |
| Operating system | Customer | CSP | CSP | CSP |
| Supporting software | Customer | CSP | CSP | CSP |
| Program (application software) | Customer | Customer | Customer | CSP |

One lesson diagram shows a database's full stack, from bottom to top: **physical/virtual machine → operating system → supporting software → application software**. You then work out which layers the customer manages under IaaS and under PaaS. Under IaaS, the customer runs a VM and installs and maintains the OS, the database software, and everything above it. Under PaaS, the CSP provides a configured database platform and the customer manages only their own programs and data on it. This is the key IaaS/PaaS distinction, and it's the lesson's review question.

**Key points (Quantic):**

- "IaaS has the most customer involvement and control over configuration details."
- "FaaS is good for tasks that execute quickly and don't need to run continuously."
- Ranked by how much responsibility the CSP takes on (from Lesson 1.8), from most to least: **SaaS > FaaS > PaaS > IaaS**.
- More CSP responsibility means a higher price for the same capacity (Lesson 1.8).

> **Beyond the course:** Why FaaS ranks above PaaS when the grid shows the same layers: with FaaS the CSP also handles *when and how many* copies of your code run. It starts a function on each event, scales to thousands of concurrent copies, and scales to zero when idle. With PaaS you typically still decide how many app instances to keep running. FaaS is also called **serverless** computing.
>
> Typical examples on the big three CSPs:
>
> | Model | AWS | Azure | Google Cloud |
> | --- | --- | --- | --- |
> | IaaS | EC2 | Virtual Machines | Compute Engine |
> | PaaS | Elastic Beanstalk, RDS (managed DB) | App Service, Azure SQL Database | App Engine, Cloud SQL |
> | FaaS | Lambda | Azure Functions | Cloud Run functions (formerly Cloud Functions) |
> | SaaS | (third-party apps like Slack, Salesforce, Microsoft 365, Google Workspace) | | |
>
> A minimal FaaS function (AWS Lambda, Python). You write only this, and the platform runs it on each request:
>
> ```python
> import json
>
> def handler(event, context):
>     # Runs only when invoked, e.g., by an HTTP request or a file upload
>     route_id = event.get("queryStringParameters", {}).get("route_id")
>     return {
>         "statusCode": 200,
>         "body": json.dumps({"route_id": route_id, "scenic_score": 8.7}),
>     }
> ```
>
> FaaS tradeoffs worth knowing: **cold starts** (extra latency when a new instance spins up), execution time limits (AWS Lambda's maximum is 15 minutes), statelessness (state must live in external storage), and vendor lock-in. Hence Quantic's guidance that FaaS suits quick tasks that don't need to run continuously.
>
> The responsibility split also applies to **security**. CSPs publish *shared responsibility models*: the provider secures the layers it manages, and the customer secures the rest. Customers always remain responsible for their own data and access controls.

### What the practice questions checked

The practice questions for this lesson weren't captured. Its review prompts ask what distinguishes PaaS from IaaS (with PaaS, the CSP configures and manages the OS and supporting software, and the customer manages only their programs).

---

## Lesson 1.8: The Economics of App Hosting

**Lesson goals:** Describe how total cost of ownership changes when you move from on-premises to the cloud. Compare the economic tradeoffs between IaaS, PaaS, FaaS, and SaaS. Evaluate the cost implications of design decisions.

### Total cost of ownership

Moira, the new CFO, notes that part of what the company pays Shelley Systems goes to its profits, and asks whether owning a datacenter would save money. Aisha: "Almost certainly not." You have to consider the **total cost of ownership (TCO)**: "all the expenses we'd take on by purchasing and maintaining a datacenter." The review generalizes it to "all the expenses incurred by purchasing and maintaining a capability."

**What adds to the TCO of hosting:**

| Item | Adds to TCO? | Note |
| --- | --- | --- |
| Servers, networking equipment, data storage devices | Yes | "The most obvious part of TCO—the initial outlay to purchase equipment." |
| Physical space for the datacenter | Yes | Includes modifications such as raised flooring for cable runs. |
| Software licenses for programs on the servers | Yes | |
| Power and cooling | Yes | Cooling takes lots of power. Microsoft has experimented with underwater datacenters (Project Natick). |
| Personnel to operate and maintain servers | Yes | System administrators, network engineers, security specialists, and possibly a 24/7 team depending on tolerance for downtime. |
| Market research for the next feature | **No** | It may lead to features that need hosting later, but the research isn't a hosting cost. |
| Advertising to increase market share | **No** | Growth may require more hosting, but advertising isn't part of a datacenter. |

### Why CSPs can charge less

CSPs pay to buy and maintain datacenters too, but two factors drive their prices down:

1. **Economies of scale.** A company negotiating for two Dell servers gets a smaller discount than Shelley Systems negotiating for two thousand.
2. **Enabling customers to share costs.** This covers servers shared through virtualization and containerization, plus shared systems administrators, security experts, utilities, facility rent, and so on.

Wrong answer: "lower IT wages in other countries." A company could get that saving by offshoring its own datacenter, without a CSP.

**Paying only for what you use.** "Instead of buying enough servers to meet our maximum anticipated demand, we can start small and **horizontally scale** as demand changes." Cloud deployments can autoscale up and down. "Since CSPs charge for each hour a server is running," shutting down unused resources saves money.

### Benefits not directly tied to cost

| Statement | Benefit |
| --- | --- |
| "We can spin up new capability nearly instantly…" | **Faster time to market**, which also allows a more experimental, Agile approach. (Wrong answer: "more time to execute all phases of the SDLC." It's the opposite.) |
| "We don't have to hire skill sets that aren't central to our business model." | **Improved strategic focus**: "The more cohesive you can make your team, the better they'll perform." (Understanding customer requirements *is* central to the business, so it's the wrong answer.) |
| "The CSP provides 24/7 response to hardware and network outages." | **Improved customer satisfaction**: less downtime, fewer lost or frustrated customers, and teams freed for work like improving features. (Not "fewer bugs." Bugs come from code errors, not outages.) |

### CAPEX and OPEX

**Capital expenditures (CAPEX):** "business investments in fixed assets for long-term use."

**Operating expenditures (OPEX):** "day-to-day expenses that come with running a business."

Key insight: Moira assumed hosting servers were always CAPEX. "But hosting in the cloud actually makes them operating expenditures (OPEX)." Quantic's review marks "The servers used to host an app are always capital expenditures" as **false**.

**Examples:**

- **CAPEX:** purchasing server machines, building new facilities. These are tangible assets the company owns.
- **Not CAPEX:** system administrator salaries and monthly power bills (no fixed asset), ISP fees, and *leased* facilities. Fees aren't long-term investments, and neither are leased facilities.

**Relationships:**

- **TCO = CAPEX + OPEX.** If TCO were CAPEX minus OPEX, "you could drive your TCO to zero by sending extra money to the power company each month." Salaries and power bills are OPEX, and they're part of TCO.
- **TCO tracks capacity.** As datacenter capacity rises or falls, TCO does too. More servers add CAPEX, and the power to run them adds OPEX.
- **CAPEX moves in steps, not with demand.** Because CAPEX consists of large, lump-sum investments in capacity, it "doesn't usually track very closely with demand." On Quantic's graph, demand rises and falls smoothly while CAPEX jumps in steps. The wrong graph shows CAPEX following demand, which would imply small incremental investments.
- **OPEX tracks demand more closely**, because it consists of smaller expenditures that change with demand.

**Why OPEX is financially attractive:**

- If demand declines, **OPEX** declines and the company saves money. **CAPEX** "stays the same regardless of demand, which could lead to wasted resources." (False statement from the review: "If demand declines, OPEX increases.")
- OPEX makes projections such as ROI more accurate. Realizing ROI on CAPEX can take a very long time, and longer-term projections are less accurate.
- Money tied up in CAPEX is unavailable for short-term operations, scaling, and new technology.

> **Beyond the course: worked TCO example (hypothetical figures).** Owning a small datacenter for three years:
>
> | Item | Type | 3-year cost |
> | --- | --- | --- |
> | Servers, storage, network gear | CAPEX | $120,000 |
> | Server-room build-out (raised floor, cooling units) | CAPEX | $30,000 |
> | Power and cooling ($2,000/month) | OPEX | $72,000 |
> | Share of admin and security staff ($8,000/month) | OPEX | $288,000 |
> | Software licenses ($500/month) | OPEX | $18,000 |
> | **TCO** | | **$528,000** |
>
> The $150,000 of CAPEX is spent up front and sized for *peak* demand, so it's paid whether or not traffic arrives. On a CSP, nearly all of this becomes OPEX that grows and shrinks with usage. Accounting detail: CAPEX is depreciated over the asset's useful life on the income statement, while OPEX is expensed in the period it's incurred. That's one reason CFOs like Moira pay attention to the distinction.

### Tradeoffs between deployment models

"Generally, the more administrative responsibility we give over to the CSP, the more we'll have to pay for the same amount of capacity." The summary says the same: "The more administrative responsibility the CSP takes on, the more the customer has to pay."

Ranking by CSP responsibility:

1. **SaaS** (most)
2. **FaaS**
3. **PaaS**
4. **IaaS** (least)

**Paying more can still be cheaper overall.** Aisha could save about $3,000 per year by hosting the database on a VM instead of Shelley's PaaS offering. But she'd need to hire a database engineer to configure and maintain it. Database engineers typically earn more than $100,000 per year, so **PaaS is the clear win**. For scale, Quantic notes AWS charges 1.5 to 4 times less for a bare VM than for an equivalent PaaS database platform.

**Billing method matters.** Shelley bills VMs by running time, "regardless of whether they're fully utilized," and bills FaaS only when a function is invoked. The FaaS price tag is usually **higher** than IaaS because the CSP does more, but FaaS "may end up being cheaper if the VM is **underutilized** most of the time." As a VM's utilization drops, its cost per computation rises, and eventually it exceeds FaaS's. A fully utilized VM gives the best cost per computation. (False statement from the review: "FaaS may be cheaper than IaaS if the VM is run at max capacity most of the time.")

> **Beyond the course: worked FaaS-versus-VM break-even (hypothetical prices).** A VM costs $72/month and can handle at most 3,000,000 requests/month. FaaS charges $0.00006 per request, which is 2.5 times the VM's cost per request at full use ($72 / 3,000,000 = $0.000024).
>
> | Monthly requests | VM utilization | VM cost | FaaS cost | Cheaper |
> | --- | --- | --- | --- | --- |
> | 300,000 | 10% | $72 | $18 | FaaS |
> | 1,200,000 | 40% | $72 | $72 | Break-even |
> | 2,400,000 | 80% | $72 | $144 | VM |
>
> Break-even = VM cost / FaaS price per request = 72 / 0.00006 = 1,200,000 requests. Below 40% utilization, FaaS is cheaper. Real FaaS pricing usually combines a per-request fee with a charge based on memory and duration, but the shape of the tradeoff is the same.

### Design decisions have cost implications

Aisha's two examples:

- **Linux over Windows.** Some developers needed extra time to get up to speed on Linux, "but Linux being free made up for it."
- **Microservices.** They were "more complicated and therefore more expensive" to build, but modifications are "easier and less expensive" to make.

### What the practice questions checked

- Which items add to hosting TCO: equipment, space, licenses, power and cooling, personnel. Market research and advertising don't.
- The two factors behind CSP pricing: economies of scale and cost sharing, not offshore wages.
- Horizontal scaling as the way to pay only for what you use.
- Matching CSP benefits to faster time to market, strategic focus, and customer satisfaction.
- Classifying CAPEX and the leased-facility and fee traps.
- TCO = CAPEX + OPEX, and TCO rises and falls with capacity.
- CAPEX moves in steps while OPEX tracks demand, and declining demand lowers OPEX but not CAPEX.
- Ranking SaaS > FaaS > PaaS > IaaS by CSP responsibility.
- The PaaS-versus-VM-plus-engineer decision.
- FaaS costs more per unit but can be cheaper for underutilized workloads.
- The cost tradeoffs of choosing Linux and microservices.
- Matching TCO, CAPEX, and OPEX to their definitions.

---

## Glossary

- **Availability (CSP benefit):** If a server crashes, a CSP can quickly start a new VM on a different server.
- **Business logic:** The back-end program that "processes data and governs how it flows through the app."
- **Capital expenditures (CAPEX):** "Business investments in fixed assets for long-term use." Examples: buying server machines, building facilities.
- **Cloud, the:** "Data storage and processing centers that are available on-demand for use over the internet."
- **Cloud computing:** "Hosting on remote servers through the internet."
- **Cloud service providers (CSPs):** "Companies that provide cloud computing services." The top three are AWS, Microsoft Azure, and Google Cloud.
- **Containers:** "Isolated environments that can be created for programs running on either physical or virtual machines." Containers on the same machine share a single OS.
- **Database:** The back-end program that "stores data persistently in an organized way for later retrieval."
- **Economies of scale:** Lower per-unit costs from buying and operating at large volume. One of the two main factors that drive CSP prices down.
- **Functions as a Service (FaaS):** "Back-end code is divided into small units called functions that only run when they're needed." Billed only when a function is invoked.
- **Headless:** A server with no monitor, keyboard, or mouse. Administrators reach it over network connections.
- **Horizontal scaling (scaling out):** "Distributing work in manageable chunks to multiple server machines."
- **Hosting:** "Deploying a web app's back end to servers."
- **Infrastructure as a Service (IaaS):** "A customer hosts their back end on VMs that run in the CSP's data center." It has the most customer involvement and control.
- **Kernel:** The part of an OS that interacts with the system hardware.
- **Microkernel:** A kernel that provides the bare minimum and relies on separate programs to flesh out OS capabilities. Less efficient, but easier to build, maintain, and deploy.
- **Microservices architecture:** "The back end is made up of many small programs that each contribute a small portion of the back end's total functionality."
- **Monolithic architecture:** "All the code runs as a single program." By convention, this also covers back ends of only a few major programs, such as web server, business logic, and database.
- **Monolithic kernel:** A kernel that provides all essential OS services. Apps talk to it directly. Linux uses one.
- **Operating expenditures (OPEX):** "Day-to-day expenses that come with running a business." Cloud hosting turns server costs into OPEX.
- **Operating system (OS):** "A program that serves as an intermediary between a device's user apps and hardware."
- **Platform as a Service (PaaS):** "The CSP configures a server with the OS and all the supporting software, and the customer manages individual programs."
- **Responsiveness (CSP benefit):** With global footprints, CSPs can distribute workloads close to customers.
- **Scalability / scalable:** "The ability to easily expand or contract capacity in response to changing demand."
- **Server capacity (types):** Processing (performing calculations), storage (holding data for later retrieval), and networking (moving data between computers).
- **Software as a Service (SaaS):** "The CSP provides a subscription-based web app that they create and manage. The customer configures the app for their specific use."
- **Total cost of ownership (TCO):** "All the expenses associated with purchasing and maintaining a datacenter" (more generally, a capability). TCO = CAPEX + OPEX.
- **Vertical scaling (scaling up):** "Adding processors, storage, and network capacity to an existing server machine."
- **Virtual machine (VM):** "Software that emulates the computing environment of a physical machine." Each VM has its own OS and uses a portion of the server's capacity.
- **Virtualization:** "Creating virtual representations of servers."
- **Web server:** The back-end program that "receives and responds to requests from front ends."
- **Workload:** "Each category of tasks that the back end executes." Basic workloads are database, business logic, and web server.

---

## Where Quantic differs from other sources

- **"Deployment models" versus "service models."** Quantic calls IaaS, PaaS, FaaS, and SaaS *cloud deployment models*. In NIST SP 800-145 and most cloud certifications, these are **service models**. "Deployment models" there means **public, private, hybrid, and community cloud**. Use Quantic's term for the course and the standard terms elsewhere. NIST's original definition also lists only three service models (IaaS, PaaS, SaaS). FaaS, or serverless, came later.
- **What counts as a "monolith."** Quantic counts a back end of web server, business logic, and database as monolithic. Elsewhere, "monolith" usually means a single deployable *application* (one codebase and process for all business logic). A separate database and web server are normal even in monolithic designs, and that three-part layout is usually called a **three-tier architecture**. Quantic acknowledges this when it says few back ends are truly monolithic.
- **Linux "maintained by volunteers."** Linux started as a volunteer project, and community review is real. Today, though, most Linux kernel development is done by engineers paid by companies (Intel, Google, Red Hat, Microsoft, and others). "Free" also applies to the core. Enterprise distributions such as RHEL are sold by subscription, as Quantic notes in passing.
- **Install-base figures and security reasoning.** Quantic's comparison (1.3 billion Windows devices against just over 40 million Linux) reflects *desktop* installations. On servers and in the cloud, Linux is the majority OS, and Android runs on a Linux kernel. The "more targets attract more attackers" and "many eyes" arguments are widely cited but debated. Security outcomes depend heavily on configuration, patching, and exposed services. Treat "Linux is slightly more secure" as the course's answer, not a settled fact.
- **Efficiency and kernel design.** Quantic attributes Linux's efficiency edge to its monolithic kernel and Windows' deficit to its hybrid design. Real-world performance depends on the workload, drivers, and tuning, and Windows' hybrid kernel runs most services in kernel space. Textbooks also usually give microkernels' main advantage as reliability and isolation, while Quantic says "easier to build, maintain, and deploy."
- **VMs "emulate" hardware.** Modern virtualization relies on hardware-assisted execution through a hypervisor, not full instruction-level emulation, so overhead is usually modest.
- **"Containers share a single operating system."** More precisely, they share the host **kernel**. Each container image usually carries its own userland libraries and files. Isolation is therefore weaker than with VMs.
- **Microservices "less likely to crash."** That's true only with deliberate resilience design such as timeouts and circuit breakers. Poorly designed microservices can fail in cascades.
- **Vertical scaling as "adding to an existing machine."** In the cloud, vertical scaling usually means moving to a larger instance type rather than installing hardware.
- **TCO scope.** Quantic defines TCO around datacenters. In general business use, TCO applies to any asset or capability over its full life, including acquisition, operation, and disposal costs.

---

## Further reading

### Cloud computing fundamentals

- [NIST SP 800-145: The NIST Definition of Cloud Computing](https://nvlpubs.nist.gov/nistpubs/legacy/sp/nistspecialpublication800-145.pdf): a short, standard definition of the essential characteristics, service models, and deployment models.
- [AWS: What is Virtualization?](https://aws.amazon.com/what-is/virtualization/): an accessible overview of hypervisors and virtualization from a major CSP.
- [AWS: What is a Virtual Machine?](https://aws.amazon.com/what-is/virtual-machine/): explains VMs, hypervisors, and common uses.
- [Google Cloud: What is a virtual machine?](https://cloud.google.com/learn/what-is-a-virtual-machine): a second CSP's view of VMs, useful for comparison.
- [Microsoft Azure: What is platform as a service (PaaS)?](https://azure.microsoft.com/en-us/resources/cloud-computing-dictionary/what-is-paas): how a major CSP positions PaaS against IaaS and SaaS.

### Server operating systems

- [The Linux Kernel documentation](https://kernel.org/doc/html/v4.13/index.html): official kernel docs (this snapshot is older; kernel.org also hosts the latest version) covering kernel structure, subsystems, and administration.
- [Windows Server documentation (Microsoft Learn)](https://learn.microsoft.com/en-us/windows-server/): the official reference for deploying and administering Windows Server.
- [Windows Server Management documentation](https://learn.microsoft.com/en-us/windows-server/administration/manage-windows-server): practical guidance on managing headless and remote Windows servers.

### Back-end architecture

- [Martin Fowler and James Lewis: Microservices](https://martinfowler.com/articles/microservices.html): the article that defined the term and its characteristics. It's the standard starting point.
- [Martin Fowler: Microservices Guide](https://martinfowler.com/microservices/): a curated hub of articles on when and how to use microservices.
- [Martin Fowler: Monolith First](https://martinfowler.com/bliki/MonolithFirst.html): the case for starting with a monolith, which adds depth to Quantic's "monoliths suit small teams."
- [The Twelve-Factor App](https://12factor.net/): long-lived principles for building cloud-friendly, horizontally scalable services.

### Containers and orchestration

- [Docker: What is a container?](https://docs.docker.com/get-started/docker-concepts/the-basics/what-is-a-container/): official hands-on introduction to containers and images.
- [Docker workshop](https://docs.docker.com/get-started/workshop/): a guided exercise that builds, runs, and shares a containerized app.
- [namespaces(7) Linux manual page](https://man7.org/linux/man-pages/man7/namespaces.7.html): the kernel feature that makes container isolation possible.
- [Kubernetes Overview](https://kubernetes.io/docs/concepts/overview/): what an orchestrator does (scheduling, self-healing, scaling) and why containers need one at scale.
- [Kubernetes Documentation](https://kubernetes.io/docs/home/): full official documentation for going deeper.

### Serverless (FaaS)

- [What is AWS Lambda?](https://docs.aws.amazon.com/lambda/latest/dg/welcome.html): official introduction to the most widely used FaaS platform, its execution model, and its use cases.

### Cloud economics and operations

- [AWS Well-Architected Framework: Cost Optimization Pillar](https://docs.aws.amazon.com/wellarchitected/latest/cost-optimization-pillar/welcome.html): practical guidance on paying only for what you use, right-sizing, and choosing managed services.
- [Google SRE books](https://sre.google/books/): free online books on running reliable, scalable production systems, covering availability, load balancing, and capacity planning.

---

*Generated 2026-11-30 by `summarize.py` with claude-opus-5-5 from 8 ungraded lessons and Quantic's course PDFs. Quoted definitions are Quantic's; blockquotes marked Beyond the course are not.*
