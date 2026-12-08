import type { PrLocaleContent } from "./nodesecure-pr-content";

// English story content for the NodeSecure pull requests.
// Every fact is taken from the documented PR study: the PR body, the linked
// issue, the review comments and the final merged diff of each pull request.

export const enContent: PrLocaleContent = {
  cards: {
    452: {
      title: "Localhost and private IPs passed as safe URLs",
      outcome: "Local addresses now raise the existing shady-link warning at Information severity.",
    },
    456: {
      title: "One strictness for both ecosystem scans and local audits",
      outcome: "AstAnalyser gained a conservative/aggressive sensitivity option, conservative by default.",
    },
    462: {
      title: "Probes could validate in several ways but run only one main handler",
      outcome: "Probes can now declare named main handlers, selected per node with a safe default.",
    },
    467: {
      title: "process.env was only flagged when paired with JSON.stringify",
      outcome: "A named handler now catches direct process.env access in aggressive mode.",
    },
    468: {
      title: "Email addresses inside string literals went uncollected",
      outcome: "isLiteral collects emails through CollectableSet, behind a registry check that skips the regex cost when unused.",
    },
    496: {
      title: "No performance baseline existed for the AST analyser",
      outcome: "A mitata benchmark suite now classifies the project's examples by size and tracks analysis performance.",
    },
    517: {
      title: "js-x-ray warning texts existed only in English and French",
      outcome: "Arabic and Turkish language files added with the full 23-key warning set.",
    },
    516: {
      title: "Math.random() use in code was never flagged",
      outcome: "An optional insecure-random probe now traces Math.random through reassignments, off by default.",
    },
    512: {
      title: "Prototype pollution through __proto__ had no detection",
      outcome: "A default probe now flags __proto__ access and reports the full member path, such as a.b.__proto__.",
    },
    618: {
      title: "Slow package extraction inside scans was invisible",
      outcome: "pacote.extract now runs through an injected PacoteProvider that records each extraction in the StatsCollector under the package spec.",
    },
    622: {
      title: "Setting the i18n language did not activate it",
      outcome: "setLocalLang gained a force option that sets and activates the language in one call.",
    },
    627: {
      title: "The scanner i18n package spoke only English and French",
      outcome: "Arabic and Turkish registered as full languages, with registry, type and tests aligned.",
    },
    624: {
      title: "A string-form repository field broke payload comparison",
      outcome: "A dedicated compareRepositories function now handles both repository forms, and the FIXME that documented the gap is gone.",
    },
    631: {
      title: "The CLI section of the i18n page stayed hidden on first load",
      outcome: "The initial active tab state was fixed in both the template and its generated page.",
    },
    659: {
      title: "The CLI interface had no Arabic or Turkish files",
      outcome: "Two complete 239-line language files now cover the whole CLI key tree.",
    },
    767: {
      title: "The CLI started before anyone checked the Node.js version",
      outcome: "A lightweight ESM wrapper now checks the version against package.json engines before the CLI loads.",
    },
  },

  spokes: {
    "pr-452": {
      title: "When localhost counts as safe: teaching js-x-ray to flag local addresses",
      metaTitle: "Flagging Localhost and Private IPs in js-x-ray | Hamed Mohamed",
      metaDescription:
        "How Hamed Mohamed made NodeSecure js-x-ray flag localhost and private IP URLs with the existing shady-link warning at Information severity, in his first merged pull request to the project.",
      tldr: "Hamed Mohamed contributed a change to NodeSecure js-x-ray, merged as PR #452 on 12 January 2026, that makes local addresses and localhost raise the existing shady-link warning at Information severity. Before the change, the ShadyURL check returned safe for every private IP; after it, the check returns a result object that carries whether the address is local, so the calling probe can pick the right severity.",
      changed:
        "ShadyURL.isSafe now returns a ShadyURLResult object ({ safe, isLocalAddress? }) instead of a boolean; localhost is checked first and private ranges are classified with ipaddr.js range().",
      sections: {
        problem: [
          "The ShadyURL class in js-x-ray treated every URL whose hostname was a private IP address as safe. The code returned early with true whenever its private-IP check passed, and the existing tests confirmed that 127.0.0.1, 10.0.0.1, 192.168.1.1, 172.16.0.1 and [::1] all passed as safe. For a security scanner, that is the wrong default: a URL pointing at a local address is exactly the shape of server-side request forgery and internal-network probing.",
          "Issue #449, opened by maintainer fraxken, asked for the opposite behaviour in plain words: IPs and localhost should trigger a shady warning with Information severity. This was also my first pull request to the project, a fact I stated in the PR itself.",
        ],
        role: [
          "I authored the pull request end to end: the ShadyURL change, the severity wiring in the calling isLiteral probe, the rewritten tests and the changeset. fraxken reviewed it and set the design boundary that shaped the final version: reuse the existing warning, do not invent a new one.",
        ],
        constraints: [
          "The fix had to stay inside the existing warning system. The maintainer's requirement was explicit: the distinction between a local address and a public one is carried by severity, not by a new warning type.",
          "Existing behaviour for public URLs could not change, and the diff had to stay scoped to this issue. Two review rounds turned on edits the maintainer judged unrelated to the PR.",
        ],
        approach: [
          "The return type of the check changed from a boolean to a ShadyURLResult object with safe and an optional isLocalAddress. The calling probe, isLiteral, reads that flag when it creates the warning: generateWarning(\"shady-link\", { severity: result.isLocalAddress ? \"Information\" : \"Warning\" }). One warning type, two severities, and the caller decides with data instead of guessing.",
          "The localhost check runs first, before the IP check. It records the hostname in the CollectableSetRegistry and returns immediately with { safe: false, isLocalAddress: true }. Private ranges are classified with the ipaddr.js range() method: the library names its ranges (loopback, private, reserved), and anything that does not come back as unicast counts as local or private.",
          "One real bug surfaced along the way: URL objects keep the square brackets on IPv6 hostnames like [::1], and ipaddr.js then fails to parse them. The final code strips the brackets in a cleanHostname step before validation, and passes the cleaned name both to the check and to the registry.",
          "The rejected alternative was my own first design: a brand new shady-url warning type, with its own documentation page and warnings entry. fraxken rejected it in review, writing that by throwing a shady-url warning in the issue he wanted shady-link, not a new warning that achieves the same purpose. The merged code contains no shady-url type at all.",
        ],
        review: [
          "The review was exacting, and it is the most instructive part of this PR. The maintainer objected to renaming the private-IP method (isPrivateIPAddress was a fine name for the purpose of the method), to a wrapper I had placed around getResult (a useless wrapper; why rename the original function in the first place?), and twice to branch restructuring that reached beyond the issue, including one line he marked as not correlated with this PR.",
          "He also caught tests that had been deleted during my rewrite and asked why, and an Arabic comment that had slipped into an intermediate version of the code drew a puzzled reaction. The merged comment is in English: Early check for localhost.",
        ],
        outcome: [
          "The PR merged on 12 January 2026. The final tests cover 127.7.7.7 from the 127.0.0.0/8 range, 127.0.0.1 with a port, and IPv4-mapped IPv6 forms such as [::ffff:127.0.0.1] and [::ffff:192.168.1.1], all expecting a shady-link warning at Information severity. The changeset classified the change as minor: local address detection added to the same shady-link warning, at Information severity.",
        ],
        lesson: [
          "The maintainer's closing review set a working rule I still follow: review your own work several times, locally and in the GitHub diff, and using an agent or an LLM makes this more important, not less. He noted that other maintainers might have closed the PR outright, and advised starting with small pull requests, like handling the IPv6 brackets and localhost on their own.",
          "The second lesson is mechanical: changing a function's return type pulls its whole test suite with it. The ShadyURL tests moved from boolean assert.equal comparisons to assert.deepEqual object comparisons, and the private-IP cases flipped their expectations from safe to { safe: false, isLocalAddress: true }.",
        ],
      },
    },

    "pr-456": {
      title: "One scanner, two strictness levels: the sensitivity option in js-x-ray",
      metaTitle: "Adding a Sensitivity Option to js-x-ray's AstAnalyser | Hamed Mohamed",
      metaDescription:
        "How Hamed Mohamed added a conservative/aggressive sensitivity option to NodeSecure js-x-ray and adapted the isUnsafeCommand probe, keeping the strict default behaviour untouched.",
      tldr: "Hamed Mohamed contributed a sensitivity option to NodeSecure js-x-ray, merged as PR #456 on 15 January 2026. AstAnalyser now accepts sensitivity as a named type, \"conservative\" or \"aggressive\", with conservative as the default; in aggressive mode the isUnsafeCommand probe warns on any child_process use, which suits local audits where the widest view of suspicious usage is wanted.",
      changed:
        "A Sensitivity union type and an AstAnalyser sensitivity option (default \"conservative\"), carried to probes on SourceFile; isUnsafeCommand gained an aggressive branch that warns on any child_process use.",
      sections: {
        problem: [
          "Issue #367 states the problem in its own text. js-x-ray is strict in its logic to avoid false positives while it scans ecosystem libraries, but that strictness becomes a problem when scanning a local project, where the widest possible view of suspicious usage is wanted. One fixed strictness cannot serve both jobs.",
          "The fix proposed in the issue was a sensitivity option on AstAnalyser: a default value that preserves current behaviour, and an aggressive value that loosens the constraints. The maintainer scoped the start in the issue itself: the work would spread across several pull requests, beginning with the option itself and one adapted probe, isUnsafeCommand, because the rest is much harder.",
        ],
        role: [
          "I implemented the option, its plumbing, the adapted probe and the documentation. The design boundaries came from the issue and from review: the maintainer defined the staged scope, and reviewer clemgbld applied the new type in the documentation.",
        ],
        constraints: [
          "The default had to preserve existing behaviour exactly. That requirement is written into the issue itself, so conservative is not a preference, it is the contract: anyone who never sets the option must see no change.",
          "The type had to be declared once. fraxken asked in review for a dedicated type for both values, so it would not have to be re-declared in every other file.",
        ],
        approach: [
          "The option is a named union, export type Sensitivity = \"conservative\" | \"aggressive\", declared in AstAnalyser.ts, with sensitivity?: Sensitivity in AstAnalyserOptions and \"conservative\" as the default. AstAnalyser stores the value in a private field and assigns it to the SourceFile it prepares (source.sensitivity), and the probes read it from there.",
          "My first plan, posted in the issue, was different: a numeric sensitivity defaulting to 1, passed through ProbeRunner to ProbeContext. The merged shape uses the named union and the SourceFile channel. The discussion records no explicit rejection of the number; the plan changed during implementation, which is a different thing from being refused, and the PR body itself still describes the ProbeRunner route while the final diff shows SourceFile is the actual channel. The diff is what shipped, so the diff is what this page reports.",
          "In isUnsafeCommand, the aggressive branch runs before the strict check. It builds the command text, pushes an unsafe-command warning and returns signals.Skip. It warns on any child_process use, including spawn, exec, spawnSync, execSync and direct require and import expressions. Building the argument text for spawn and spawnSync from the second argument's array was extracted into a concatArrayArgs helper, because both branches now use it; that extraction was a documented review request, and the helper takes literal elements only.",
        ],
        review: [
          "Review shaped three things. The dedicated Sensitivity type came from fraxken's request. The concatArrayArgs extraction came from his observation that the same code would otherwise repeat twice. And the documentation: my first version had not updated docs/AstAnalyser.md, fraxken asked for the API documentation update and named where it belonged, then he and clemgbld polished the wording and removed an explanation line he said added no value. PierreDemailly fixed the changeset text itself with a suggestion.",
          "The maintainer also corrected my scope. I had offered to start on the points named in the issue; he replied that he expected multiple PRs on the subject, not one, since it spreads across probes. After this PR merged, he opened issue #460 as a prerequisite that had to be solved before issue #367 could be completed, and the data-exfiltration item of the issue stayed for another contributor, as he wrote in the issue's last comments.",
        ],
        outcome: [
          "The PR merged on 15 January 2026 in 6 commits. The behaviour table and defaults are documented for users in docs/AstAnalyser.md: sensitivity of type Sensitivity, default \"conservative\", tuning detection strictness, with aggressive producing more warnings for local audits. The PR body also records that I fixed pre-existing TypeScript errors in the isUnsafeCommand test file (Object is possibly undefined) by adding assert.ok, leaving a clean build with 11 passing tests. After the merge, fraxken added me as an official contributor to the project through all-contributors.",
        ],
        lesson: [
          "The safe default was part of the issue's own design, not a solo decision, and the implementation had to keep that promise in three places at once: the code, the documentation and the changeset. The second lesson is about the limit of the aggressive mode, which is documented in the implementation: the command text is built from the first argument and from literal array elements only, because concatArrayArgs filters with isLiteral. A dynamic argument will not appear in the warning text, and anyone relying on the mode should know that.",
        ],
      },
    },

    "pr-462": {
      title: "Probes needed more than one main handler: named entry points in js-x-ray",
      metaTitle: "Named Main Handlers for js-x-ray Probes | Hamed Mohamed",
      metaDescription:
        "How Hamed Mohamed built named main handlers for NodeSecure js-x-ray probes: a Probe can now declare several handlers and select one per node through setEntryPoint, with a mandatory default.",
      tldr: "Hamed Mohamed contributed named main handlers to NodeSecure js-x-ray, merged as PR #462 on 20 January 2026. A probe's main can now be an object of named handlers with a mandatory default; a validator selects a handler for the current node through setEntryPoint, the selection is cleared before the handler runs, and probes written the old way, with a single function, keep working unchanged.",
      changed:
        "A NamedMainHandlers type, a setEntryPoint method on ProbeContext, and Probe.main widened to a function or a handlers object, with constructor validation that a default handler exists.",
      sections: {
        problem: [
          "Issue #460, written by fraxken, documents the gap in its own text: a probe can define several validateNode functions but has only one main, and there is no way to connect the two. Validation could tell apart different situations, but the probe could only ever run the same handler for all of them.",
          "The practical example was isSerializeEnv, which flagged process.env only when it came paired with JSON.stringify. A way was needed to flag, and run a different handler, when process.env is caught on its own. fraxken's comment in issue #367 confirms issue #460 was opened for exactly this, as the missing infrastructure under the sensitivity work.",
        ],
        role: [
          "I implemented the infrastructure end to end: the type, the context method, the runner resolution, the tests and the documentation. The design itself was proposed in the issue by the maintainer, not invented in the PR, and I said so in the PR's first comment: this PR focuses on the core infrastructure only, with a follow-up PR applying it to an existing probe if the design pleased them.",
        ],
        constraints: [
          "Backward compatibility was absolute: every existing probe passes a single function, and every existing test had to pass unmodified. The new shape had to be an addition, never a replacement.",
          "State could not leak between nodes. A handler selection made for one node must never survive into the next one, or detections would attach to the wrong code.",
        ],
        approach: [
          "The design follows the issue's proposal. NamedMainHandlers is an object type with a mandatory default of handler-function type and the remaining keys open through an index signature; Probe.main became a union of a function or NamedMainHandlers. A validator selects a handler from inside validateNode through ctx.setEntryPoint(name). If there is no selection, or the name does not exist, the default runs. If the probe has no named handlers, calling setEntryPoint has no effect at all.",
          "Validation happens at construction: the ProbeRunner constructor asserts that main is a function or an object, and for an object it asserts the default exists as a function, otherwise it throws an assertion with a clear message. A malformed probe fails at startup, not mid-analysis.",
          "Resolution and cleanup are visible in the final code. The selection is kept in a private Map keyed by the probe object; setEntryPoint records only when main is an object; runProbe resolves the name, using the selected handler when it exists in the handlers object and the default otherwise, then deletes the selection before invoking the handler. The delete order matters: the selection is cleared before the call, so it cannot leak even if the invocation itself fails.",
        ],
        review: [
          "Two review threads are worth recording. The first is about words: early code comments called the single-function form \"Legacy single function\", and clemgbld objected in plain text that the comment was misleading, because a single function is not legacy, it is simply how you pass one function when you do not need several. The comment was removed, and the final documentation presents both forms as a choice based on need.",
          "The second is about comments in general. fraxken repeated \"Remove this comment (provide no value)\" across many spots, allowing one exception, the comment on the delete line. When I asked him directly about the general rule, he answered that comments are expected for things that cannot be extracted from the code itself, and that LLMs tend to add noise that repeats the code without adding value. That is a documented position from the project's maintainer, and it is quotable as such.",
          "clemgbld also proposed the test that now guards the mechanism: a fake probe that calls setEntryPoint and verifies the entry point actually switched and was cleared after execution. I implemented it and replied that the test was added and passes with no code changes; it sits in the final diff under the name \"should trigger setEntryPoint and be cleared after execution\". In the same discussion he asked for the custom-probe documentation in AstAnalyser.md to be updated, and that was done inside this PR.",
        ],
        outcome: [
          "The PR merged on 20 January 2026, in 10 commits with 13 review comments. Backward compatibility is documented in the PR body: every existing test passed unmodified, targeted tests were added for entry-point selection, default fallback and edge cases, and the build was verified with tsc --noEmit. The final documentation warns explicitly that a setEntryPoint selection is ephemeral: it applies to the current node only and is cleared automatically after execution.",
        ],
        lesson: [
          "The record documents a way to extend an interface without breaking its users: a union type on the interface, validation at construction time, and the default as fallback behaviour. It also documents a trade-off written into the original design: a misspelled handler name will not crash the analysis, it silently runs the default. Test refactoring rode along, documented in the PR body: shared assertion helpers (assertProbeCtx and assertProbeMainContext) reduced repetition, and scattered TypeScript suppressions were removed by gathering the casting inside the helpers.",
        ],
      },
    },

    "pr-467": {
      title: "Catching process.env on its own: the first named handler in isSerializeEnv",
      metaTitle: "Direct process.env Detection with Named Handlers | Hamed Mohamed",
      metaDescription:
        "How Hamed Mohamed gave NodeSecure js-x-ray's isSerializeEnv probe a named handler that catches direct process.env access in aggressive mode, one day after the named-handler infrastructure merged.",
      tldr: "Hamed Mohamed contributed a named handler to NodeSecure js-x-ray's isSerializeEnv probe, merged as PR #467 on 21 January 2026. In conservative mode the probe still warns only on JSON.stringify(process.env); in aggressive mode it now also warns on direct process.env access, routed through the named-handler infrastructure that had merged the day before in PR #462.",
      changed:
        "isSerializeEnv gained a second validator and a named \"process.env\" handler, gated on aggressive sensitivity, reusing the existing serialize-environment warning type.",
      sections: {
        problem: [
          "The isSerializeEnv probe only caught process.env when it was serialized with JSON.stringify. Direct access, reading the whole environment object without stringifying it, passed silently. fraxken documented the next step himself in issue #367: isSerializeEnv should now be doable by introducing a named handler for when we only catch process.env. This PR is a direct implementation of that documented maintainer direction.",
        ],
        role: [
          "I implemented the probe change and its tests. The direction, the mechanism and the timing were all set by the record: the maintainer named the step in the issue, the mechanism came from PR #462, and this PR is its first consumer.",
        ],
        constraints: [
          "Default behaviour could not move. In conservative mode the warning must fire on JSON.stringify(process.env) only, exactly as before; the new detection belongs to aggressive mode, where the user has asked for the wider view.",
          "The warning type had to stay the existing serialize-environment. No new warning for a new path to the same risk.",
        ],
        approach: [
          "The probe definition now carries a validateNode array of two functions: the renamed validateJsonStringify and the new validateProcessEnv. Its main is an object whose default is the original handler, plus a second key named literally \"process.env\", so the probe definition reads as documentation of the pattern it detects.",
          "validateProcessEnv requires a MemberExpression node, extracts its path with getMemberExpressionIdentifier, joins it with dots, and when the result equals \"process.env\" it calls ctx.setEntryPoint(\"process.env\") and returns [true]. The mode gate sits inside the handler: it starts by checking sourceFile.sensitivity, and when that is not \"aggressive\" it returns null with no warning. In aggressive mode it pushes a warning of the same serialize-environment type, with the value \"process.env\", and returns signals.Skip.",
          "The equality check is on the full path, exactly \"process.env\". An expression like process.env.NODE_ENV has a longer full path, so it does not match at its outer node; but the inner process.env node is itself part of the tree and passes through the validators during the walk, so it is the one that matches.",
        ],
        review: [
          "This PR's record contains no discussed alternative and not a single change request from the reviewers, so this section is short on purpose. The only documented path is the one the issue laid out: implement it with a named handler after PR #462. The PR took two approvals, from fraxken and clemgbld, with no review comments on the code.",
        ],
        outcome: [
          "The PR merged on 21 January 2026 in a single commit, one day after the infrastructure it consumes. The behaviour table is documented in the PR body itself: conservative warns on JSON.stringify(process.env) only, aggressive warns on both, the old default behaviour is unchanged, and 12 tests passed, 8 existing ones for compatibility and 4 new ones for aggressive mode. The changeset classified the change as minor and tied it to issue #367.",
        ],
        lesson: [
          "The merged code documents a clean separation: the validator routes, the handler decides. The validator chooses the handler through setEntryPoint; the handler is what decides whether to warn, based on sensitivity. And the timeline itself is a documented fact worth learning from: the first consumer of new infrastructure merged one day after the infrastructure, in one commit, with no review rounds, which shows the interface design was accepted as it was at its first real use.",
        ],
      },
    },

    "pr-468": {
      title: "Collecting email addresses from string literals in js-x-ray",
      metaTitle: "Email Literal Collection in js-x-ray's isLiteral Probe | Hamed Mohamed",
      metaDescription:
        "How Hamed Mohamed taught NodeSecure js-x-ray's isLiteral probe to collect email addresses from string literals through the CollectableSet API, gated so the regex only runs when a caller asked for emails.",
      tldr: "Hamed Mohamed contributed email collection to NodeSecure js-x-ray, merged as PR #468 on 21 January 2026. The isLiteral probe now identifies email addresses in string literals, using the same regex pattern the NodeSecure CLI uses, and collects them through the CollectableSet API, but only when a caller registered an email set, so the regex cost is never paid by scans that do not collect emails.",
      changed:
        "A new email branch in isLiteral using the CLI's regex pattern, a has() method on CollectableSetRegistry, and collected records carrying value, file, location and metadata.",
      sections: {
        problem: [
          "The PR body defines the job in two lines: add email detection to the isLiteral probe, and close issue #455. The changeset documents the required shape: the probe should identify emails in string literals using the same regex pattern the CLI uses, and collect them through the CollectableSet API. Before this PR, no branch inside isLiteral dealt with emails at all, so an address sitting in a string was invisible to any consumer of the analysis.",
        ],
        role: [
          "I implemented the branch, the registry method and the tests. All six review comments came from one reviewer, clemgbld, before his approval and fraxken's, and two of his suggestions changed the shape of the code beyond the branch itself.",
        ],
        constraints: [
          "Performance is a real constraint in a scanner that walks every literal of a codebase: running an email regex on every string, for every scan, including scans nobody asked to collect emails, is a cost with no buyer. The collection had to be opt-in at the registry level.",
          "The pattern had to match the CLI's existing regex, so the two tools agree on what an email is. One definition of an email across the ecosystem, not two near-identical ones.",
        ],
        approach: [
          "The new branch is an else-if in the isLiteral check chain, with a compound condition: collectableSetRegistry.has(\"email\") together with kEmailRegex.test(node.value). After it, the branch adds the full data to the registry, value, file from sourceFile.path.location, location converted with toArrayLocation, and metadata from sourceFile.metadata, and then returns, so a collected email does not continue into the IP and link checks of the same call.",
          "The has method is itself new on CollectableSetRegistry, returning whether a type is registered. Its presence came from a documented review request: clemgbld wrote that a nice optimization would be to add a has method and check the email registry has been passed, to avoid the overhead of the regex when it is not needed. The final shape runs the regex only when the \"email\" type is registered.",
          "kEmailRegex is a constant at the top of isLiteral.ts. Its structure is visible in the code: it forbids a dot, a space, an @ and colons at the start of the local part, requires the @ separator, and forbids a dot at the end of the local part and at the start and end of the domain parts. The metadata in the collected record was added on an explicit review request (\"We need to add the metadata as well\"), and the same reviewer noted that location is not mandatory in the add call, because its absence makes toArrayLocation fall back to rootLocation.",
        ],
        review: [
          "The review also set a test standard, in both directions. A negative test asserting no collection happens when the set is not registered drew the comment \"I think this test doesn't add much value\". In exchange, clemgbld asked for the positive test to be strengthened with assertions on the file, the metadata and the exact location, not just the count and the value. Both standards come from the same person in the same PR, so they read as documented project policy: prove the data is right, not merely that something happened.",
        ],
        outcome: [
          "The PR merged on 21 January 2026, in 5 commits for a net change of 103 added lines, closing issue #455. Collection now happens only for callers who registered a CollectableSet named \"email\", because has is the first part of the compound condition, which is the final code's behaviour as written.",
        ],
        lesson: [
          "A reviewer's suggestion can turn into an improvement in shared infrastructure rather than a local edit: the has method was born from a note on the email branch and became a general method on the registry, available to every future collectable type. The PR is also a documented example of repeated, detailed polishing inside a small scope: location, metadata, a performance gate and test assertions, each one traceable to a named review comment.",
        ],
      },
    },

    "pr-496": {
      title: "Giving js-x-ray a performance baseline: benchmarks with mitata",
      metaTitle: "Benchmarking js-x-ray with mitata | Hamed Mohamed",
      metaDescription:
        "How Hamed Mohamed built NodeSecure js-x-ray's benchmark suite with mitata: fixtures classified by size instead of hardcoded names, garbage-collection discipline for large files, and a baseline documented in the main README.",
      tldr: "Hamed Mohamed contributed a benchmark suite to NodeSecure js-x-ray, merged as PR #496 on 29 January 2026. The suite loads the project's example files as fixtures, classifies them by size (small under 10KB, large over 50KB), and measures the analyser with mitata, giving the project a performance baseline it did not have. It drew 15 review comments, the most of any of his pull requests, and almost all of them were about benchmark design rather than code correctness.",
      changed:
        "A benchmark/index.ts entry point running mitata over size-classified example fixtures, a bench npm script using Node type stripping, mitata 1.0.34 as a devDependency, and a Benchmarks section in the main README.",
      sections: {
        problem: [
          "The PR body defines the job in one line: add benchmarks with the mitata library, using representative examples, to establish a performance baseline. Before this PR there was no bench script in js-x-ray's package.json and no benchmark folder, so analysis speed across releases was a matter of impression. The PR closes issue #490.",
        ],
        role: [
          "I built the suite, the fixture loading and the documentation. The reviewers, clemgbld and fraxken, redesigned several of my first choices in review, and the final shape is theirs as much as mine; each change below is traceable to a named comment.",
        ],
        constraints: [
          "A benchmark that has to be edited every time an example file is added will rot. The fixture selection had to classify whatever the examples folder contains, automatically, or the baseline would quietly stop being representative.",
          "The tooling had to fit the project's existing setup: Node.js type stripping instead of a transpiler dependency, no new tsconfig, and ESLint satisfied. fraxken documented the first point himself: tsx is not required, the project uses Node.js type stripping.",
        ],
        approach: [
          "The entry point is a single file, benchmark/index.ts, which loads every file in the examples folder as fixtures and runs mitata with run, bench and group. Classification is by size, not by name: constants SMALL_THRESHOLD at 10KB and LARGE_THRESHOLD at 50KB split the fixtures into small, medium and large arrays by size filters. Sizes are measured with content.length at load time, so any new example added to the folder enters the classification automatically by its size.",
          "Large files get .gc(\"inner\") on their bench, with a comment that they may need garbage collection between runs to stabilise. Mitata's official documentation explains that inner mode runs the GC after warmup and before each iteration, and recommends running Node with --expose-gc. The run script follows that: \"bench\": \"node --expose-gc --experimental-strip-types ./benchmark/index.ts\", with mitata added as a devDependency at version 1.0.34. A second group is dedicated to obfuscated code, filtering the fixtures whose names contain obfuscate or jscrush.",
          "The analyser used in every benchmark is one shared instance, new AstAnalyser() defined outside the bench functions, so the cost of building the analyser is not inside the measurement; the measurement focuses on analyse itself. The documentation went into the main README, in a Benchmarks section near its end, stating that js-x-ray performance is measured and tracked with mitata, plus the steps to run it.",
        ],
        review: [
          "This PR holds the record in my work: 15 review comments, and the benchmark's design was their main subject. clemgbld objected to my first version's hardcoded fixture names (jquery.min.js and friends), asking whether small, medium and large fixtures could be targeted by size instead of hardcoding names, since it would be tedious to modify the benchmark each time an example is added. He then corrected, across three consecutive comments, my one-fixture-per-category shape: the categories had to be arrays of files, not one file.",
          "The same reviewer removed three more of my structures: a separate fixtures.ts file (the loading function could just go into index.ts directly), a separate README inside the benchmark folder (the benchmark should be mentioned in the README, not there; fraxken specified the section should sit near the end of the main README because it addresses contributors more than package users), and an explicit colors: true passed to run (colors are enabled by default, with a link to mitata's own source). fraxken removed a fourth: my manual fallback for computing __dirname with fileURLToPath (just use import.meta.dirname, there is no need for a fallback). Sorting the fixtures by size inside loadFixtures also moved, after clemgbld asked why the files were being sorted there; the sorting now happens where the groups are built.",
          "Adding a new dependency passed through the automated Socket check, which posted a report in the PR scoring supply chain, quality and licensing for mitata.",
        ],
        outcome: [
          "The PR merged on 29 January 2026 in 9 commits, closing issue #490. js-x-ray now has a runnable baseline: one command, fixtures that classify themselves, and a dedicated group for obfuscated code. The changeset classified the change as patch, not minor, consistent with the benchmark being a contributor tool rather than a feature of the published package.",
        ],
        lesson: [
          "The record documents that for tooling work, design is the review. Fifteen comments, most of them about sample selection, classification and documentation placement, and almost none about whether the code ran. The official mitata documentation adds the honest context for any baseline number: it recommends running benchmarks on dedicated hardware and reading its guidance on writing good benchmarks, so baseline figures are relative to the environment they ran in, and should be quoted that way.",
        ],
      },
    },

    "pr-516": {
      title: "Math.random() as a security signal: an opt-in probe in js-x-ray",
      metaTitle: "Detecting Insecure Math.random() in js-x-ray | Hamed Mohamed",
      metaDescription:
        "How Hamed Mohamed built NodeSecure js-x-ray's insecure-random probe: an optional, off-by-default detector for Math.random() that follows the value through reassignments with the VariableTracer, registered under Optionals.",
      tldr: "Hamed Mohamed contributed the insecure-random probe to NodeSecure js-x-ray, merged as PR #516 on 5 February 2026. The probe flags Math.random() use, carries Information severity, and is optional, disabled by default, because Math.random() is used constantly for harmless purposes. Detection runs through the VariableTracer, which follows the value through consecutive reassignments, after review replaced a manual node-shape check with the tracer.",
      changed:
        "A new optional probe in isRandom.ts, registered in ProbeRunner.Optionals under the key \"insecure-random\" rather than in Defaults, with an Information-severity warning, i18n entries in the English and French files, and a documentation page.",
      sections: {
        problem: [
          "The PR body defines the job: add an optional probe named insecure-random that detects Math.random() use, with an informational warning at Information severity, disabled by default, and tests for both the enabled and the disabled state. The underlying fact is documented by MDN: Math.random() does not provide cryptographically secure random numbers and should not be used for anything security-related; MDN directs readers to the Web Crypto API, specifically Crypto.getRandomValues(). The documentation page this PR added, docs/insecure-random.md, says the same and recommends crypto.randomBytes() or crypto.getRandomValues(), with a token-generation example built on Math.random.",
        ],
        role: [
          "I authored the probe, its documentation page and its tests in a single commit. Review redirected two things: clemgbld replaced my detection mechanism with the tracer and required the i18n update in the same PR, and fraxken required a rebase because the CI was failing on staleness.",
        ],
        constraints: [
          "Noise was the governing constraint, and the PR body documents the decision it produced: the probe is optional and disabled by default. In code, that decision is a registration place: the probe is registered in ProbeRunner.Optionals under the key \"insecure-random\", not in Defaults, and it was added to the OptionalWarningName union, with its severity set to Information in warnings.ts.",
          "A new warning in this project has a recurring checklist, visible across this PR and PR #512: an entry in warnings.ts with a kind, a severity and an i18n key; the i18n texts in the existing language files; the probe registration, in Defaults or in Optionals; and, in this PR's case, a documentation page.",
        ],
        approach: [
          "The final detection mechanism is tracer-based, not a manual check of the node's shape. An initialize step registers a trace on the VariableTracer with tracer.trace(\"Math.random\", { followConsecutiveAssignment: true }), and validateNode reads the result from the ProbeRunner context computed in advance: ctx.context[CALL_EXPRESSION_DATA]?.name === \"Math.random\". The option's name states its documented purpose: the trace follows consecutive reassignments, so the value is followed when it is passed from variable to variable.",
          "Two details of the final code define the probe's exact behaviour. The warning's value is sent as null and its location comes from node.loc, so the warning states the place only, with no extracted text, unlike the prototype-pollution probe merged two days later, whose value is the full path. And validateNode does not inspect the type of the node passed to it at all; it relies entirely on the call data computed in the context, which means the probe's only source of truth is that tracked call data.",
        ],
        review: [
          "The mechanism change is a documented review direction. My submitted version checked the MemberExpression shape manually, and clemgbld wrote on it that the best way is probably to use the tracer, to be able to follow reassignation. The final code implements exactly that direction. A shape check sees the node in front of it; the tracer follows the value, which is what the detection needed.",
          "The same reviewer required the i18n update inside this PR, in the review body: we need to update the i18n part as well. The insecure_random entry was added to the English and French language files in this PR, with text describing that Math.random is not cryptographically secure. And fraxken asked for a rebase onto the latest commits because the CI was failing due to the branch's staleness; this is the third of my pull requests where the record documents keeping up with master as a condition for healthy CI.",
        ],
        outcome: [
          "The PR merged on 5 February 2026 in one commit, closing issue #506. The timing is documented in the diffs themselves: it merged about a day before PR #517, and the Arabic language file that PR #517 added contained the insecure_random key from its first day, so the work on the two fronts was concurrent.",
        ],
        lesson: [
          "The record documents a detection pattern worth reusing: register the target name with the tracer at initialize time, then read the traced result from the prepared context inside validateNode, instead of matching node shapes by hand. It also documents that in this project a warning is not finished when the probe works; the warnings registry, the i18n files in the existing languages, the registration place and the documentation are all part of the same change.",
        ],
      },
    },
    "pr-512": {
      title: "Detecting prototype pollution through __proto__ in js-x-ray",
      metaTitle: "Prototype Pollution Detection in js-x-ray | Hamed Mohamed",
      metaDescription:
        "How Hamed Mohamed built NodeSecure js-x-ray's isPrototypePollution probe: __proto__ access in literals, member expressions and object properties, reported with the full member path, enabled by default.",
      tldr: "Hamed Mohamed contributed the isPrototypePollution probe to NodeSecure js-x-ray, merged as PR #512 on 7 February 2026. The probe flags access to the __proto__ property in string literals, member expressions and object properties, reports the full member path such as a.b.__proto__, and is enabled by default, unlike his optional Math.random() probe merged two days earlier.",
      changed:
        "A new default-enabled probe, isPrototypePollution, plus VariableTracer extensions (getRootNode, a position parameter on getNodeIdentifier), a shared MemberExpressionPath helper, and a joinPath helper in the tracer.",
      sections: {
        problem: [
          "Prototype pollution is a documented JavaScript weakness: assigning to __proto__ mutates Object.prototype, and from there every object in the process. OWASP's prototype pollution prevention cheat sheet describes the vulnerability as critical, able to let an attacker manipulate JavaScript objects and properties and lead to unauthorized access, privilege escalation and even remote code execution. Issue #487, written by fraxken, scoped the work in its own text: add a new probe, isPrototypePollution, enabled by default, detecting usage of the __proto__ property and key. Before this PR there was no prototype-pollution warning and no probe for it in the codebase.",
        ],
        role: [
          "I built the probe and the shared machinery it needed: a new helper for member-expression paths, extensions to VariableTracer, and the reuse of that helper inside an existing probe. Review came from three people, fraxken, clemgbld and PierreDemailly, and their comments moved real pieces of the design, including replacing my submitted path check with the project's existing extraction utility.",
        ],
        constraints: [
          "Default-on is a strict contract. A probe enabled by default in a scanner used across the ecosystem has to be careful about what it flags, because every false positive lands in every scan. The issue's own scope also named three access shapes to cover: property access, literal strings and object keys.",
          "The shared code had to serve two probes. The path extraction and the tracer extensions are used by both isPrototypePollution and isImportDeclaration, so changing them meant keeping the older probe's behaviour intact. And the diff had to stay inside this PR's subject, a rule the review enforced literally, down to demanding zero diff in an unrelated file.",
        ],
        approach: [
          "Detection covers the three documented shapes. For a string literal equal to __proto__, the probe checks whether the parent node is a member expression or an object property; if the literal sits in neither, it is skipped, so a bare \"__proto__\" string in unrelated code does not warn. For a member expression, it asks whether the full path ends with __proto__, and emits the full path as the warning value, for example a.b.__proto__. For an object property whose key is __proto__, it emits __proto__ as the value. The warning kind is prototype-pollution, at Information severity, and the probe is registered with the default flag, so it runs in every scan.",
          "The path extraction itself was a maintainer direction, and it replaced my submitted approach. I had first checked the MemberExpression structure manually, testing whether the property was an Identifier or a Literal named __proto__ and whether the access was computed. fraxken directed me to the existing getMemberExpressionIdentifier utility instead, writing that he would use it to manage deep member expressions such as a.b.__proto__, because it returns the real path instead of a fixed obj.__proto__, and he sent a ready suggestion in almost exactly the wording that entered the final code. Reimplementing that logic by hand would have been a weaker duplicate of a tool the project already had.",
          "The rest of the path machinery is shared, and that was also a review decision. I had written path extraction inside the probe; clemgbld asked why it was not shared, since isImportDeclaration also needed it, and asked for it to be moved into a common place. It now lives in src/utils/index.ts as getMemberExpressionPath. The same review round extended VariableTracer with getRootNode() and an optional position parameter on getNodeIdentifier, plus a joinPath helper in the tracer. isImportDeclaration now calls the same helper instead of its own local path function, and PierreDemailly spotted a regression risk in that migration: a test was needed to prove the refactored probe still works, and he named it himself, should handle member expression path extraction via shared utility.",
        ],
        review: [
          "The sharpest review moment is about naming. The probe was first named hasProtoPollution, and fraxken objected in one line: use isPrototypePollution, not hasProtoPollution. The merged name follows the project's existing probe names, isLiteral, isUnsafeStmt and the rest, all built on the is prefix. The lesson is visible in the record: in a mature codebase, a new name is a consistency decision, not a creative one.",
          "The longest review thread is about diff scope. I had changed behaviour in ProbeRunner.ts, in the externalIdentifierLookup code, which had nothing to do with this probe, and fraxken objected three times across the review rounds, from \"Hmm no need to change that specific code\" to \"Please revert to the original code here, I should have 0 diff here\"; in one intermediate version I had even deleted externalIdentifierLookup. The final ProbeRunner.ts diff contains only the probe's import line and its registration in the defaults, nothing else. It is the same diff-scope rule from PR #452, enforced a second time.",
          "Tests drew the same discipline. fraxken said the manually built location objects and helper code in my tests were not required, advised assert.partialDeepStrictEqual, and sent a suggestion for a test asserting on kind and value only. clemgbld also asked for a JSDoc block documenting the new public getMemberExpressionPath function, and the final code carries it.",
          "Finally, the branch itself needed maintenance: fraxken asked explicitly twice for a rebase, once because a workspace named @nodesecure/estree-ast-utils had been removed from the project, and once for a conflict with master, with the advice to make sure to properly rebase with git, do not merge.",
        ],
        outcome: [
          "The PR merged on 7 February 2026 in 9 commits, closing issue #487. The probes documentation now lists isPrototypePollution among the probes, and the warnings documentation carries unsafe-prototype-pollution with severity Information and the description that the __proto__ property or key is used to potentially pollute Object.prototype. The changeset classified the probe as a minor change.",
        ],
        lesson: [
          "Compare this probe with the Math.random() one from two days earlier and the design rule shows itself in the record: the optional probe warns on presence and stays off; the default probe had to be precise about context, skipping bare literals and reporting the exact path, because it runs everywhere. The second lesson is the shared-code one: when two probes need the same extraction, the helper belongs in the shared utilities with documentation, and the refactor needs a test that proves the older probe survived it. The record also documents the maintenance cost around the code: part of this PR's effort was rebasing on a fast-moving master, a removed workspace and a conflict, and the maintainer treats a correct rebase, never a merge, as a basic expected contributor skill. The record even documents me asking about the line between adding a helper and keeping things simple, and replying to the review that it was teaching me a lot; the review itself answered in practice: use the existing tool, and do not add test helpers beyond what the assertions need.",
        ],
      },
    },
    "pr-618": {
      title: "Making slow package extraction visible in the NodeSecure scanner",
      metaTitle: "Tracking pacote.extract Statistics in the NodeSecure Scanner | Hamed Mohamed",
      metaDescription:
        "How Hamed Mohamed added extraction statistics to NodeSecure scanner: pacote.extract is now wrapped by an injected PacoteProvider that records each extraction in the StatsCollector under the package spec, with pacote itself as the default.",
      tldr: "Hamed Mohamed contributed extraction statistics to NodeSecure scanner, merged as PR #618 on 31 January 2026. pacote.extract calls are now made through an injected PacoteProvider; the tracked provider built in depWalker records each extraction in the StatsCollector under the full package spec, so the slowest unpacks can be identified from the collected data. When no provider is injected, the default is the pacote module itself, exactly as before.",
      changed:
        "A PacoteProvider interface declared in the tarball workspace, an optional pacoteProvider option whose default is the pacote module itself, and a tracked provider built once in depWalker that records each extraction in the StatsCollector.",
      sections: {
        problem: [
          "The PR body defines the job: add lightweight stats tracking for pacote.extract by injecting a tracked extract function, in order to identify slow unpack operations and potential bottlenecks during scanning, with an explicit note that there are no breaking changes and current behaviour keeps working as is. Extraction is the step where the scanner unpacks every package it analyses. Before this PR, the extractAndResolve function in the tarball workspace called pacote.extract directly, so nothing recorded which packages were slow to unpack.",
        ],
        role: [
          "I implemented the interface, the injection wiring and the tracked provider. All 8 review comments came from clemgbld, and they transformed the design inside one review: what I submitted was a bare injected function, and what merged is a provider interface declared in the package that consumes it.",
        ],
        constraints: [
          "The PR body's own promise was the first constraint: no breaking changes, current behaviour untouched. Any caller that injects nothing had to end up calling pacote exactly as before.",
          "The tracked provider had to be built once and reused, not rebuilt for each scan. That was a documented review request, and it is also plain waste to reconstruct the same object per package.",
        ],
        approach: [
          "The merged design declares a PacoteProvider interface inside the tarball workspace itself, with one method, extract(spec, destination, options), returning Promise<void>. The signature mirrors pacote's own API, which pacote's official documentation defines with the same shape, pacote.extract(spec, dest, opts) to extract a package tarball to a destination, so the interface is a mirror of the real thing rather than an invention.",
          "The default preserves the old behaviour by construction: extractAndResolve takes its option as pacoteProvider = pacote, so the absence of a provider means the pacote module itself is used directly, exactly as before. That is dependency injection where the default value is the real implementation.",
          "The tracked provider is built once inside depWalker: an object whose extract method calls statsCollector.track with the name \"pacote.extract \" followed by the package spec, wrapping the original pacote.extract call inside it. The object is then passed through the scanDirOrArchiveEx options down to extractAndResolve. The provider is optional in two layers, the internal scanDirOrArchiveEx option and TarballResolutionOptions, with pacote itself as the default in the second layer, so any other caller of extractAndResolve outside depWalker sees no change. Because the stat name contains the full spec of each package, tracking is recorded per package by name, which is what makes identifying the slowest unpacks possible from StatsCollector data, the PR's documented goal.",
        ],
        review: [
          "The review record is a complete design transformation, and each step has a name on it. My submitted shape was a bare function injection named extractFn, and the original changeset still describes it that way, as dependency injection of extractFn. clemgbld directed the rename and restructure: he would rename it PacoteProvider and use an interface with the method extract, and he proposed the inline formulation of the provider. The final shape is an interface with a method, not a loose function.",
          "The same reviewer corrected the interface's return type: the returned type should be the same returned type as pacote.extract or void, but not any. The final type is Promise<void>. He corrected the track wrapping twice: the async and await were not required because the awaited result is not used, and a .then(() => {}) wrapper does not work because it returns an object instead of the result of pacote.extract; the final provider uses an async method and awaits track directly. He corrected the stat name format from pacote.extract[${spec}] in brackets to pacote.extract followed by a space and the spec, noting it is the same pattern as in the two other examples. He asked for the type to be imported at the top of the file because it is more readable, and the final code imports type PacoteProvider at the top of depWalker.ts from @nodesecure/tarball. And the build-once shape was his request in plain words: we should probably just build the object once and reuse the same, and not build a new one for each scan.",
        ],
        outcome: [
          "The PR merged on 31 January 2026 in 8 commits, closing issue #615, with a minor changeset. One documented caveat rides with it: the changeset text still says extractFn while the merged code is PacoteProvider, because the changeset predates the redesign that review produced. After the merge, fraxken added me as a contributor to the scanner repository through all-contributors.",
        ],
        lesson: [
          "The record documents how a design can be rebuilt inside a single review when each objection is answered on its merits: a passed function became an interface declared in the consuming package, with the real implementation as its default. It also documents a limit of release documentation: a changeset written early can end up describing a design the review replaced, so the merged diff, not the changeset, is the record of what shipped.",
        ],
      },
    },
    "pr-624": {
      title: "When repository is a string: fixing a payload comparison in the scanner",
      metaTitle: "String-Form Repository Fix in the NodeSecure Scanner | Hamed Mohamed",
      metaDescription:
        "How Hamed Mohamed fixed NodeSecure scanner's comparePayloads: the old code carried a FIXME noting repository can be a string, and the fix added a dedicated compareRepositories function and widened the types in both directions.",
      tldr: "Hamed Mohamed contributed a fix to NodeSecure scanner, merged as PR #624 on 1 February 2026. The old comparePayloads code carried an explicit FIXME comment, \"repository can be a string\", with a link to a real package whose package.json uses the string form, yet it compared the field with helpers that assume an object. The fix added a dedicated compareRepositories function, widened the types in both directions, and removed the FIXME.",
      changed:
        "A dedicated compareRepositories function (direct value comparison when either side is a string, type-then-url comparison when both are objects), the FIXME comment removed, and the repository types widened in types.ts and in the comparison result type.",
      sections: {
        problem: [
          "This problem was documented inside the code itself before the PR existed. The old code in comparePayloads.ts carried an explicit FIXME comment, \"repository can be a string\", with a link to a real package whose package.json uses the string form, and despite that note it compared the field with compareObjects helpers that assume an object with type and url. The repository field in the DependencyVersion type was also declared as Repository only. So the documented defect is precise: in reality the field's type is wider than the declared type, and the comparison was written for the narrow one.",
        ],
        role: [
          "I authored the fix and its test in one commit. fraxken reviewed it, and his two questions about type casts, asked at two different spots in the diff, decided the final shape of the function.",
        ],
        constraints: [
          "Type consistency had to move in both directions at once: the source data type and the comparison result type were widened together, so the function's inputs and outputs describe the same reality.",
          "The casts had to go. A cast tells the compiler to stop checking exactly where the data shape varies at runtime; the narrowing had to be done by typeof, where the compiler can verify it.",
        ],
        approach: [
          "The fix is a dedicated function, compareRepositories. If either side is a string, it compares the values directly through compareValues; if both sides are objects, it continues with the previous comparison, on \"type\" first and then on \"url\", combined with the ?? operator. Because the string condition is an OR, not an AND, a mixed pair, one string and one object, takes the direct value comparison path; as the code is written, that path reports the pair as different.",
          "The types were widened consistently in two places: DependencyVersion.repository became an optional Repository | string, and the comparison result became ValueComparison<Repository | string | undefined>. The FIXME comment was deleted, because the new function handles the case it documented.",
        ],
        review: [
          "The review turned on casts, twice. Intermediate versions used casts such as as string | undefined and as Repository, and fraxken asked about their necessity at the first spot: are type casts really required here, the type should be properly narrowed because of the typeof. After I replied that I had removed the casts and let the typeof check narrow the type, he asked the same question at the second spot: are casts also required here? The final merged compareRepositories contains no cast at all, and it starts with the check typeof original === \"string\" || typeof toCompare === \"string\".",
          "One smaller documented moment: I noted in a comment that I had a small mix-up during a rebase on this PR and resolved it. It is the third context in my NodeSecure work where the record shows rebase handling as a recurring part of contributing here.",
        ],
        outcome: [
          "The PR merged on 1 February 2026 in one commit, closing issue #623, with a patch changeset for @nodesecure/scanner. Payloads whose repository field uses the string form are now compared by the same function as the object form, and the FIXME that documented the gap is gone because the gap is closed.",
        ],
        lesson: [
          "The record documents that a FIXME comment in the code can be the real issue: this one carried a real package example and specified the defect, and the fix was to implement what the comment asked for and delete it. It documents the cast lesson with the reviewer's own words attached: when a shape varies at runtime, typeof narrowing is the right tool, and a cast hides the problem instead of solving it.",
        ],
      },
    },
    "pr-languages": {
      title: "Arabic and Turkish across the NodeSecure ecosystem: five pull requests, one thread",
      metaTitle: "Arabic and Turkish Support Across NodeSecure | Hamed Mohamed",
      metaDescription:
        "How Hamed Mohamed added Arabic and Turkish to NodeSecure's scanner, CLI and js-x-ray warning texts across five merged pull requests, then fixed the language activation and the i18n page tab that the new languages exposed.",
      tldr: "Between 31 January and 5 February 2026, Hamed Mohamed merged five pull requests that carried Arabic and Turkish through the NodeSecure ecosystem: scanner PR #627 and CLI PR #659 added the two languages as full language files, js-x-ray PR #517 added them to the warning texts, scanner PR #622 made language activation work in one call, and scanner PR #631 fixed the i18n documentation page so its CLI section is visible on first load. Each repository registers languages differently, so the same two languages took three different mechanisms.",
      changed:
        "Arabic (ar) and Turkish (tr) added as full languages in @nodesecure/i18n (scanner), the CLI language files, and the js-x-ray warning texts; a force option on setLocalLang; and an initial-tab fix in the generated i18n documentation page.",
      sections: {
        problem: [
          "NodeSecure's user-facing texts lived in English and French. The scanner's i18n package, the CLI's interface strings and js-x-ray's warning texts each had their own language files and their own way of registering a new language, so adding Arabic and Turkish was not one change repeated three times; it was three different integrations that had to agree on the same two language codes.",
          "Two follow-up defects came with the territory. The scanner's setLocalLang set the current language without activating it, so a consumer could set a language and still not get it. And the i18n package's generated documentation page hid its CLI section on first load, because the page's initial active-tab state disagreed with the markup.",
        ],
        role: [
          "I authored all five pull requests: the three language additions, the activation fix and the page fix, including the tests and the changesets. Reviewers shaped each one: fraxken and clemgbld on the scanner work, fraxken on the CLI and js-x-ray files.",
        ],
        constraints: [
          "Key parity is the hard constraint of any i18n addition: a language file missing keys breaks the interface at runtime in that language. The CLI files had to cover the complete key tree, all 239 lines in each of the Arabic and Turkish files, mirroring the English structure exactly.",
          "Registration had to be complete in each repository's own system: a language that exists as a file but is not registered in the package's language list, type union and tests is a language users cannot select.",
        ],
        approach: [
          "In the scanner's i18n package (PR #627), Arabic and Turkish were registered the package's way, in three pieces: two new language files, their registration in the languages object in languages/index.ts, and the names \"arabic\" and \"turkish\" added to the Languages type in constants.ts. The package's unit tests assert on the registered languages, and fraxken reported failing assertions in the i18n unit tests on the first version; the second commit fixed them before the merge. The scanner's own warning section is also smaller than js-x-ray's, 17 keys against 23, because each package keeps its own dictionary. In the CLI (PR #659), the work was two complete language files of 239 lines each, covering the whole key tree, because the CLI resolves its interface strings from per-language files. Sentences with substituted values use the same tS tagged template as the scanner languages, with ${0} and ${1} placeholders that move with each language's grammar; the Arabic file opens with an eslint-disable comment for the max-len rule, because long translation lines exceed the line-length limit by nature. fraxken's only substantive review comment on that PR was about formatting: a blank line at the end of each file. In js-x-ray (PR #517), the warning texts gained Arabic and Turkish files carrying the full set of 23 warning keys per language, matching the existing English and French files key for key.",
          "The activation fix (PR #622) changed setLocalLang in the scanner's i18n package: it gained an options parameter with a force flag, so one call can set the current language and activate it, where before the two steps could drift apart. The PR also updated the package documentation, and its changeset classified the change as minor, a new option on an existing function rather than a new function.",
          "The page fix (PR #631) is the smallest change in this group: two files, four lines added and four removed, and no JavaScript at all. The CLI table, table-cli, and its English tbody were missing the active class the initial tab state required; the fix added that class in both files, the template views/index.html and the generated index.html, because editing the template alone would not change the page currently served, and editing the generated file alone would be overwritten at the next generation. The same PR carries a release decision: it had opened with a changeset, and fraxken asked for it to be removed, since the web UI is not part of the package and he did not want a release for nothing.",
        ],
        review: [
          "The review record across these five PRs is mostly approvals with light comment counts, which fits their nature: the risk in a language file is completeness, and completeness is checked mechanically by key parity and the package tests rather than debated in comments. PR #622 took two approvals with no review comments; the design question there, an option on the existing function instead of a second function, is visible in the merged API itself.",
          "One honest limit belongs in this section: the study documents the structure, registration and key counts of these files. It does not contain a native-speaker review record for the Arabic and Turkish strings, so this page claims the engineering facts, coverage and registration, and makes no claim about a review process the record does not show.",
        ],
        outcome: [
          "All five pull requests merged between 31 January and 5 February 2026: #622 and #627 in the scanner, #659 in the CLI, #517 in js-x-ray and #631 in the scanner. Arabic and Turkish are now selectable languages across the scanner, the CLI and the js-x-ray warning texts, language activation works in a single call, and the i18n documentation page opens on the section its tab advertises.",
        ],
        lesson: [
          "The thread teaches one i18n lesson with three data points: in a multi-repository ecosystem, a language is not added once. Each package owns a registration mechanism, a type and a test suite, and the language only truly exists when all three agree in every repository. The two small fixes carry the second lesson: adding languages exercises code paths, activation and generated pages, that the original two languages never stressed, and the defects surface exactly there.",
        ],
      },
    },

    "pr-767": {
      title: "Refusing to start on the wrong Node.js: a version guard for the NodeSecure CLI",
      metaTitle: "Node.js Version Guard for the NodeSecure CLI | Hamed Mohamed",
      metaDescription:
        "How Hamed Mohamed added a startup version guard to the NodeSecure CLI: a lightweight ESM entry file reads the engines range from package.json and checks the running Node.js version with semver before the CLI code loads.",
      tldr: "Hamed Mohamed contributed a startup version guard to the NodeSecure CLI, merged as PR #767 on 16 June 2026, his most recent merged pull request in the project. Both CLI bin entries now point to a lightweight entry file, bin/check-and-run.js, whose only static import is semver; it reads the supported range from package.json engines, checks the running version, and only then dynamically imports the original entry point, so an unsupported runtime fails at the front door with the version as the stated cause.",
      changed:
        "Both bin entries (node-secure and nsecure) now point to a new lightweight entry file, bin/check-and-run.js, which validates the running Node.js version against the engines range with semver.satisfies and then dynamically imports the original entry point.",
      sections: {
        problem: [
          "The PR body is one line: add an early Node.js version check. My own documented comment in the discussion, dated 13 June 2026, names the heart of the problem: my concern was that the version check must run before the static imports. The CLI's package.json declares engines.node as the required version range, but the bin entries pointed directly at bin/index.js, so any check placed inside the main entry point itself would execute only after that entry's files and dependencies had already loaded.",
        ],
        role: [
          "I implemented the wrapper, the bin rewiring and the tests. The final form of the wrapper was produced in open discussion: the maintainer fraxken corrected my module format and supplied the JSON loading syntax, and a community reviewer, rupayon123, proposed an alternative that was considered and set aside in the same thread.",
        ],
        constraints: [
          "The check had to run before the CLI's static imports resolved. In ESM, static imports are resolved before the module body executes, so a guard that must precede a heavy entry point has to live in a separate lightweight entry file, with the original entry loaded by dynamic import after the guard passes.",
          "The supported range had to come from package.json engines, the declaration that already exists, so the guard and the published requirement can never drift apart.",
        ],
        approach: [
          "The new entry file is bin/check-and-run.js, and both bin entries in package.json, node-secure and nsecure, now point to it instead of bin/index.js. Its sequence is documented line by line in the final diff: its only static import is semver; it loads package.json by dynamic import with a JSON import attribute, await import(\"../package.json\", { with: { type: \"json\" } }); it compares process.versions.node against packageJSON.engines.node through semver.satisfies; if the check fails it prints an error message containing the required range and the current version and exits with process.exit(1); if it passes, it runs await import(\"./index.js\").",
          "The JSON import attribute form was fraxken's literal suggestion in the discussion, with ready code, dated 13 June 2026. Reading the range from package.json at runtime means a future engines change updates the guard automatically, with no second copy of the range to keep in sync.",
        ],
        review: [
          "Two alternatives were considered in the open and set aside, both documented. The first was my own submitted form: I had implemented the wrapper in CommonJS, and fraxken asked directly whether there was any specific reason I forced CommonJS instead of implementing the same in ESM. The package is itself ESM, its package.json carries \"type\": \"module\", so a CommonJS wrapper would have been a foreign body in an ESM package.",
          "The second came from the community reviewer rupayon123, who proposed an ESM alternative using createRequire to read package.json, with complete code, keeping the guard before the entry point without CommonJS. fraxken replied that createRequire is not needed, that the type json form with ESM dynamic import does the job, and sent the final formulation. My documented reply in the same thread agreed with the reasoning: the core concern was the timing of the check before the static imports, the dynamic import solves it cleanly, and I accepted the type json form over createRequire and pushed the change. The final diff confirms the change was actually made.",
        ],
        outcome: [
          "The PR merged on 16 June 2026 in 3 commits, closing issue #763. The wrapper itself is tested, not only the entry point: the diff carries new and modified test files, test/process/check-and-run.js and test/commands/bin.test.js. One documented process note: the changeset bot warned that the PR had no changeset and that merging would not trigger a version bump, and the PR record shows no maintainer objection to that before the merge. It is the only one of my sixteen NodeSecure pull requests opened and merged in June 2026; the other fifteen landed in January and February.",
        ],
        lesson: [
          "The record documents the ESM execution-order mechanism as this PR applied it: static imports resolve before a module's body runs, so a guard that must precede a heavy entry point lives in its own lightweight entry file, and the original entry loads by dynamic import only after the guard passes. It also documents that an open discussion, contributor, community reviewer and maintainer in one comment thread between 8 and 13 June 2026, can produce the final form of a solution.",
        ],
      },
    },
  },
};
