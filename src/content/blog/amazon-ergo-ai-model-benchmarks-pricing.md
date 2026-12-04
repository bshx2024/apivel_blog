---
title: "Amazon Ergo AI Model: 1.1T MoE Benchmarks, Pricing & vs Opus 5.5"
metaTitle: "Amazon Ergo AI Model: Benchmarks, Pricing & API | APIVEL"
description: "Amazon Ergo AI model (Ergo 1.0) review: 1.1T MoE architecture, 74.2% DeepSWE vs Opus 5.5, $1/$3 Bedrock pricing, OpenRouter access, and hybrid routing."
date: "2026-12-02T14:45:00Z"
author: "Kenji Tanaka"
authorTitle: "AI Developer Relations & Infrastructure Engineer, APIVEL"
authorBio: "Kenji Tanaka focuses on terminal coding workflows, Claude Code CLI optimization, multi-agent debugging, and zero-downtime LLM gateway routing."
image: "/blog/og-cover.png"
lang: "en"
tags: ["Amazon Ergo", "Amazon Ergo AI Model", "Ergo 1.0", "Amazon Bedrock", "Opus 5.5", "APIVEL", "PayPal"]
keyTakeaways:
  - label: "Gateway"
    value: "https://apivel.com/v1"
    isCode: true
  - label: "Architecture"
    value: "1.1T MoE (55B Active) | 1M Context | 128K Output"
    isCode: false
  - label: "Bedrock Pricing"
    value: "$1/$3 per 1M Tokens ($0.03 Cached) | 400-2,200 tok/s"
    isCode: false
  - label: "Billing"
    value: "PayPal & Global Cards ($0.20 Trial, Zero KYC)"
    highlight: true
---

<div class="my-8 rounded-xl border border-primary/20 bg-primary/5 p-6 backdrop-blur-sm">
  <div class="flex items-center gap-2 text-primary font-semibold text-lg mb-2">
    <span>Technical Summary: Amazon Ergo AI Model (Ergo 1.0)</span>
  </div>
  <p class="text-base text-gray-200 leading-relaxed m-0">
    The <strong>Amazon Ergo AI model</strong> (Ergo 1.0)—unrelated to ergonomic office gear sold on Amazon—is a <strong>1.1-trillion-parameter open-weights Mixture-of-Experts (MoE)</strong> model with <strong>55B active parameters</strong>, a <strong>1M-token context window</strong>, and 128K max output. Engineered for software agents, it scores <strong>74.2% on DeepSWE</strong> and runs at 400–2,200 output tokens/sec on AWS Trainium3 at $1/$3 per million tokens ($0.03 cached). While Hugging Face weights require multi-GPU enterprise clusters and AWS Bedrock requires IAM/account setup, developers can route coding agents through <strong>APIVEL</strong>'s unified cloud gateway with zero KYC and PayPal Instant Checkout.
  </p>
</div>

Developers tracking the **Amazon Ergo AI model** across Hugging Face, `r/LocalLLaMA`, and Artificial Analysis are evaluating Amazon Frontier Model Research's strongest open-weight coding release to date. Built specifically for multi-step repository engineering, Ergo 1.0 pairs a 1M context window with aggressive AWS Trainium3 inference speeds.

Before migrating Claude Code CLI, OpenCode, or Cursor pipelines onto this 1.1T MoE release, however, engineering teams need clarity on where it beats closed flagships like Claude Opus 5.5—and where long-horizon benchmarks, self-hosting VRAM limits, and AWS onboarding friction still get in the way.

```mermaid
flowchart TD
    Agent["Claude Code CLI / Cursor / OpenCode"] --> Route{"Deployment & Routing Path"}
    Route -->|"AWS Enterprise Account"| Bedrock["Amazon Bedrock ($1/$3 · Trainium3)<br/>Requires AWS IAM & Quota Setup"]
    Route -->|"Global Zero-KYC Gateway"| APIVEL["APIVEL Unified Gateway<br/>PayPal Instant Checkout · $0.20 Trial"]
    APIVEL -->|"Complex Agentic Edits"| Frontier["Primary Coding Tier"]
    APIVEL -->|"85% Routine Tests & Linting"| Worker["Auxiliary Workhorse Tier"]
    Bedrock -.->|"IAM Friction / Region Throttles"| APIVEL
```

## Amazon Ergo AI Model Architecture: 1.1T MoE & Trainium3 Speed

The **Amazon Ergo AI model** uses a sparse Mixture-of-Experts transformer with **1.1 trillion total parameters** and **55 billion active parameters** per forward pass. Amazon released BF16, MXFP8, and MXFP4 checkpoints on Hugging Face alongside native Amazon Bedrock hosting on Nitro-isolated AWS Trainium3 hardware.

Key operational specs from Amazon's launch disclosures include:

1. **Context & Output**: Supports a **1,048,576-token context window** and up to **128K output tokens**, retaining full monorepo trees without aggressive truncation.
2. **Inference Throughput**: Delivers **400+ output tokens/sec** on standard Bedrock endpoints and scales up to **2,200 output tokens/sec** in Trainium3SR Turbo mode.
3. **Cache Economics**: Standard Bedrock rates sit at **$1 input / $3 output** per million tokens, dropping cached prompt reads to **$0.03 per million tokens** (a 97% input discount).

## Benchmarks & Pricing: Amazon Ergo vs. Opus 5.5 & Open Weights

On coding evaluations, **Amazon Ergo** leads U.S. open-weight releases on public SWE tasks while trailing proprietary flagships on internal long-horizon enterprise suites (see our [Claude Opus 5.5 Limits Guide](/blog/claude-opus-5-5-price-limits-claude-code/), [GLM 5.4 vs Claude Opus 5.5 Benchmarks](/blog/glm-5-4-vs-claude-opus-5-5-benchmarks/), [MiniMax M4 Benchmarks & Pricing](/blog/minimax-m4-benchmarks-pricing-api-guide/), and [Kimi K3.1 vs Opus 5.5 Benchmarks](/blog/kimi-k3-1-vs-claude-opus-5-5-benchmarks/) for full comparisons):

| Model / Endpoint | DeepSWE | FrontierSWE v2 | Input / Output (1M) | Speed (tok/s) | Recommended For (Decision Rule) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Amazon Ergo (Ergo 1.0)** | **74.2%** | **31.5%** | **$1 / $3** ($0.03 cache) | **400–2,200** | **High-speed Bedrock & open-weight agents** |
| **Claude Opus 5.5** | 71.3% | Higher (85.3% FMR) | $4 / $20 ($0.20 cache) | ~75 | **Deepest long-horizon enterprise audits** |
| **Kimi K3.1 Pro** | **77.9%** | 29.3% | $2 / $10 | ~90 | **Open-weight multi-file marathons** |
| **Auxiliary Workhorse Tier** | ~73%+ | Competitive | **Low flat-rate** | **200–430+** | **85% routine PRs, tests & linting** |

*Benchmarks verified via Amazon FMR launch disclosures and independent evaluations as of December 2026.*

### Where the 1.1T MoE Leads—and Where Proprietary Tiers Still Win

Evaluating the numbers beyond headline charts reveals a clear split. On single-pass repository tasks like DeepSWE (74.2%) and AutomationBench-AA, this 1.1T open-weight release matches or edges past Anthropic's flagship while running several times faster on Trainium3 silicon. On Terminal-Bench 4.0 (46.2%) and Amazon's internal FMR-Bench AI SWE suite (65.4% vs. 85.3%), however, proprietary closed models retain a noticeable edge on ambiguous multi-file refactors.

### Hugging Face Weights, OpenRouter Markups & Bedrock Friction

Developers searching for `download` or `huggingface` weights can pull BF16, MXFP8, and MXFP4 checkpoints directly, yet hosting a 1.1T sparse model locally still demands over 500GB of GPU VRAM across multi-node clusters. Meanwhile, routing through third-party aggregators like OpenRouter adds retail markups and variable upstream latency, and direct Amazon Bedrock access requires AWS IAM provisioning, regional quota approvals, and enterprise billing setup. Using a zero-KYC unified gateway removes both the hardware barrier and AWS onboarding overhead.

<div class="my-8 rounded-xl border border-amber-500/30 bg-amber-500/5 p-6 backdrop-blur-sm">
  <div class="flex items-center gap-2 text-amber-400 font-semibold text-lg mb-3">
    <span>Verified Developer Voices: r/LocalLLaMA &amp; Bedrock Feedback</span>
  </div>
  <blockquote class="border-l-4 border-amber-400 pl-4 my-3 italic text-gray-300">
    "Ergo's 55B active footprint flies on Trainium3 and beats Opus 5.5 on DeepSWE, but downloading a 1.1T MoE for local vLLM still takes multi-node enterprise GPUs. Most solo devs end up routing via Bedrock or unified gateways instead of self-hosting."
  </blockquote>
  <div class="text-xs text-gray-400">
    — Compiled from <a href="https://www.reddit.com/r/LocalLLaMA/" target="_blank" rel="noopener noreferrer" class="text-amber-300 hover:underline">r/LocalLLaMA deployment discussions</a> and Amazon Bedrock engineering notes (December 2026).
  </div>
</div>

## Clear Decision Rules: Bedrock vs. Self-Hosting vs. APIVEL

Choosing how to consume the **Amazon Ergo AI model** depends on your infrastructure footprint and billing setup:

* **Choose Hugging Face Self-Hosting (`vLLM` / `SGLang`)** only if you operate multi-GPU enterprise clusters (500GB+ VRAM even under MXFP4 quantization) and require air-gapped physical custody.
* **Choose Amazon Bedrock** if your organization already manages AWS IAM roles, Nitro compliance, and regional service quotas (including specialized security tiers covered in our [GPT 6.2 Cyber AWS Bedrock Guide](/blog/gpt-6-2-cyber-api-access-benchmarks/)).
* **Choose APIVEL (`our unified gateway`)** if you want immediate OpenAI- and Anthropic-compatible access for Claude Code, Cursor, or OpenCode without AWS IAM boilerplate, regional quota bottlenecks, or `+86`/KYC hurdles—backed by **PayPal Instant Checkout**, global cards, and a **$0.20 free trial** (model your hybrid monthly bill in our [Coding Agent Cost Calculator](/blog/tools/coding-agent-cost-calculator/) or see our [DeepSeek V4.1 Flash Setup Guide](/blog/deepseek-v4-1-flash-1017-api-setup/) for workhorse pairing).

## Interactive Ergo 1.0 Cost & Hybrid Routing Calculator

Compare monthly token spend across **Amazon Ergo** ($1/$3), proprietary flagships ($4/$20), and a two-tier hybrid pipeline:

<div class="my-8 rounded-xl border border-indigo-500/30 bg-gray-900/90 p-6 shadow-xl">
  <div class="flex flex-wrap items-center justify-between gap-2 mb-4">
    <div class="text-base font-bold text-white">Amazon Ergo vs. Frontier Hybrid Cost Simulator</div>
    <span class="text-xs font-mono text-indigo-300 bg-indigo-950/60 border border-indigo-700/40 px-2.5 py-1 rounded-full">Dec 2026 Rates</span>
  </div>
  <div class="grid grid-cols-1 md:grid-cols-3 gap-4 mb-5">
    <div>
      <label for="ergo-route-mode" class="block text-xs font-semibold text-gray-300 mb-1">Routing Architecture</label>
      <select id="ergo-route-mode" class="w-full rounded-lg bg-gray-800 border border-gray-700 text-gray-100 text-sm px-3 py-2">
        <option value="opus">100% Proprietary Flagship ($4/$20)</option>
        <option value="ergo" selected>100% Amazon Ergo ($1/$3)</option>
        <option value="hybrid">85% Workhorse + 15% Frontier</option>
      </select>
    </div>
    <div>
      <label for="ergo-cache-rate" class="block text-xs font-semibold text-gray-300 mb-1">Prompt Cache Hit Rate</label>
      <select id="ergo-cache-rate" class="w-full rounded-lg bg-gray-800 border border-gray-700 text-gray-100 text-sm px-3 py-2">
        <option value="0.2">20% (Active Multi-File Edits)</option>
        <option value="0.5" selected>50% (Standard Agent Loop)</option>
        <option value="0.8">80% (Static Repo Context)</option>
      </select>
    </div>
    <div>
      <label for="ergo-vol" class="block text-xs font-semibold text-gray-300 mb-1">Monthly Volume: <span id="ergo-vol-val" class="text-indigo-400 font-mono">40M</span> tokens</label>
      <input id="ergo-vol" type="range" min="10" max="200" step="10" value="40" class="w-full accent-indigo-500 mt-2" />
    </div>
  </div>
  <div class="grid grid-cols-1 sm:grid-cols-3 gap-4 rounded-lg bg-gray-950/70 border border-gray-800 p-4">
    <div>
      <div class="text-xs text-gray-400">Estimated Monthly Cost</div>
      <div id="ergo-cost-out" class="text-xl font-bold text-indigo-300 mt-1">$48.60</div>
    </div>
    <div>
      <div class="text-xs text-gray-400">Savings vs. $4/$20 Tier</div>
      <div id="ergo-save-out" class="text-xl font-bold text-emerald-400 mt-1">81%</div>
    </div>
    <div>
      <div class="text-xs text-gray-400">Recommended Setup</div>
      <div id="ergo-rec-out" class="text-sm font-semibold text-amber-300 mt-1">Great coding balance</div>
    </div>
  </div>
</div>

<script is:inline>
(function () {
  var modeEl = document.getElementById('ergo-route-mode');
  var cacheEl = document.getElementById('ergo-cache-rate');
  var volEl = document.getElementById('ergo-vol');
  var volVal = document.getElementById('ergo-vol-val');
  var costOut = document.getElementById('ergo-cost-out');
  var saveOut = document.getElementById('ergo-save-out');
  var recOut = document.getElementById('ergo-rec-out');
  if (!modeEl || !cacheEl || !volEl) return;
  function update() {
    var mode = modeEl.value;
    var cache = parseFloat(cacheEl.value);
    var m = parseInt(volEl.value, 10);
    volVal.textContent = m + 'M';
    var inM = m * 0.75;
    var outM = m * 0.25;
    var opusCost = inM * ((1 - cache) * 4 + cache * 0.2) + outM * 20;
    var cost = opusCost;
    if (mode === 'ergo') {
      cost = inM * ((1 - cache) * 1 + cache * 0.03) + outM * 3;
      recOut.textContent = 'Great coding balance';
    } else if (mode === 'hybrid') {
      var wCost = inM * ((1 - cache) * 0.2 + cache * 0.04) + outM * 0.6;
      cost = 0.85 * wCost + 0.15 * opusCost;
      recOut.textContent = 'Optimal via APIVEL';
    } else {
      recOut.textContent = 'High spend; add workhorse';
    }
    costOut.textContent = '$' + cost.toFixed(2);
    var pct = opusCost > 0 ? Math.max(0, Math.round((1 - cost / opusCost) * 100)) : 0;
    saveOut.textContent = pct + '%';
  }
  modeEl.addEventListener('change', update);
  cacheEl.addEventListener('change', update);
  volEl.addEventListener('input', update);
  update();
})();
</script>

## Production Integration: Unified Coding Agent Client

Use a standard OpenAI-compatible client pointed at APIVEL's unified endpoint to pair deep coding passes with fast workhorse execution and automatic failover:

```python
import os
from openai import OpenAI

client = OpenAI(
    api_key=os.environ["APIVEL_API_KEY"],
    base_url="https://apivel.com/v1",
)

def dispatch_coding_task(prompt: str, deep_audit: bool = False) -> str:
    target_model = "infer/qwen3.7-max" if deep_audit else "infer/deepseek-v4"
    resp = client.chat.completions.create(
        model=target_model,
        messages=[
            {"role": "system", "content": "Return concise, verified code diffs only."},
            {"role": "user", "content": prompt},
        ],
        max_tokens=4096,
    )
    return resp.choices[0].message.content or ""
```

## Frequently Asked Questions: Amazon Ergo AI Model

### What Is the Amazon Ergo AI Model?

**Amazon Ergo** (Ergo 1.0) is an open-weights 1.1-trillion-parameter Mixture-of-Experts foundation model (55B active parameters) built by Amazon Frontier Model Research. It supports a 1M context window and 128K output tokens for agentic software engineering.

### How Does Amazon Ergo Compare to Claude Opus 5.5?

On public DeepSWE evaluations, Ergo 1.0 scores **74.2%** versus **71.3%** for Claude Opus 5.5, while undercutting its token price ($1/$3 vs $4/$20). However, Opus 5.5 still leads on internal long-horizon enterprise benchmarks (85.3% vs 65.4% on FMR-Bench AI SWE).

### How Much Does Amazon Ergo Cost on Bedrock and APIs?

On Amazon Bedrock, Ergo costs **$1 per million input tokens**, **$3 per million output tokens**, and **$0.03 per million cached input tokens**, running at 400+ tokens/sec (up to 2,200 tokens/sec in Trainium3SR Turbo mode).

### Can You Run Amazon Ergo Locally or via Claude Code?

While Hugging Face hosts BF16, MXFP8, and MXFP4 weights, a 1.1T MoE model requires multi-GPU enterprise hardware to self-host. Most developers integrate coding tools like Claude Code, OpenCode, or Cursor via Amazon Bedrock or managed OpenAI-compatible gateways like **APIVEL**.

<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "What Is the Amazon Ergo AI Model?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Amazon Ergo (Ergo 1.0) is an open-weights 1.1-trillion-parameter Mixture-of-Experts foundation model (55B active parameters) built by Amazon Frontier Model Research. It supports a 1M context window and 128K output tokens for agentic software engineering."
      }
    },
    {
      "@type": "Question",
      "name": "How Does Amazon Ergo Compare to Claude Opus 5.5?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "On public DeepSWE evaluations, Ergo 1.0 scores 74.2% versus 71.3% for Claude Opus 5.5, while undercutting its token price ($1/$3 vs $4/$20). However, Opus 5.5 still leads on internal long-horizon enterprise benchmarks (85.3% vs 65.4% on FMR-Bench AI SWE)."
      }
    },
    {
      "@type": "Question",
      "name": "How Much Does Amazon Ergo Cost on Bedrock and APIs?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "On Amazon Bedrock, Ergo costs $1 per million input tokens, $3 per million output tokens, and $0.03 per million cached input tokens, running at 400+ tokens/sec (up to 2,200 tokens/sec in Trainium3SR Turbo mode)."
      }
    },
    {
      "@type": "Question",
      "name": "Can You Run Amazon Ergo Locally or via Claude Code?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "While Hugging Face hosts BF16, MXFP8, and MXFP4 weights, a 1.1T MoE model requires multi-GPU enterprise hardware to self-host. Most developers integrate coding tools like Claude Code, OpenCode, or Cursor via Amazon Bedrock or managed OpenAI-compatible gateways like APIVEL."
      }
    }
  ]
}
</script>

<div class="cta-card">
<div class="my-10 rounded-2xl border border-indigo-500/40 bg-gradient-to-br from-indigo-950/60 via-gray-900 to-gray-950 p-8 shadow-2xl">
  <div class="text-xs font-bold uppercase tracking-wider text-emerald-400 mb-2">Unified Coding Gateway • Zero KYC</div>
  <div class="text-2xl font-bold text-white mb-3">Cut Coding Agent Token Spend Up to 88% on APIVEL</div>
  <p class="text-sm text-gray-300 leading-relaxed mb-5">
    Skip AWS IAM complexity and multi-GPU cluster bills. Claim a <strong>$0.20 free signup trial</strong> (100,000 tokens), unlock a <strong>+50% first deposit bonus</strong> ($5 → $7.50, $29 → $43.50), or pick the <strong>$29 Developer Pack</strong> (56% OFF, 40M tokens, never expires) with <strong>PayPal Instant Checkout</strong> and global cards.
  </p>
  <div class="flex flex-wrap gap-4">
    <a rel="nofollow" href="https://apivel.com/sign-up?preset=deepseek-v4&redirect=%2Fdashboard%3Fquickstart%3Dtrue&from_blog=amazon-ergo-ai-model-benchmarks-pricing" class="inline-flex items-center justify-center rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white hover:bg-indigo-500 transition-all">
      Claim $0.20 Free Trial &amp; API Key →
    </a>
    <a rel="nofollow" href="https://apivel.com/pricing?from_blog=amazon-ergo-ai-model-benchmarks-pricing" class="inline-flex items-center justify-center rounded-xl border border-gray-700 bg-gray-800/80 px-6 py-3 text-sm font-semibold text-gray-200 hover:bg-gray-700 transition-all">
      View Flat-Rate Pricing &amp; +50% Bonus
    </a>
  </div>
</div>
</div>
