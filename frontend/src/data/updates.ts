export interface Update {
  id: number
  date: string // ISO date string (YYYY-MM-DD)
  title?: string
  content: string // Markdown content
  type?: string // Any one-word description (e.g., 'status', 'alert', 'update', 'insight', 'announcement', etc.)
}

export const updates: Update[] = [
  {
    id: 1,
    date: '2025-11-21',
    title: 'Updates',
    content: `This is where I'll post status updates, site-down alerts, and relevant musings about the project.

You can expect updates about:
- System status and maintenance
- New features and improvements
- Interesting findings from the data
- Thoughts on legislative transparency

Stay tuned!`,
    type: 'update'
  },
  {
    id: 2,
    date: '2025-11-21',
    title: 'Improvements to Reported-Out and Hearing Announcement Detection',
    content: `I've noticed that the algorithm seems to get tripped up by bills with more complex histories, such as [H.56](https://malegislature.gov/Bills/194/H56). I aim to evaluate each bill within the window it was handled by a committee, so it's important to correctly attribute each window to the correct committee.

The complexity comes from the fact that, while the writing used to communicate reported-out status and hearings _tends_ to be generally consistent, it's not actually standardized. There are a few common ways they tend to get typed, but it's a balancing act between correctly identifying the action without being so broad so as to accept false positives. That, and since we're evaluating user-facing announcements (rather than confirmed calendar dates), we can use legislative calendars to _help_ verify results, but the goal is to evaluate what the public actually sees, not what’s buried in backend data. Citizens interface with the legislature through these announcements, not APIs and URL hints.

I'm working on a smarter system which makes a few improvements to the existing algorithm:
- Automatically discard rows for which the branch does not match the committee the bill was handled by.
- Leverage bill hearing lists to help verify the intended hearing announcement date.
- Reject rows which are procedurally impossible or illogical.
- Recalculate the notice gap based on the latest rescheduling of a hearing.

I am pursuing these improvements out of a commitment to transparency and accuracy, but note that this does only affect a small subset of bills, the logic is applied evenly to all committees, and it rarely changes a bill’s overall compliance outcome by itself. And, frankly, if it's difficult for an automated tool to analyze a bill, it's not much easier for citizens, which is the exact problem this project aims to shine a spotlight on.`,
    type: 'alert'
  },
  {
    id: 3,
    date: '2025-11-22',
    title: 'Update on Report-Outs and Hearing Announcements',
    content: `I worked on the reported-out and hearing announcement detection algorithms, ran tests, and landed on a system I'm happier with for today's report. In short, the old system evaluated compliance partially based on what it discovered had happened, rather than adhering solely to what was actually announced. While this technically aligned with real-life events as they transpired, it was not a good marker of the story the bill pages told, and could result in situations where the final compliance calculation didn't match what you would actually see in the public record. By using one unified public dataset, the tool shifts away from being a procedural monitor and closer toward its intended purpose as a transparency and compliance tracker.
    
This is the most brittle part of the algorithm due to the constraints, so I'll be on the lookout for further tweaks that need to be made, and will communicate any changes here and in the [changelog](https://beaconhilltracker.org/about). As always, I encourage users to confirm their findings on a bill-by-bill basis using the official Legislature website. The dashboard makes a best-effort attempt to aggregate relevant documentation and grade all committees fairly according to a common ruleset, but it doesn't replace primary sources.`,
  type: 'update',
  },
  {
    id: 4,
    date: '2025-11-29',
    title: 'What have we learned so far?',
    content: `As the Beacon Hill Compliance Tracker settles into regular daily updates, having run for a few consecutive weeks now, I've taken some time to look at what the first few weeks of data reveal about the structure of legislative transparency in Massachusetts.

In numbers:
- Total compliance for all bills hovers around **60-67%**, with the number of fully-compliant bills hovering closer to **11-12%**. New bills can raise provisional compliance, while large numbers of bills crossing a common deadline at once without necessary documentation can quickly sink it.
- The number-one most consistently missing piece of evidence is **vote records**, with 2,191 bills currently non-compliant in this regard---more than a quarter of all bills.
- Committees announced hearings too soon in advance of (or, sometimes, after) a hearing 2,063 times, or **23.7%** of the time.

One emerging theme is that procedural transparency varies more in the documentation layer than in the underlying legislative mechanics. Hearing notices, summaries, and committee actions generally have broadly recognizable patterns when zooming out, but the phrasing, placement, and timing of these postings are not standardized across all committees. This means that two bills handled on the same day, given the same compliant treatment, can look _very_ different to the public simply because of how and where the information was presented.

This early observation reinforces the purpose of this tool: to make the public-facing legislative record easier to interpret. The BHCT doesn't replace official sources, but it does massively shortcut the process of finding and tracking the progress indicators of a bill.

Over the next few weeks, I'll be exploring some ideas unlocked by the opportunities presented by this tool:
- Weekly and monthly trend analysis, in addition to the existing daily analysis
- More ways to export data types for various analytical and research purposes
- Deep dives into questions like "how are bill summaries structured from committee to committee?" and "what information is lost from bills with absent vote tallies?"

As always, anyone with insight into legislative record-keeping or experience with government datasets is welcome to reach out with questions, concerns, or collaborations. Transparency is a collective effort!`,
  type: 'announcement',
  },
  {
    id: 5,
    date: '2025-12-01',
    title: 'Key Insights from Missing Votes',
    content: `I’ve published a short data brief examining patterns in missing committee vote postings across the 194th General Court. Using descriptive clustering and subject-area comparisons, the report highlights structural documentation gaps visible in public bill records. The findings are preliminary but offer a useful baseline for understanding how vote posting varies by committee and bill type.

[Read the report here (PDF)](/documents/missing_votes.pdf)`,
    type: 'insight',
  },
  {
    id: 6,
    date: '2025-12-02',
    title: 'Legislative Transparency Briefs (Winter Series)',
    content: `As the Legislature enters its year-end lull, a period when formal sessions pause and committee activity slows until early January, the public record offers an opportunity to step back and evaluate broader patterns in procedural transparency.

To support that reflection, the Beacon Hill Compliance Tracker is releasing a series of short analytical briefs over the coming weeks. Each brief examines a different structural aspect of publicly posted committee documentation, such as notice timeliness, summary availability, vote posting rates, and report-out practices.

These analyses are descriptive only and rely exclusively on information visible on bill pages and committee records. They are intended to provide context during a quieter period in the legislative calendar and to help inform ongoing discussions around transparency and public access to legislative information.`,
    type: 'announcement',
  },
  {
    id: 7,
    date: '2025-12-03',
    title: 'Coming Soon: Virtual Bill History Reconstruction Engine',
    content:`With the Legislature in a quieter period, I took the opportunity to conduct a full assessment of the Tracker’s report-out deadline logic. The existing system, while applied consistently and fairly, was designed to look for a small set of expected events on each bill page. That approach works for most bills, but testing showed that bills with more complex histories could occasionally be misinterpreted. In some cases, the logic stopped once it found a matching action, even if the bill’s history continued, or later actions should have overridden earlier ones.

It’s the difference between scanning a book for a few keywords versus reading the whole chapter to understand the plot. Both can get you in the right neighborhood, but only the second reliably captures the full sequence of events in the order they happened.

To address this, I adopted the same methodology that has made the document-detection pipeline successful:
**Build a robust, extensible, plugin-based timeline engine, and make the ruleset responsible only for interpreting its output.**

The new system reconstructs each bill’s full action timeline from the public record, then applies the relevant deadlines and reporting rules to that sequence. This allows the Tracker to:
- Handle referrals, re-referrals, rescheduled hearings, and overrides more accurately
- Avoid premature stopping points
- Treat every committee (and every bill) fairly, including those with irregular or multi-stage histories

Importantly, the timeline engine is designed to grow. New action types, phrasing patterns, and shorthand can be added incrementally without altering the core logic. This mirrors how the document finder works: stable core foundation, extensible methods of discovery.

As with previous improvements, this affects only a small subset of bills, but it advances the Tracker’s long-term goal: to offer a clear, rules-based approximation of committee transparency using only what appears in the public record. Complex cases remain rare, but the system will handle them with greater consistency and fidelity.

I am currently in the testing phase, but results are promising. When done, I plan to release a report detailing any changes in output, as well as the implications of these changes. You can expect this to land in the next week or two.

Any additional enhancements will continue to be documented in the [changelog](https://beaconhilltracker.org/about) and explained here as they develop.`,
    type: 'update',
  },
  {
    id: 8,
    date: '2025-12-04',
    title: 'Upcoming Changes to Implicit Report-Out Classification',
    content: `Since its launch, the Tracker has used a "benefit of the doubt" rule for bills where votes were posted but the official bill history didn’t show a clear reported-out entry. In those cases, the presence of a vote was treated as evidence that the committee had taken action, and the bill was counted as meeting the report-out deadline, a concession by the Tracker so as to not penalize committees for the limitations of the tools used to evalaute them.

As the timeline engine has improved, I can now often recover the actual date of that committee action from the vote record itself. In a future update, when a date is available, either from the bill history or from the vote record, the Tracker will compare that date to the committee’s deadline and mark the bill compliant or non-compliant accordingly.

The "benefit of the doubt" will only apply in the cases where a vote exists but no usable date can be found anywhere. In those situations, the Tracker will still credit the committee for posting votes and reporting out.

This change has the potential to reclassify instances where late actions were previously being "rescued" by the gimme-rule as "Non-Compliant", but it should provide a more accurate picture of how often committees are not only acting, but acting on time.

As always, you will see this reflected in the [changelog](https://beaconhilltracker.org/about) when it lands, accompanied by an acknowlegement in Updates.`,
    type: 'announcement',
  },
  {
    id: 9,
    date: '2025-12-05',
    title: 'Timeline Engine Now Online: Reclassifications Explained',
    content: `## Intro
Today, I’m rolling out the promised update to the Tracker’s underlying timeline engine. This represents the most complicated piece of the model by far, but it’s well worth the effort, as compliance is heavily dictated by timelines. This change improves the tracking of a bill as it passes through different committees.

## Why It Was Needed
Hearing dates, announcements, and report-out dates are all major compliance factors. However, modeling a timeline from non-standardized input text is difficult, compounded by the fact that multiple committees could handle a bill, necessitating proper scoping. The old way required grabbing all relevant keywords, then trying to discard the irrelevant data; however, it became tricky determining how to automatically know what was irrelevant. This new system creates a timeline, which makes chronological ordering a viable path to solving this issue. Now, all bills are not only treated consistently, but also much more accurately with respect to what the public sees.

## How It Works
Before this change, I was looking for keywords to figure out what a committee did with a bill. This worked **most** of the time, but fell apart when bills had non-standard actions, such as [H.4229](https://malegislature.gov/Bills/194/H4229), which in one action: reports, refers, reports out again, and refers again, with two committees named. Since the old way was just looking for keywords, it would get tripped up by this and fail to properly recognize these actions.
The new way uses a "node" system. In short, I created an action-based model of what can actually happen to a bill. Next, I tied key phrases to each action. Then, I build a virtual timeline. Whenever I need to figure out what a committee did with a bill, I narrow the timeline to the committee’s tenure window.
It’s not perfect; it still relies on an inconsistent, human-driven, sometimes incomplete data source. That said, it creates a significantly improved model of what’s presented to the public.

## Impact on Compliance Statistics
If you visit every day, perhaps you noticed that this change resulted in, approximately, a 3-4% drop in global compliance. In short, this is because the tool no longer gets tricked by compliant windows within a bill’s overall history; if one committee is compliant, it no longer has the possibility to trick later analyses.
Here is a [graph](https://i.imgur.com/J1UalBc.png) showing the compliance drop for affected committees. Some are unaffected, and most are only slightly affected. The outlier is the Joint Committee on Agriculture and Fisheries, which dropped due to the fact that the new system differentiates between “Agriculture” (J38) and “Agriculture and Fisheries” (J45).
Here are some examples of reclassified bills which were previously compliant but are now considered non-compliant due to timeline rules:
-	[H.101](https://malegislature.gov/Bills/194/H101)
-	[H.82](https://malegislature.gov/Bills/194/H82)
-	[H.1525](https://malegislature.gov/Bills/194/H1525)

As you can see from the timelines, these were reported out past the deadline, which can now be accurately calculated based on proper committee tenure windows.
**Note: This change reflects an improvement in modeling, not a change in committee behavior.**

## What This Means Going Forward
This is a one-time foundational correction, not an ongoing or recurring volatility issue. Keeping an accurate timeline is crucial for compliance calculations, yet the code to properly parse and model it is more complicated than any other component of the entire project. The new timeline engine provides a stable base for incremental improvements, so while the possibility to catch unique phrases in odd edge cases is on the table, large-scale reclassifications are highly unlikely at this stage.
The goal remains the same: to offer a clear, fair, and transparent approximation of the publicly observable legislative process.`,
    type: 'update',
  },
  {
    id: 10,
    date: '2025-12-07',
    title: 'How Massachusetts Committees Perform on Process and Transparency',
    content: `Until now, committee workflows in the Massachsuetts Legislature have been difficult to quantify. Hearing notices, reschedules, report-out timing, and documentation for summaries and votes posting all vary widely, and the patterns were largely invisible. This analysis introduces the first statewide baseline: a data-driven map of process and transparency compliance across the 194th General Court. It highlights structural trends which provide insight into how committees manage deadlines and documentation.


[Read the report here (PDF)](/documents/typology_matrix.pdf)`,
    type: 'insight',
  },
  {
    id: 11,
    date: '2025-12-14',
    title: 'The Effect of the New Joint Rules on Average Hearing Notice',
    content: `This brief examines how hearing notice changed after the June 26 update to the Legislature's posting rules. By comparing all committee hearings before and after the rule change, the analysis shows how often hearings received at least 10 days' notice and how committee practices shifted across the session. The goal is to give a clear, data-driven model of how the new rule affected public access.


[Read the report here (PDF)](/documents/hearing_analysis.pdf)`,
    type: 'insight',
  },
  {
    id: 12,
    date: '2025-12-21',
    title: 'How Committee Workflows Shape Transparency Outcomes',
    content: `In this report, committee workflows are cross-compared via metrics such as: the number of bills handled, average advance hearing notice, average post-hearing report-out timing, and documentation posting rate. This provides a high-level profile for each committee, showing how differences in workloads and workflows can lead to varying transparency outcomes for the public.

[Read the report here (PDF)](/documents/workflow_heatmap.pdf)`,
    type: 'insight',
  },
  {
    id: 13,
    date: '2025-12-26',
    title: 'Senate Referral-Based Deadline Anchoring',
    content: `## Update
Over the past few days, an update to the Tracker resulted in a substantial increase in detected report-out violations, producing a notable downward shift in the overall compliance percentage, primarily reflassifying select Senate-origin bills in Joint committees from _Provisional_ to _Non-Compliant_.

## Why Compliance Dropped
This update reflects the recognition of a deadline that elapsed on December 3, 2025, when Senate-origin bills in Joint committees were required to report out under Joint Rule 10.

For Senate-origin bills in Joint committees, the report-out clock begins when a bill is _referred_ to the committee. For House bills, the clock begins after a bill is presented at a _hearing_. The Legislature’s website makes hearing timelines relatively easy to track, while referral custody timelines are substantially harder to reconstruct from published action text.

Recent programming improvements made it possible to track referral tenure windows with sufficient confidence. As a result, the effects of the December 3rd deadline are now accurately reflected in the model.

## Supporting Data
The largest committee-level shifts following this update occurred in:
1. **Joint Committee on Emergency Preparedness and Management:** -60.0%
2. **Joint Committee on Tourism, Arts, and Cultural Development:** -37.9%
3. **Joint Committee on Mental Health, Substance Use and Recovery:** -31.5%

Some bills, such as [S.540](https://malegislature.gov/Bills/194/S540), were referred to a Joint committee before October 1st, meaning they needed to be reported out by December 3rd. Since this bill was not reported out, it is now considered _Non-Compliant_.

Others, such as [S.539](https://malegislature.gov/Bills/194/S539), were referred to a Joint committee before October 1st and reported-out after December 3rd, past the deadline. This too is considered _Non-Compliant_.

## Looking Forward
Senate-origin bills in Joint committees remain structurally harder to model than House bills, as referral custody windows must be inferred from legislative action text rather than anchored to published hearing schedules with multiple secondary confirmations.

I am continuing to spot-check affected cases to ensure referral boundaries and committee actions are being applied reasonably, consistently, and as accurately as possible.

As always, the aim of the Tracker is to improve fidelity to the public record and published rules. It does not evaluate or interpret committee behavior, and the Massachusetts Legislature’s website remains the authoritative source for all bill data.`,
    type: 'update'
  },
  {
    id: 14,
    date: '2026-01-18',
    title: 'A Brief Update on Ongoing Work',
    content: `It's been a little while since the last update, so I wanted to share a quick note on what I've been working on behind the scenes.

The systems which locate and review documents are 99.9% stable, with just a few tweaks here and there to handle edge cases as needed. This typically only happens if a single document sits slightly outside the usual detection patterns. Still, because some users use this tool to track individual bills, I think it's important to ensure all documents are found as reliably as possible, even when challenging.

I've also been monitoring how the timeline code handles deadlines as they happen. From December until March, there are a number of key dates that affect compliance, so I've been making sure the system is prepared to handle them all correctly. So far, everything is looking good, but I'm continuing to keep an eye on things.

As always, thank you for your interest and support. All changes to the algorithm are documented in the [changelog](https://beaconhilltracker.org/about), and I'll continue to post updates here as significant developments occur. If you have feedback, questions, suggestions, or edge cases you'd like me to consider, please don't hesitate to [reach out!](https://beaconhilltracker.org/contact)`,
    type: 'announcement',
  },
  {
    id: 15,
    date: '2026-02-10',
    title: 'Presenting: Beacon Hill Stipends',
    content: `
I'm happy to announce a companion project to the Tracker: [Beacon Hill Stipends](https://beaconhillstipends.org/).

Beacon Hill Stipends reveals how much each Massachusetts legislator earns--and why. The tool breaks down every component of legislative compensation, from base salary to leadership stipends, with full statutory provenance.

The tool works by creating a statute-based model as dictated by Mass. Const. amend. Art. CXVIII and Mass. Gen. Laws ch. 3, §§ 9B–9C. I manually verified each legislator against CTHRU payroll data to ensure accuracy within a small margin of error (mostly due to rounding).

You can search by name, sort by pay amount, chamber, or party. The site shows which leadership and committee roles pay stipends, which are discarded by law, and how much each pays. It's interactive--click any salary component to see where in statute that amount is defined. Export the data for your own projects using the "📋" button.

What you can do with Beacon Hill Stipends:
- See how much your legislator earns in base pay, leadership stipends, and travel allowances
- Compare compensation across the Legislature by party, chamber, district, or role
- Cross-reference pay with performance using Tracker compliance data to see if extra pay correlates with better transparency

I'll continue to maintain the Tracker and provide regular updates. Beacon Hill Stipends is another tool in the toolbox, fueling additional insights as part of the larger transparency and accountability project.

As always, remember that the Stipends site and the Tracker are models, not authoritative sources. They complement--but do not replace--official Legislature sources.

Explore legislative compensation at [beaconhillstipends.org](https://beaconhillstipends.org/).`,
    type: 'announcement',
  },
  {
    id: 16,
    date: '2026-02-11',
    title: 'Anatomy of Non-Compliance, #1: The Black Box',
    content: `
This data brief examines how workflow patterns in the Joint Committee on Municipalities and Regional Government lead to an opaque "legislative black box"; hearings are regularly announced day-of as "written testimony only" in violation of the 10 days' notice requirement set out by the Joint Rules, and many bills--including hot-button MBTA acts--are never reported out, causing bills to quietly die without any public formal record of resolution.

This report marks the start of a series which will draw upon the insights of the Tracker to analyze specific committee patterns, identify gaps in transparency, and highlight the effect it has on everyday citizens.

[Read the report here (PDF)](/documents/noncompliance_anatomy_1.pdf)`,
    type: 'insight'
  },
  {
    id: 17,
    date: '2026-02-12',
    title: 'Anatomy of Non-Compliance, #2: Deadline Drift',
    content: `
The intent of rules is undermined when flexibility is the default.

Today's data brief explores the non-compliance patterns of the Joint Committee on Telecommunications, Utilities and Energy--a committee which the Tracker has found misses reporting deadlines and documentation requirements 100% of the time. In many cases, extension authority places the deadline well past the normally-allowed 90-day deadline set by the House Rules, demonstrating how systematic flexibility erodes the impact of transparency reforms.

[Read the report here (PDF)](/documents/noncompliance_anatomy_2.pdf)`,
    type: 'insight'
  },
  {
    id: 18,
    date: '2026-02-17',
    title: 'Anatomy of Non-Compliance, #3: Systemic Non-Compliance',
    content: `
Rules only matter when they're actually followed.

Today's report studies the Joint Committee on Economic Development and Emerging Technologies, one of only a few committees the Tracker claims a 0.00% compliance track record for. Bills in this committee tend to slip deadlines and lack votes, making it difficult for constituents to follow the outcomes of important bills relating to AI, gaming, gambling, and more.

[Read the report here (PDF)](/documents/noncompliance_anatomy_3.pdf)`,
    type: 'insight'
  },
  {
    id: 19,
    date: '2026-02-22',
    title: 'Anatomy of Non-Compliance, #4: Justice Delayed',
    content: `
When deadlines are systematically ignored, transparency becomes accidental.

This latest report on the Judiciary explores how various ways of missing deadlines set by the Joint Rules can cascade into other failure types. Bills are routinely acted upon late, stalled forever, or delayed repeatedly. Predictability is nigh impossible for everyday citizens when action is only ever decided on opaque internal timelines.

[Read the report here (PDF)](/documents/noncompliance_anatomy_4.pdf)`,
    type: 'insight'
  },
  {
    id: 20,
    date: '2026-03-03',
    title: 'Brief Interruption in Daily Updates',
    content: `The computer I use to run the Tracker is currently experiencing some hardware issues, which is causing a brief interruption in daily updates. I'm working on resolving the issue as quickly as possible, but in the meantime, there may be a delay in the usual daily data refresh.

I'll post an update here once the issue is resolved and daily updates are back on track.`,
    type: 'alert'
  },
  {
    id: 21,
    date: '2026-03-06',
    title: 'Daily Updates Resumed',
    content: `The hardware issue that caused the interruption in daily updates has been resolved, and the Tracker is back to its regular update schedule. Daily data refreshes will now occur as usual, providing up-to-date information on legislative compliance.`,
    type: 'alert'
  },
  {
    id: 22,
    date: '2026-03-24',
    title: 'Chair Independence Analysis: 20k votes, 87% alignment',
    content: `In this analysis, I examined over 20,000 recorded individual legislator votes in committees across the 194th General Court to assess legislators' independence from party leadership. By comparing each chair's votes to the majority position of their party, I found that, on average, chairs aligned with their party's majority position 87% of the time. This suggests a high level of party cohesion among committee chairs, with only a small percentage of votes deviating from the party line.

[Read the full analysis here (HTML)](/documents/chair_independence_analysis.html)`,
    type: 'insight',
  },
  {
    id: 23,
    date: '2026-04-17',
    title: 'Rules Reform Forum Slide Deck',
    content: `Today, I presented the Tracker's findings and insights at the [PDM Rules Reform Forum](https://www.progressivedemsofmass.org/forums/). The presentation covered key compliance trends, committee performance profiles, and the implications for legislative transparency reform. The slide deck is now available for download.
    
You can find it [here (PDF)](/documents/assessing_joint_committee_rules_reform.pdf).`,
    type: 'announcement',
  },
  {
    id: 24,
    date: '2026-04-22',
    title: 'Bill Search Improvements',
    content: `Thanks to feedback from users, I made some minor improvements to the bill search filter to make it easier to find specific bills.

- Bills will render whether you include the period in the bill ID or not (e.g. "H.1234" vs. "H1234").
- The search is now case-insensitive, so you can type "An Act to..." or "an act to..." to find bills you're looking for (or "aN aCt To..." ... but why would you?).
- I added a short delay to the search input to prevent it from firing too rapidly as you type, which should make it more responsive and less likely to cause performance issues on slower devices.

This change is a result of [feedback](/contact) from users, so if you have any suggestions for improvements or features you'd like to see, please don't hesitate to reach out! This project improves when users reach out to tell me how to better serve their use cases.
`,
    type: `update`,
  },
  {
    id: 25,
    date: '2026-05-07',
    title: 'How Often Do Bills Time Out?',
    content: `As seen on [the Boston Globe this week](https://www.bostonglobe.com/2026/05/05/metro/legislature-transparency-loophole-committee-votes/), over 700 bills at the time of [this snapshot](/documents/hr27_timeout_analysis.html) -- and over 800 as of today -- have "timed out" under the House Rules, meaning they were not reported out of committee within 90 days of their hearing, and as such, were sent to study without a recorded vote. This is a significant transparency gap, as it means that for these bills, there is no public record of whether they were approved or rejected by the committee, and they effectively die without any formal resolution.
    
This analysis was completed by analyzing the full corpus of bill data to find unique instances of bills with the telltale _"Accompanied a study order, see Hxxxx (under House Rule 27)"_ text in their history, then confirming they had no recorded vote discovered by the Tracker, and manually spot-checking dozens of instances for human-in-the-loop verification.
    
The findings of this report show that the House Rules' 'time out' provision is producing a systemic effect: bills that are not actively advanced are sent to study without a recorded vote, bypassing the transparency goals of the new Joint Rules. In practice, the provision functions as an alternative path that allows bills to die without public documentation of committee members' positions — the same outcome the Joint Rules were designed to prevent.

_Edited May 14, 2026: Revised language to align the findings of the Tracker more closely with the content of the report._

[Read the full analysis here (HTML)](/documents/hr27_timeout_analysis.html)`,
    type: 'insight',
  },
  {
    id: 26,
    date: '2026-05-08',
    title: 'Complete Methodology Report Released',
    content: `Today, [I released a comprehensive report](https://github.com/arbowl/beacon-hill-compliance-tracker/blob/main/METHODOLOGY.md) detailing the methodology behind the Tracker's data collection, processing, and analysis. This report covers the algorithms used to detect hearings, report-outs, vote postings, and other key events in the legislative process, as well as the rules applied to determine compliance with transparency requirements.

The report has two main parts: a high-level plain-English description of how the tool works, as well as an auditable technical deep-dive into the specific algorithms used (and why).

The goal of this report is to provide full transparency into how the Tracker operates, so that users can understand the basis for its findings and have confidence in its accuracy. It also serves as a resource for anyone interested in building similar tools or analyzing legislative data.

[Read the full methodology report here (Markdown)](https://github.com/arbowl/beacon-hill-compliance-tracker/blob/main/METHODOLOGY.md)`,
    type: 'announcement',
  },
  {
    id: 27,
    date: '2026-07-26',
    title: 'State of the Project as Formal Sessions Adjourn',
    content: `As the Massachusetts Legislature enters the final days of formal lawmaking, the Beacon Hill Compliance Tracker now has a nearly complete dataset for the session. That has prompted renewed interest from legislators, reporters, and advocates reviewing the aggregate findings. I wanted to take a moment to provide a brief update on what's happening, where I'll be focusing, and what to expect next.

## Ongoing Work
Since the last update, where I disclosed the full civic and technical methodology of the Tracker, I've engaged with members of the Legislature and their staff to discuss the findings. In one instance, a committee chair flagged several edge cases where the Tracker failed to correctly categorize a bill; following my usual process, I:

- Identified and corrected the source of the bug
- Added a new self-test to the existing suite to ensure future versions always catch such cases
- Documented the change and the expected directional compliance delta in the changelog on the [About](/about) page

As always, my goal is a good-faith effort to achieve maximum accuracy, and reports such as this are highly appreciated. You can submit feedback [here](/contact).

## An Observation
These conversations have also surfaced a pattern: there appears to be a systematic lag between when the Legislature actually performs an action versus when it gets posted to the website, as well as technical limitations of where and what can be posted on a given page. This is interesting to me because it is a possible explanation from the other side of the process that could materially affect a committee's mental model of their compliance with the rules compared to the visible public record. It's still a gap, and still worth measuring, but it was an interesting angle I hadn't considered.

## A Comment on Accuracy
As always, I want to reiterate is that the Tracker is not an authoritative source; if it marks a bill as non-compliant in a committee because it is missing a document, that doesn't mean the document doesn't exist; it means an exhaustive search of expected locations did not find it. However, I will underscore my [methodology](https://github.com/arbowl/beacon-hill-compliance-tracker/blob/main/METHODOLOGY.md). My documentation is extensive, my improvement process is robust, and my algorithms are tuned to this specific legislature's workflows. The alternative to the Tracker is not a more accurate number; it is no number at all. And as long as that's true, I will aim to provide the most accurate number technologically possible.

## Closing Thoughts
The Tracker will continue working, though you can likely expect smaller day-to-day variations in the numbers. I maintain a full local backup of the session from each scan (votes, summaries, and bill histories), so the Tracker can continue to process data on the full set.

This project has improved substantially over time through feedback from legislators, staff, reporters, advocates, and members of the public. I hope that collaboration continues, and I remain committed to making the Tracker as accurate and transparent as possible.

\- Drew`,
    type: 'update',
  },
  {
    id: 28,
    date: '2026-08-30',
    title: 'Compliance with the Joint Rules: A First Measurement',
    content: `When the Joint Rules were first adopted in 2025, the office of Senator Spilka posted a [fact sheet](https://karenspilka.com/updates/factsheet-jointrules) on her website stating "At the end of the two-year session, the Joint Committee on Rules will conduct a comprehensive review of the joint rules. As part of the review, it will conduct a public hearing and solicit testimony from the public and other interested parties."

Now that formal sessions have ended, I wrote a [retrospective](/documents/compliance_with_the_joint_rules.pdf) detailing my experience so far -- what I learned, what I found, and what I think the takeaways are.

Read the report [here](/documents/compliance_with_the_joint_rules.pdf).`,
    type: `insight`,
  }
]



