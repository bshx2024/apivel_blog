---
title: "HY 4.1 Flash: API Pricing, OSWorld Benchmarks & Specs"
metaTitle: "HY 4.1 Flash: API Pricing, Benchmarks & Specs | APIVEL"
description: "HY 4.1 Flash Tencent AI model guide: Dec 24 launch, $0.035/$0.1405 OpenRouter vs $0.07/$0.281 list, 1M context, 74.9% OSWorld 2.1, and DeepSeek comp."
date: "2026-12-25T10:25:00Z"
author: "Sofia Costa"
authorTitle: "Applied AI Systems & Multimodal Engineer, APIVEL"
authorBio: "Sofia Costa evaluates open-weight MoE architectures, KV-cache quantization, agentic computer-use benchmarks, and production API failover stacks."
image: "/blog/og-cover.png"
lang: "en"
tags: ["Tencent Hunyuan", "HY Model", "API Pricing", "OSWorld 2.1", "APIVEL"]
keyTakeaways:
  - label: "Release & Context"
    value: "Dec 22 HF / Dec 24 API | 1,048,576 ctx | 65,536 max out"
    isCode: false
  - label: "Verified Pricing"
    value: "$0.035/$0.1405 OpenRouter ($0.0015 cache) | ~$0.07/$0.281 list"
    isCode: false
  - label: "Architecture"
    value: "~220B MoE (~12B active) | text+image | DFly drafter"
    isCode: false
  - label: "Benchmark & Gateway"
    value: "74.9% OSWorld 2.1 | Route on APIVEL ($0.20 Trial, PayPal)"
    highlight: true
---

<div class="my-8 rounded-xl border border-primary/20 bg-primary/5 p-6 backdrop-blur-sm">
  <div class="flex items-center gap-2 text-primary font-semibold text-lg mb-2">
    <span>Quick Verdict: HY 4.1 Flash Pricing, Benchmarks &amp; Specs</span>
  </div>
  <p class="text-sm text-muted-foreground leading-relaxed m-0">
    <strong>HY 4.1 Flash</strong> (<code>tencent/hy4.1-flash</code>, weights Dec 22 / official API Dec 24, 2026) is Tencent's open-weight multimodal MoE AI model combining a <strong>1M context window</strong> (<code>1,048,576</code> tokens, <code>65,536</code> max output) with ultra-low live API pricing: <strong>$0.035/$0.1405</strong> per million tokens on OpenRouter (<code>$0.0015</code> cached) versus Tencent Cloud's standard list rate of <strong>~$0.07/$0.281</strong> (<code>~$0.003</code> cached). Activating ~12B of ~220B parameters, it scores <strong>74.9% on OSWorld 2.1</strong> for spreadsheets, docs, and single-prompt UI generation. Route it via <a href="https://apivel.com/pricing?from_blog=hy4-1-flash-api-pricing-specs-benchmarks">APIVEL</a>.
  </p>
  <p class="text-xs text-muted-foreground mt-3 mb-0">
    <em>Disclosure: APIVEL operates an LLM API gateway; all prices verified live via OpenRouter API &amp; Tencent Cloud docs on Dec 25, 2026.</em>
  </p>
</div>

Deploying this **new Tencent release** gives engineering teams a rare price-to-capability shift for computer-use agents, document workflows, and high-volume frontend generation—all backed by verifiable open weights and a live 1M-context API.

Unlike closed preview models, Tencent released both standard and INT4-quantized Hugging Face checkpoints on December 22 before opening public API access on December 24, complete with a built-in `DFly` speculative decoding drafter and toggleable `reasoning_effort`.

```mermaid
flowchart LR
    A["CLI / Office Agent"] -->|"Docs, Slides &amp; UI ($0.035/$0.1405)"| B["Tencent Fast MoE (1M Ctx)"]
    A -->|"1M Codegen ($0.01/$0.12)"| C["DeepSeek V4.1 Flash"]
    B -->|"Complex Reasoning"| D["Full Flagship ($0.417/$1.2505)"]
    B -->|"Rate Limit / Failover"| E["APIVEL Router (apivel.com/v1)"]
    E -->|"PayPal &amp; $0.20 Trial"| D
```

## HY 4.1 Flash Benchmarks, Pricing & Architecture

Every rate below was pulled directly from OpenRouter's live `/api/v1/models` registry on December 25, 2026 (Tencent Cloud list rates noted separately where discounted routing applies):

| Model ID (OpenRouter Live) | Context / Max Out | Input / Output (1M) | Cached Read | Modalities | Best For |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **`tencent/hy4.1-flash`** | **1,048,576 / 65,536** | **$0.035 / $0.1405** *(list ~$0.07/$0.281)* | **$0.0015** *(list ~$0.003)* | Text, image | Computer-use &amp; office agents |
| `tencent/hy4-flash` | 1,048,576 / 471,859 | $0.035 / $0.1405 | $0.0015 | Text, image | Higher single-turn max output |
| `tencent/hy4` | 1,048,576 / 65,536 | $0.417 / $1.2505 | $0.021 | Text, image | Harder reasoning escalations |
| `deepseek/deepseek-v4.1-flash-1214` | 1,048,576 / 262,144 | **$0.01 / $0.12** | $0.09 | Text, image | Uncached bulk input pipelines |

For deeper DeepSeek routing notes and fast Moonshot/Ant Group comparisons, see our <a href="/blog/deepseek-v4-1-flash-1017-api-setup/">DeepSeek 1017 API setup guide</a>, our <a href="/blog/ling-3-3-flash-api-pricing-specs-benchmarks/">Ling 3.3 Flash specs guide</a>, and our <a href="/blog/kimi-k3-2-flash-api-pricing-specs-guide/">Kimi K3.2 pricing breakdown</a>.

## OSWorld 2.1 Gains & DeepSeek 1214 Comparison

Three verified architectural choices explain why **Tencent's 4.1 release** stands apart from older low-cost checkpoints:

* **74.9% OSWorld 2.1 Computer-Use Score**: Tencent optimized directly for real desktop tasks—spreadsheet formulas, slide creation, document editing, and single-prompt SVG/frontend codegen—rather than purely academic trivia.
* **220B Sparse MoE + 63.5B Engram Memory**: Only **~12B parameters** fire per token. Hybrid sparse and sliding-window attention paired with Multi-head Latent Attention (MLA) keeps KV-cache footprints tight across the full 1M window.
* **OpenRouter vs. DeepSeek `1214`**: Uncached input costs less on the `1214` checkpoint (`$0.01/1M` vs. `$0.035/1M`), whereas cached input is **60x cheaper** on Tencent's model (`$0.0015/1M` vs. `$0.09/1M`)—making Tencent far cheaper for repeated multi-turn IDE prompts.

<div class="my-6 rounded-xl border border-amber-500/30 bg-amber-500/5 p-5">
  <div class="font-bold text-amber-300 text-sm uppercase tracking-wider mb-2">Verified Registry &amp; Release Signal</div>
  <p class="text-sm text-gray-200 italic mb-2">
    "Combining 74.9% OSWorld 2.1 with $0.0015/M cached reads and INT4 open weights turns multi-step office and browser agents from a budget luxury into sub-dollar daily automation."
  </p>
  <p class="text-xs text-muted-foreground m-0">
    Verified from <a href="https://openrouter.ai/tencent/hy4.1-flash" target="_blank" rel="noopener noreferrer">OpenRouter live registry</a>, <a href="https://huggingface.co/" target="_blank" rel="noopener noreferrer">Hugging Face weights</a> &amp; Tencent Cloud release notes (Dec 25, 2026).
  </p>
</div>

## Interactive 1M Flash vs. DeepSeek Cost Calculator

Compare monthly spend across OpenRouter's live discounted rate (`$0.035/$0.1405`, `$0.0015` cached), Tencent Cloud list rate (`$0.07/$0.281`), and DeepSeek's `1214` checkpoint (`$0.01/$0.12`, `$0.09` cached).

<div class="my-6 rounded-xl border border-primary/30 bg-card p-5" id="hy41-calc">
  <div class="font-bold text-white text-base mb-3">1M Flash Cost &amp; Cache Estimator</div>
  <div class="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
    <div>
      <label for="hy-vol" class="block text-xs font-medium text-muted-foreground mb-1">Volume (M / mo)</label>
      <input id="hy-vol" type="number" min="1" max="5000" value="50" class="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-white" />
    </div>
    <div>
      <label for="hy-tier" class="block text-xs font-medium text-muted-foreground mb-1">Billing Tier</label>
      <select id="hy-tier" class="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-white">
        <option value="or">OpenRouter Live ($0.035/$0.1405)</option>
        <option value="list">Tencent List ($0.07/$0.281)</option>
      </select>
    </div>
    <div>
      <label for="hy-cache" class="block text-xs font-medium text-muted-foreground mb-1">Cache Hit Rate</label>
      <select id="hy-cache" class="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-white">
        <option value="0.5">50% Cached</option>
        <option value="0.8">80% Cached</option>
        <option value="0">0% Uncached</option>
      </select>
    </div>
  </div>
  <button id="hy-run" type="button" class="rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground hover:opacity-90">Calculate</button>
  <div id="hy-out" class="mt-4 rounded-lg bg-background/80 p-3 text-sm text-gray-200 border border-border">
    50M/mo (50% cache, OpenRouter): Tencent = <strong>$2.14/mo</strong> | DeepSeek 1214 = <strong>$3.20/mo</strong>.
  </div>
</div>

<script is:inline>
(function(){
  const btn = document.getElementById('hy-run');
  if(!btn) return;
  btn.addEventListener('click', function(){
    const m = Math.max(1, Number(document.getElementById('hy-vol').value) || 50);
    const isList = document.getElementById('hy-tier').value === 'list';
    const hit = Number(document.getElementById('hy-cache').value) || 0;
    const inp = m * 0.8, out = m * 0.2;
    const hy = isList ? ((inp*(1-hit)*0.07)+(inp*hit*0.003)+(out*0.281)) : ((inp*(1-hit)*0.035)+(inp*hit*0.0015)+(out*0.1405));
    const ds = (inp*(1-hit)*0.01)+(inp*hit*0.09)+(out*0.12);
    document.getElementById('hy-out').innerHTML = m + 'M/mo (' + Math.round(hit*100) + '% cache): Tencent = <strong>$' + hy.toFixed(2) + '/mo</strong> | DeepSeek 1214 = <strong>$' + ds.toFixed(2) + '/mo</strong>.';
  });
})();
</script>

**Reproducible baseline (50M, 80/20 in/out, 50% cache, OpenRouter live)**: Tencent `(20M × $0.035) + (20M × $0.0015) + (10M × $0.1405) = $2.14/mo` vs. DeepSeek `1214` `(20M × $0.01) + (20M × $0.09) + (10M × $0.12) = $3.20/mo`.

## Production Python Failover Routing

Call `tencent/hy4.1-flash` with automatic fallback to DeepSeek's `1214` checkpoint under one OpenAI-compatible key:

```python
import os
from openai import OpenAI, APIStatusError

client = OpenAI(api_key=os.environ["APIVEL_API_KEY"], base_url="https://apivel.com/v1")

for model_id in ("tencent/hy4.1-flash", "deepseek/deepseek-v4.1-flash-1214"):
    try:
        stream = client.chat.completions.create(
            model=model_id,
            messages=[{"role": "user", "content": "Generate a clean SVG dashboard card with quarterly revenue metrics."}],
            stream=True,
            tools=[{"type": "function", "function": {"name": "emit_svg", "parameters": {"type": "object", "properties": {"markup": {"type": "string"}}}}}],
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

### What Is the Exact HY 4.1 Flash API Price?

As verified on OpenRouter's live API on December 25, 2026, `tencent/hy4.1-flash` bills `$0.035` input, `$0.1405` output, and `$0.0015` cached read per million tokens. Tencent Cloud's standard commercial list rate is roughly double (`~$0.07/$0.281`, `~$0.003` cached).

### How Does HY 4.1 Flash Perform on Benchmarks?

It scores **74.9% on OSWorld 2.1**, demonstrating strong gains over the previous Flash release across spreadsheets, document editing, slide generation, and single-prompt frontend/SVG code synthesis.

### What Are the HY 4.1 Flash Size and Context Specs?

It packs roughly **~220B total parameters** (including ~63.5B Engram n-gram memory and a vision encoder) while activating **~12B parameters** per token via sparse MoE. Context spans `1,048,576` tokens with `65,536` max output and INT4 open-weight checkpoints on Hugging Face.

### Should I Pick Tencent or DeepSeek 1214 for Agents?

Choose `tencent/hy4.1-flash` when prompt-cache hit rates are high (`$0.0015/M` vs. `$0.09/M` cached on OpenRouter) or tasks involve desktop/GUI automation; choose the `1214` checkpoint for uncached bulk input (`$0.01/M`) or higher `262K` single-turn output ceilings.

<div class="cta-card">
  <div class="text-xl font-bold text-white mb-2">Call Live 1M Flash Models With Zero KYC — $0.20 Free Trial</div>
  <p class="text-sm text-gray-300 mb-4">
    <strong>$0.20 trial</strong>, <strong>+50% first deposit</strong> ($5->$7.50, $29->$43.50), or <strong>$29 Pack</strong> (56% OFF, 40M tokens). PayPal &amp; global cards, zero FX fees.
  </p>
  <div class="flex flex-wrap gap-3">
    <a href="https://apivel.com/sign-up?preset=tencent/hy4.1-flash&redirect=%2Fdashboard%3Fquickstart%3Dtrue&from_blog=hy4-1-flash-api-pricing-specs-benchmarks" class="cta-btn-primary">Start With $0.20 Free Trial →</a>
    <a href="https://apivel.com/pricing?from_blog=hy4-1-flash-api-pricing-specs-benchmarks" class="cta-btn-secondary">Compare Pricing &amp; $29 Pack</a>
  </div>
</div>

<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "What Is the Exact HY 4.1 Flash API Price?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Verified live on OpenRouter Dec 25, 2026: $0.035 input, $0.1405 output, and $0.0015 cached read per million tokens (Tencent Cloud list ~$0.07/$0.281, ~$0.003 cached)."
      }
    },
    {
      "@type": "Question",
      "name": "How Does HY 4.1 Flash Perform on Benchmarks?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Tencent HY 4.1 Flash scores 74.9% on OSWorld 2.1 with strong improvements in spreadsheets, documents, slides, and single-prompt frontend/SVG generation."
      }
    },
    {
      "@type": "Question",
      "name": "What Are the HY 4.1 Flash Size and Context Specs?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "It has ~220B total parameters (~12B active MoE) including ~63.5B Engram memory, 1,048,576 context window, 65,536 max output, and open weights on Hugging Face."
      }
    },
    {
      "@type": "Question",
      "name": "Should I Pick Tencent or DeepSeek V4.1 Flash for Agents?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Pick tencent/hy4.1-flash for cached multi-turn sessions ($0.0015/M cached) and desktop tasks; pick deepseek-v4.1-flash-1214 for uncached bulk input ($0.01/M) and 262K max output."
      }
    }
  ]
}
</script>
