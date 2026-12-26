---
title: "Kimi K3.2 Flash: API Pricing, Size, Context & Benchmarks"
metaTitle: "Kimi K3.2 Flash: API Pricing, Size & Specs | APIVEL"
description: "Kimi K3.2 Flash Moonshot AI model guide: Dec 22 release, $0.30/$1.20 API pricing, $0.006 cached read, 1M context, size & weights status, and AA 43."
date: "2026-12-22T16:22:00Z"
author: "Priya Sharma"
authorTitle: "AI Performance & Distributed Computing Engineer, APIVEL"
authorBio: "Priya Sharma specializes in foundation model benchmarks, Terminal-Bench and SWE-bench reproduction, inference throughput optimization, and multi-model gateway architectures."
image: "/blog/og-cover.png"
lang: "en"
tags: ["Kimi K3.2 Flash", "Moonshot AI", "API Pricing", "1M Context", "APIVEL"]
keyTakeaways:
  - label: "Release & Status"
    value: "Dec 22, 2026 | Live on Kimi.ai/Work/Code; public API & weights soon"
    isCode: false
  - label: "Announced Pricing"
    value: "$0.30 In / $1.20 Out | $0.006 Cached Read (~98% discount)"
    isCode: false
  - label: "Context & Score"
    value: "1M context | text, image, video | AA Index v5.1 ~43"
    isCode: false
  - label: "Live Fallback"
    value: "Call Moonshot's live Pro endpoint on APIVEL ($0.20 Trial, PayPal)"
    highlight: true
---

<div class="my-8 rounded-xl border border-primary/20 bg-primary/5 p-6 backdrop-blur-sm">
  <div class="flex items-center gap-2 text-primary font-semibold text-lg mb-2">
    <span>Quick Verdict: Kimi K3.2 Flash Release, Pricing &amp; Availability</span>
  </div>
  <p class="text-sm text-muted-foreground leading-relaxed m-0">
    <strong>Kimi K3.2 Flash</strong> (launched December 22, 2026) is Moonshot AI's first lightweight multimodal worker built for high-frequency agentic coding across a <strong>1M context window</strong> (text, image, and video). Announced API pricing sits at <strong>$0.30/$1.20</strong> per million tokens with an aggressive <strong>$0.006</strong> cached input rate (~98% off), scoring <strong>~43</strong> on Artificial Analysis Intelligence Index v5.1—roughly matching Moonshot's Pro tier at max effort for one-eighth the output price. Consumer apps are live now; public API and open weights arrive in the coming weeks. Call live Moonshot endpoints today via <a href="https://apivel.com/pricing?from_blog=kimi-k3-2-flash-api-pricing-specs-guide">APIVEL</a>.
  </p>
  <p class="text-xs text-muted-foreground mt-3 mb-0">
    <em>Disclosure: APIVEL operates an LLM API gateway; Moonshot announcements &amp; OpenRouter registry checks verified Dec 22, 2026.</em>
  </p>
</div>

Tracking **Kimi K3.2 Flash** gives engineering teams a rare cost shift: near-flagship agentic throughput at `$0.30/$1.20` with sub-cent cached reads (`$0.006/1M`).

Rolled out immediately inside `Kimi.ai`, `Kimi Work`, `Kimi Code`, and Moonshot's mobile apps, the checkpoint targets everyday repository edits, screenshot triage, and video parsing while running efficiently on domestic accelerators including Huawei Ascend 950DT and Alibaba T-Head Zhenwu M890 chips.

```mermaid
flowchart LR
    A["CLI / IDE Agent"] -->|"Everyday PRs &amp; Video ($0.30/$1.20)"| B["Moonshot Fast Tier (1M Ctx)"]
    A -->|"Immediate Live API Today"| C["APIVEL Router (apivel.com/v1)"]
    C -->|"Deep Refactors"| D["K3.1 Pro (Live)"]
    C -->|"80% Budget Subtasks"| E["Workhorse ($0.25/$0.80)"]
    B -.->|"Pending Public API &amp; Weights"| C
```

## Kimi K3.2 Flash Specs: Pricing, Size & Context

Comparing announced specs against Moonshot's live OpenRouter registry entries highlights how dramatically this tier undercuts older flagships:

| Dimension | New Fast Tier (Dec 22) | Kimi K3.1 Pro (Live) | DeepSeek V4 Flash | Best For |
| :--- | :--- | :--- | :--- | :--- |
| **Input / Output (1M)** | **$0.30 / $1.20** | **$0.30 / $8.00** *(Oct list $2/$10)* | **$0.09 / $0.18** *(v4.1-1214: $0.01/$0.12)* | High-frequency agents |
| **Cached Input (1M)** | **$0.006** (~98% off) | **$0.15** *(OpenRouter live)* | **$0.018** *(v4.1-1214: $0.09)* | Multi-turn repo loops |
| **Context Window** | **1,000,000 (1M)** | 1,048,576 (1M) | **1,048,576 (1M)** | Whole-codebase scans |
| **Modalities** | **Text, image, video** | Text, image, video | Text / image | Multimodal triage |
| **Parameter Size / Weights** | Undisclosed (soon) | 2.8T MoE (104B act.) | Open weights | Self-hosting planning |
| **AA Index v5.1** | **~43** | ~43 (max effort) | Lower tier | Coding-per-dollar |
| **API Availability** | Coming weeks | **Live now** | **Live now** | Immediate production |

*Pricing audit note (Dec 25, 2026): `moonshotai/kimi-k3.1-pro` and `deepseek/deepseek-v4-flash` figures updated to match OpenRouter's live `/api/v1/models` API.*

For deep dives on Moonshot's existing live endpoint, read our <a href="/blog/kimi-k3-1-pro-pricing-benchmarks-api-access/">Kimi K3.1 Pro API guide</a>, our <a href="/blog/hy4-1-flash-api-pricing-specs-benchmarks/">Tencent HY 4.1 Flash pricing guide</a>, our <a href="/blog/ling-3-3-flash-api-pricing-specs-benchmarks/">Ant Group Ling 3.3 Flash guide</a>, and our <a href="/blog/kimi-k3-1-vs-claude-opus-5-5-benchmarks/">K3.1 vs Claude Opus 5.5 benchmarks</a>.

## Size, Weights & Early Developer Caveats

Three practical realities matter before migrating production pipelines today:

* **Model Size & Open-Weight ETA**: Searchers looking up **size** and local VRAM needs should note Moonshot has not yet published the exact total/active parameter count or download footprint on Hugging Face. Both public API keys and open weights are announced for rollout "in the coming weeks," and OpenRouter's live catalog still lists `moonshotai/kimi-k3.1-pro` only as of December 22, 2026.
* **Domestic Chip Optimization**: Early engineering notes emphasize training and serving optimizations for Huawei Ascend 950DT and Alibaba T-Head Zhenwu M890 hardware—signaling strong throughput efficiency once weights drop.
* **Known Limitations**: Moonshot documents three quirks: verbose "over-explaining" responses, overthinking when pushed to max reasoning effort, and occasional scope-creep outside target directories without strict path rules in system prompts.

<div class="my-6 rounded-xl border border-amber-500/30 bg-amber-500/5 p-5">
  <div class="font-bold text-amber-300 text-sm uppercase tracking-wider mb-2">Early Community &amp; Release Signal</div>
  <p class="text-sm text-gray-200 italic mb-2">
    "Matching the Pro tier's ~43 intelligence score at $0.30/$1.20 with $0.006 cache reads makes this a serious daily agent worker—just add strict directory guards so it stops editing outside your target folder."
  </p>
  <p class="text-xs text-muted-foreground m-0">
    Synthesized from <a href="https://kimi.ai/" target="_blank" rel="noopener noreferrer">Kimi.ai release notes</a>, <a href="https://www.reddit.com/r/LocalLLaMA/" target="_blank" rel="noopener noreferrer">r/LocalLLaMA</a> &amp; <a href="https://openrouter.ai/" target="_blank" rel="noopener noreferrer">OpenRouter registry checks</a> (Dec 22, 2026).
  </p>
</div>

## Interactive API & Cache Savings Calculator

Model monthly spend comparing the announced `$0.30/$1.20` fast tier (`$0.006` cached), the live Pro tier (`$2.00/$10.00`), and an 80/20 hybrid routing workflow.

<div class="my-6 rounded-xl border border-primary/30 bg-card p-5" id="kf32-calc">
  <div class="font-bold text-white text-base mb-3">Moonshot Fast vs. Pro Cost Estimator</div>
  <div class="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
    <div>
      <label for="kf-vol" class="block text-xs font-medium text-muted-foreground mb-1">Volume (M / mo)</label>
      <input id="kf-vol" type="number" min="1" max="5000" value="50" class="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-white" />
    </div>
    <div>
      <label for="kf-cache" class="block text-xs font-medium text-muted-foreground mb-1">Cache Hit Rate</label>
      <select id="kf-cache" class="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-white">
        <option value="0.5">50% Cached</option>
        <option value="0.8">80% Cached</option>
        <option value="0">0% Uncached</option>
      </select>
    </div>
    <div>
      <label for="kf-split" class="block text-xs font-medium text-muted-foreground mb-1">Pro Escalation Share</label>
      <select id="kf-split" class="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-white">
        <option value="0.2">20% Pro / 80% Fast</option>
        <option value="0.1">10% Pro / 90% Fast</option>
      </select>
    </div>
  </div>
  <button id="kf-run" type="button" class="rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground hover:opacity-90">Calculate</button>
  <div id="kf-out" class="mt-4 rounded-lg bg-background/80 p-3 text-sm text-gray-200 border border-border">
    50M/mo (50% cache, 80/20 split): Fast Only = <strong>$18.12/mo</strong> | Pro Only = <strong>$150.00/mo</strong> | 80/20 Hybrid = <strong>$44.50/mo</strong>.
  </div>
</div>

<script is:inline>
(function(){
  const btn = document.getElementById('kf-run');
  if(!btn) return;
  btn.addEventListener('click', function(){
    const m = Math.max(1, Number(document.getElementById('kf-vol').value) || 50);
    const hit = Number(document.getElementById('kf-cache').value) || 0;
    const proShare = Number(document.getElementById('kf-split').value) || 0.2;
    const inp = m * 0.8, out = m * 0.2;
    const fast = (inp*(1-hit)*0.30) + (inp*hit*0.006) + (out*1.20);
    const pro = (inp*(1-hit)*2.00) + (inp*hit*0.50) + (out*10.00);
    const hy = (fast*(1-proShare)) + (pro*proShare);
    document.getElementById('kf-out').innerHTML = m + 'M/mo (' + Math.round(hit*100) + '% cache): Fast Only = <strong>$' + fast.toFixed(2) + '/mo</strong> | Pro Only = <strong>$' + pro.toFixed(2) + '/mo</strong> | Hybrid = <strong>$' + hy.toFixed(2) + '/mo</strong>.';
  });
})();
</script>

**Reproducible baseline (50M, 80/20 in/out, 50% cache)**: Fast tier `(20M × $0.30) + (20M × $0.006) + (10M × $1.20) = $18.12/mo` vs. Pro `(20M × $2.00) + (20M × $0.50) + (10M × $10.00) = $150.00/mo` (`87.9%` lower on pure fast runs, `70.3%` lower with 20% Pro escalation).

## Production Python Failover Routing

While public `kimi-k3.2-flash` API endpoints roll out, wire your OpenAI-compatible client to call `infer/kimi-k3.1-pro` with automatic fallback to `infer/qwen3.7-max` via APIVEL:

```python
import os
from openai import OpenAI, APIStatusError

client = OpenAI(api_key=os.environ["APIVEL_API_KEY"], base_url="https://apivel.com/v1")

for model_id in ("infer/kimi-k3.1-pro", "infer/qwen3.7-max"):
    try:
        stream = client.chat.completions.create(
            model=model_id,
            messages=[
                {"role": "system", "content": "Only inspect or modify files inside ./src/api."},
                {"role": "user", "content": "Audit this route handler for missing retry timeouts."},
            ],
            stream=True,
            tools=[{"type": "function", "function": {"name": "flag_file", "parameters": {"type": "object", "properties": {"path": {"type": "string"}}}}}],
            timeout=60.0,
        )
        for chunk in stream:
            if chunk.choices and chunk.choices[0].delta.content:
                print(chunk.choices[0].delta.content, end="", flush=True)
        break
    except APIStatusError:
        continue
```

Checkout on `apivel.com/v1` supports **PayPal Instant Checkout**, global cards, zero KYC, and a `$0.20` free signup trial.

## Frequently Asked Questions

### What Is the Kimi K3.2 Flash Release Date and API Status?

Moonshot AI released it on December 22, 2026 inside `Kimi.ai`, `Kimi Work`, `Kimi Code`, and mobile apps. Public API endpoints and open weights are announced to follow in the coming weeks.

### How Much Does Kimi K3.2 Flash API Cost?

Announced API rates are `$0.30` input and `$1.20` output per million tokens, with cached reads dropping to `$0.006` per million (roughly a 98% discount)—about one-eighth the output price of Moonshot's Pro tier.

### What Is the Kimi K3.2 Flash Model Size?

Moonshot has not yet published exact parameter counts or GGUF quantization footprints. It is positioned as the company's first compact Flash tier under the 2.8T MoE `Pro` lineup, with open weights arriving soon.

### Does It Match the Prior Pro Tier on Benchmarks?

Yes on high-level tracking: Artificial Analysis Intelligence Index v5.1 places it near `~43`, matching the prior Pro flagship at max reasoning effort while running far cheaper per step—best paired with strict directory guardrails to prevent scope creep.

<div class="cta-card">
  <div class="text-xl font-bold text-white mb-2">Call Live Moonshot Models Without Waitlists — $0.20 Trial</div>
  <p class="text-sm text-gray-300 mb-4">
    <strong>$0.20 trial</strong>, <strong>+50% first deposit</strong> ($5->$7.50, $29->$43.50), or <strong>$29 Pack</strong> (56% OFF, 40M tokens). PayPal &amp; global cards, zero FX fees.
  </p>
  <div class="flex flex-wrap gap-3">
    <a href="https://apivel.com/sign-up?preset=infer/kimi-k3.1-pro&redirect=%2Fdashboard%3Fquickstart%3Dtrue&from_blog=kimi-k3-2-flash-api-pricing-specs-guide" class="cta-btn-primary">Start With $0.20 Free Trial →</a>
    <a href="https://apivel.com/pricing?from_blog=kimi-k3-2-flash-api-pricing-specs-guide" class="cta-btn-secondary">Compare Pricing &amp; $29 Pack</a>
  </div>
</div>

<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "What Is the Kimi K3.2 Flash Release Date and API Status?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Moonshot AI launched Kimi K3.2 Flash on December 22, 2026 on Kimi.ai, Kimi Work, Kimi Code, and mobile apps, with public API and open weights arriving in the coming weeks."
      }
    },
    {
      "@type": "Question",
      "name": "How Much Does Kimi K3.2 Flash API Cost?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Announced API pricing is $0.30 input, $1.20 output, and $0.006 cached input per million tokens (~98% cache discount)."
      }
    },
    {
      "@type": "Question",
      "name": "What Is the Kimi K3.2 Flash Model Size?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Exact parameter count and GGUF sizes have not been published yet; open weights are slated for release in the coming weeks."
      }
    },
    {
      "@type": "Question",
      "name": "Does It Match K3.1 Pro on Benchmarks?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Artificial Analysis Intelligence Index v5.1 places it around 43, matching Kimi K3.1 Pro at max reasoning effort for roughly one-eighth the output cost."
      }
    }
  ]
}
</script>
