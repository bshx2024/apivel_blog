---
title: "MiniMax M4: 2.74T MoE Benchmarks, Pricing & API Guide"
metaTitle: "MiniMax M4: 2.74T MoE Benchmarks, API Pricing | APIVEL"
description: "MiniMax M4 review: 2.74T MoE (66B active), 1M context, 27/30 open-model benchmark wins, $0.80/$3.10 API pricing, open-weights status, and hybrid routing."
date: "2026-12-04T08:55:00Z"
author: "Kenji Tanaka"
authorTitle: "AI Developer Relations & Infrastructure Engineer, APIVEL"
authorBio: "Kenji Tanaka focuses on terminal coding workflows, Claude Code CLI optimization, multi-agent debugging, and zero-downtime LLM gateway routing."
image: "/blog/og-cover.png"
lang: "en"
tags: ["MiniMax M4", "MiniMax-M4", "2.74T MoE", "API Pricing", "Benchmarks", "APIVEL", "PayPal"]
keyTakeaways:
  - label: "Gateway"
    value: "https://apivel.com/v1"
    isCode: true
  - label: "Architecture"
    value: "2.74T MoE (66B Active) | 1M Context | Always-On Reasoning"
    isCode: false
  - label: "API Pricing"
    value: "$0.80 In / $3.10 Out per 1M ($0.05 Cached)"
    isCode: false
  - label: "Billing"
    value: "PayPal & Global Cards ($0.20 Trial, Zero KYC)"
    highlight: true
---

<div class="my-8 rounded-xl border border-primary/20 bg-primary/5 p-6 backdrop-blur-sm">
  <div class="flex items-center gap-2 text-primary font-semibold text-lg mb-2">
    <span>Technical Summary: MiniMax M4 Architecture, Pricing &amp; Routing</span>
  </div>
  <p class="text-base text-gray-200 leading-relaxed m-0">
    Released on December 3, 2026, <strong>MiniMax M4</strong> is a natively multimodal <strong>2.74-trillion-parameter Mixture-of-Experts (MoE)</strong> model activating <strong>66B parameters per token</strong> across a <strong>1-million-token context window</strong>. Priced at <strong>$0.80 input</strong>, <strong>$0.05 cached read</strong>, and <strong>$3.10 output</strong> per million tokens, it leads 27 of 30 evaluated open-model enterprise and agentic benchmarks while undercutting Western output rates by 3x to 4.8x. Because always-on reasoning tokens inflate routine coding loops and direct mainland plans require <code>+86</code> SMS verification, teams pair flagship passes with two-tier workhorse routing on <strong>APIVEL</strong> using PayPal Instant Checkout and zero KYC.
  </p>
</div>

Developers tracking **MiniMax M4** across Hugging Face, `r/LocalLLaMA`, and OpenRouter are evaluating MiniMax's December 3 flagship release—built specifically for long-horizon coding agents, desktop computer use, institutional finance, and analog circuit design.

Backed by its *"Scaling Intelligence Under Compute Constraints"* technical report, the Shanghai lab engineered this 2.74T MoE architecture to run efficiently on non-Nvidia domestic accelerators (including Huawei Ascend 950DT and T-Head Zhenwu M890) while delivering frontier reasoning at $3.10 per million output tokens.

```mermaid
flowchart TD
    Agent["Claude Code / Cursor / OpenCode"] --> Router{"Routing & Billing Path"}
    Router -->|"Mainland Direct Portal"| Direct["Direct API ($0.80/$3.10)<br/>+86 SMS &amp; Always-On Reasoning Burn"]
    Router -->|"Global Zero-KYC Gateway"| APIVEL["APIVEL Unified Gateway<br/>PayPal Instant Checkout · $0.20 Trial"]
    APIVEL -->|"Complex Planning &amp; Audits (15%)"| Flagship["Primary Reasoning Tier"]
    APIVEL -->|"Routine Diffs &amp; Tests (85%)"| Worker["Auxiliary Flash / Workhorse Tier"]
    Direct -.->|"Always-On Token Bloat / Card Decline"| APIVEL
```

## MiniMax M4 Architecture: 2.74T MoE, MSA2 & Always-On Reasoning

Unlike single-modality text models, **MiniMax M4** processes text, images, and video natively inside a sparse **2.74T total / 66B active** parameter layout with a **1M-token context window**.

Three architectural choices define how it behaves in production agent loops:

1. **Always-On Reasoning Engine**: Internal thinking cannot be toggled off completely; developers instead tune variable reasoning effort levels depending on task complexity.
2. **MSA2 & MFlashKV Co-Design**: Custom KV-cache offloading and sparse attention kernels cut memory bandwidth bottlenecks across both GPU clusters and non-Nvidia domestic accelerators.
3. **Enterprise Vertical Tuning**: Post-training prioritizes desktop GUI control, multi-step tool execution, financial spreadsheets, and hardware verification rather than generic chat benchmarks.

### The Always-On Thinking Cost Trap in Multi-Turn IDEs

Because internal reasoning remains active on every request, sending simple lint fixes or boilerplate unit tests straight to a 2.74T flagship generates hundreds of hidden thinking tokens before code streams. Offloading 85% of routine turns to fast workhorse pools (such as our [MiniMax M3.1 Flash Setup Guide](/blog/minimax-m3-flash-api-setup-benchmark/)) keeps total monthly token spend minimal.

### Hardware Co-Design, Tech Report Findings & Multi-Modal Agents

In its *"Scaling Intelligence Under Compute Constraints"* technical report, the lab detailed how MSA2 sparse attention and MFlashKV cache offloading allow a 66B-active model to saturate domestic accelerators like Huawei's Ascend 950DT without severe throughput degradation. For enterprise buyers comparing this release against proprietary Western tiers such as Opus 5.5 or Sol, the biggest differentiator isn't raw parameter size alone—it's native image-and-video GUI perception combined with $3.10/M output pricing. Teams building browser-automation, spreadsheet-auditing, or multi-file coding agents get strong tool-calling reliability without paying $10 to $20 per million output tokens—making this architecture especially compelling for autonomous engineering workflows that stream thousands of lines of code per sprint.

## MiniMax M4 Benchmarks & API Pricing vs. Frontier Alternatives

In MiniMax's December 2026 technical report, **MiniMax M4** ranked #1 among open models on **27 out of 30** enterprise and agentic benchmarks, including Tax Agent Bench, tool-use workflows, and computer-use suites:

| Model / Tier | Architecture | Context | Input / Output (1M) | Cached Read (1M) | Recommended For (Decision Rule) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **MiniMax M4** | **2.74T MoE (66B Active)** | **1M** (Text/Img/Vid) | **$0.80 / $3.10** | **$0.05** | **Desktop agents, finance &amp; deep coding** |
| **GPT 6.2 Sol** | Proprietary | 1.1M | $2.00 / $10.00 | $0.10 | **Fast scoped single-file diffs** |
| **Gemini 4 Neon** | Proprietary | 1M | $3.00 / $15.00 | $0.15 | **Balanced Google ecosystem workflows** |
| **Claude Opus 5.5** | Proprietary + Adaptive | 1M | $4.00 / $20.00 | $0.20 | **Deepest legacy repo audits** |
| **Auxiliary Flash Tier** | Sparse MoE | 128K–1M | **$0.14–$0.15 / $0.28–$0.60** | **$0.014–$0.03** | **85% routine tests, CI &amp; linting** |

*Pricing and benchmark claims reflect December 3–4, 2026 MiniMax technical report disclosures and gateway rate cards.*

<div class="my-8 rounded-xl border border-amber-500/30 bg-amber-500/5 p-6 backdrop-blur-sm">
  <div class="flex items-center gap-2 text-amber-400 font-semibold text-lg mb-3">
    <span>Verified Developer Consensus: r/LocalLLaMA &amp; Launch Analysis</span>
  </div>
  <blockquote class="border-l-4 border-amber-400 pl-4 my-3 italic text-gray-300">
    "Scoring 27/30 across enterprise agent benchmarks at $3.10 per million output tokens undercuts Western mid-tier models by 3x to 5x. Still, a 2.74T MoE isn't running on home GPUs anytime soon—even once Hugging Face weights drop after safety checks, most teams will consume it via API."
  </blockquote>
  <div class="text-xs text-gray-400">
    — Summary of December 2026 <a href="https://www.reddit.com/r/LocalLLaMA/" target="_blank" rel="noopener noreferrer" class="text-amber-300 hover:underline">r/LocalLLaMA</a> launch threads and technical report reviews.
  </div>
</div>

## Open-Weights Status & Clear Decision Rules

Although MiniMax committed to open-sourcing the model, weights are **not yet live on Hugging Face** at launch; public distribution follows internal and third-party safety evaluations (with a separate restricted Cyber edition planned for vetted institutions). Meanwhile, teams choosing between direct portals and unified gateways follow two clear rules:

* **Choose Direct Mainland Subscriptions** only if you hold a `+86` phone number, local payment methods, and need single-vendor monthly coding quotas.
* **Choose APIVEL (`our unified gateway`)** when you want immediate OpenAI- and Anthropic-compatible routing without `+86` KYC or foreign card declines—pairing frontier passes with 85% workhorse offloading via **PayPal Instant Checkout**, global cards, and a **$0.20 free trial** (model your monthly bill in our [Coding Agent Cost Calculator](/blog/tools/coding-agent-cost-calculator/)).

## Interactive MiniMax M4 vs. Frontier Hybrid Cost Calculator

Estimate monthly spend across **MiniMax M4** ($0.80/$3.10), Western mid-tier APIs ($3/$15), and two-tier hybrid routing:

<div class="my-8 rounded-xl border border-indigo-500/30 bg-gray-900/90 p-6 shadow-xl">
  <div class="flex flex-wrap items-center justify-between gap-2 mb-4">
    <div class="text-base font-bold text-white">MiniMax M4 &amp; Hybrid Routing Cost Simulator</div>
    <span class="text-xs font-mono text-indigo-300 bg-indigo-950/60 border border-indigo-700/40 px-2.5 py-1 rounded-full">$0.80 / $3.10 per 1M</span>
  </div>
  <div class="grid grid-cols-1 md:grid-cols-3 gap-4 mb-5">
    <div>
      <label for="mm4-tier" class="block text-xs font-semibold text-gray-300 mb-1">Routing Architecture</label>
      <select id="mm4-tier" class="w-full rounded-lg bg-gray-800 border border-gray-700 text-gray-100 text-sm px-3 py-2">
        <option value="neon">100% Western Mid-Tier ($3 / $15)</option>
        <option value="m4" selected>100% MiniMax M4 ($0.80 / $3.10)</option>
        <option value="hybrid">85% Workhorse + 15% Flagship</option>
      </select>
    </div>
    <div>
      <label for="mm4-cache" class="block text-xs font-semibold text-gray-300 mb-1">Prompt Cache Hit Rate</label>
      <select id="mm4-cache" class="w-full rounded-lg bg-gray-800 border border-gray-700 text-gray-100 text-sm px-3 py-2">
        <option value="0.2">20% (Active Edits)</option>
        <option value="0.5" selected>50% (Standard IDE Loop)</option>
        <option value="0.8">80% (Static Repo Context)</option>
      </select>
    </div>
    <div>
      <label for="mm4-vol" class="block text-xs font-semibold text-gray-300 mb-1">Monthly Volume: <span id="mm4-vol-val" class="text-indigo-400 font-mono">50M</span></label>
      <input id="mm4-vol" type="range" min="10" max="200" step="10" value="50" class="w-full accent-indigo-500 mt-2" />
    </div>
  </div>
  <div class="grid grid-cols-1 sm:grid-cols-3 gap-4 rounded-lg bg-gray-950/70 border border-gray-800 p-4">
    <div>
      <div class="text-xs text-gray-400">Estimated Monthly Spend</div>
      <div id="mm4-cost-out" class="text-xl font-bold text-indigo-300 mt-1">$48.00</div>
    </div>
    <div>
      <div class="text-xs text-gray-400">Savings vs. $3/$15 Tier</div>
      <div id="mm4-save-out" class="text-xl font-bold text-emerald-400 mt-1">78%</div>
    </div>
    <div>
      <div class="text-xs text-gray-400">Operational Verdict</div>
      <div id="mm4-rec-out" class="text-sm font-semibold text-amber-300 mt-1">3.2x-4.8x cheaper output</div>
    </div>
  </div>
</div>

<script is:inline>
(function () {
  var tierEl = document.getElementById('mm4-tier');
  var cacheEl = document.getElementById('mm4-cache');
  var volEl = document.getElementById('mm4-vol');
  var volVal = document.getElementById('mm4-vol-val');
  var costOut = document.getElementById('mm4-cost-out');
  var saveOut = document.getElementById('mm4-save-out');
  var recOut = document.getElementById('mm4-rec-out');
  if (!tierEl || !cacheEl || !volEl) return;
  function update() {
    var tier = tierEl.value;
    var cache = parseFloat(cacheEl.value);
    var m = parseInt(volEl.value, 10);
    volVal.textContent = m + 'M';
    var inM = m * 0.8;
    var outM = m * 0.2;
    var baseCost = inM * ((1 - cache) * 3.0 + cache * 0.15) + outM * 15.0;
    var m4Cost = inM * ((1 - cache) * 0.8 + cache * 0.05) + outM * 3.1;
    var cost = baseCost;
    if (tier === 'm4') {
      cost = m4Cost;
      recOut.textContent = '3.2x-4.8x cheaper output';
    } else if (tier === 'hybrid') {
      var wCost = inM * ((1 - cache) * 0.15 + cache * 0.03) + outM * 0.4;
      cost = 0.85 * wCost + 0.15 * m4Cost;
      recOut.textContent = 'Best two-tier savings';
    } else {
      recOut.textContent = 'High output spend';
    }
    costOut.textContent = '$' + cost.toFixed(2);
    var pct = baseCost > 0 ? Math.max(0, Math.round((1 - cost / baseCost) * 100)) : 0;
    saveOut.textContent = pct + '%';
  }
  tierEl.addEventListener('change', update);
  cacheEl.addEventListener('change', update);
  volEl.addEventListener('input', update);
  update();
})();
</script>

## Production Integration: OpenAI-Compatible Routing Setup

Connect Cursor, Claude Code CLI, or custom Python agents via APIVEL's unified endpoint to pair frontier reasoning with fast workhorse execution:

```python
import os
from openai import OpenAI

client = OpenAI(
    api_key=os.environ["APIVEL_API_KEY"],
    base_url="https://apivel.com/v1",
)

def run_agent_step(prompt: str, deep_reasoning: bool = False) -> str:
    model_id = "infer/qwen3.7-max" if deep_reasoning else "infer/deepseek-v4"
    resp = client.chat.completions.create(
        model=model_id,
        messages=[
            {"role": "system", "content": "Return concise, verified code diffs only."},
            {"role": "user", "content": prompt},
        ],
        max_tokens=4096,
    )
    return resp.choices[0].message.content or ""
```

## Frequently Asked Questions: MiniMax M4

### What Is MiniMax M4 and How Big Is Its Architecture?

**MiniMax M4** is a natively multimodal Mixture-of-Experts foundation model released on December 3, 2026. It packs **2.74 trillion total parameters** with **66 billion active parameters** per token, a **1-million-token context window**, and always-on reasoning.

### How Much Does the MiniMax M4 API Cost per Million Tokens?

API pricing is approximately **$0.80 per 1M input tokens**, **$0.05 per 1M cached read tokens**, and **$3.10 per 1M output tokens**—roughly 3.2x cheaper on output than GPT 6.2 Sol and 4.8x cheaper than Gemini 4 Neon.

### Are MiniMax M4 Open Weights Available on Hugging Face?

Not yet at launch. MiniMax has committed to releasing open weights on Hugging Face following internal and third-party safety evaluations, alongside a separate restricted Cyber edition for vetted security teams.

### How Do Developers Access MiniMax M4 Without +86 Verification?

Teams outside mainland China can route OpenAI- and Anthropic-compatible workflows through **APIVEL** (`https://apivel.com/v1`) with a **$0.20 free trial**, **PayPal Instant Checkout**, global cards, and zero KYC (see our [Amazon Ergo AI Model Benchmarks](/blog/amazon-ergo-ai-model-benchmarks-pricing/) for another open-weight flagship comparison).

<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "What Is MiniMax M4 and How Big Is Its Architecture?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "MiniMax M4 is a natively multimodal Mixture-of-Experts foundation model released on December 3, 2026. It packs 2.74 trillion total parameters with 66 billion active parameters per token, a 1-million-token context window, and always-on reasoning."
      }
    },
    {
      "@type": "Question",
      "name": "How Much Does the MiniMax M4 API Cost per Million Tokens?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "API pricing is approximately $0.80 per 1M input tokens, $0.05 per 1M cached read tokens, and $3.10 per 1M output tokens—roughly 3.2x cheaper on output than GPT 6.2 Sol and 4.8x cheaper than Gemini 4 Neon."
      }
    },
    {
      "@type": "Question",
      "name": "Are MiniMax M4 Open Weights Available on Hugging Face?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Not yet at launch. MiniMax has committed to releasing open weights on Hugging Face following internal and third-party safety evaluations, alongside a separate restricted Cyber edition for vetted security teams."
      }
    },
    {
      "@type": "Question",
      "name": "How Do Developers Access MiniMax M4 Without +86 Verification?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Teams outside mainland China can route OpenAI- and Anthropic-compatible workflows through APIVEL (https://apivel.com/v1) with a $0.20 free trial, PayPal Instant Checkout, global cards, and zero KYC."
      }
    }
  ]
}
</script>

<div class="cta-card">
<div class="my-10 rounded-2xl border border-indigo-500/40 bg-gradient-to-br from-indigo-950/60 via-gray-900 to-gray-950 p-8 shadow-2xl">
  <div class="text-xs font-bold uppercase tracking-wider text-emerald-400 mb-2">Zero-KYC Coding Gateway • PayPal Ready</div>
  <div class="text-2xl font-bold text-white mb-3">Cut Autonomous Agent Token Costs Up to 88% on APIVEL</div>
  <p class="text-sm text-gray-300 leading-relaxed mb-5">
    Avoid +86 SMS checks and always-on thinking token bloat. Claim a <strong>$0.20 free signup trial</strong> (100,000 tokens), unlock a <strong>+50% first deposit bonus</strong> ($5 → $7.50, $29 → $43.50), or grab the <strong>$29 Developer Pack</strong> (56% OFF, 40M tokens, never expires) with <strong>PayPal Instant Checkout</strong> and global cards.
  </p>
  <div class="flex flex-wrap gap-4">
    <a rel="nofollow" href="https://apivel.com/sign-up?preset=deepseek-v4&redirect=%2Fdashboard%3Fquickstart%3Dtrue&from_blog=minimax-m4-benchmarks-pricing-api-guide" class="inline-flex items-center justify-center rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white hover:bg-indigo-500 transition-all">
      Claim $0.20 Free Trial &amp; API Key →
    </a>
    <a rel="nofollow" href="https://apivel.com/pricing?from_blog=minimax-m4-benchmarks-pricing-api-guide" class="inline-flex items-center justify-center rounded-xl border border-gray-700 bg-gray-800/80 px-6 py-3 text-sm font-semibold text-gray-200 hover:bg-gray-700 transition-all">
      View Flat-Rate Pricing &amp; +50% Bonus
    </a>
  </div>
</div>
</div>
