---
title: "Qwen4 vLLM Setup: FP8 Serving, MTP & GPU Memory Guide"
metaTitle: "Qwen4 vLLM Setup: FP8 Recipe, MTP & GPU Guide | APIVEL"
description: "Qwen4 vLLM serving guide: vllm/vllm-openai:qwen4 Docker tags, FP8 ~75 GB VRAM sizing, --enable-expert-parallel flags, MTP config, and cloud break-even."
date: "2026-12-07T08:15:00Z"
author: "Sofia Costa"
authorTitle: "Senior Cloud & API Gateway Architect, APIVEL"
authorBio: "Sofia Costa is a Senior Cloud & API Gateway Architect at APIVEL specializing in high-throughput model routing, vLLM cluster sizing, and multi-agent pipelines."
image: "/blog/og-cover.png"
lang: "en"
tags: ["Qwen4 vLLM", "Qwen 4 vLLM", "vLLM Recipe", "Qwen4-35B-A3B-FP8", "APIVEL", "PayPal"]
keyTakeaways:
  - label: "Docker Tags"
    value: "vllm/vllm-openai:qwen4 (CUDA) & vllm-openai-rocm:qwen4"
    isCode: true
  - label: "FP8 VRAM"
    value: "~75 GB Total on 80GB H100/H200 (Qwen/Qwen4-35B-A3B-FP8)"
    isCode: false
  - label: "Key Flags"
    value: "--tool-call-parser qwen4 --reasoning-parser qwen4 + MTP"
    isCode: true
  - label: "Low-Traffic Fallback"
    value: "Serverless API ($0.06/$0.36) via APIVEL ($0.20 Trial)"
    highlight: true
---

*Editorial disclosure: Published by APIVEL, an API gateway provider; cloud fallback links and trial credits in this guide are APIVEL commercial offers.*

<div class="my-8 rounded-xl border border-primary/20 bg-primary/5 p-6 backdrop-blur-sm">
  <div class="flex items-center gap-2 text-primary font-semibold text-lg mb-2">
    <span>Quick Verdict: Qwen4 vLLM Serving &amp; GPU Break-Even Reality</span>
  </div>
  <p class="text-base text-gray-200 leading-relaxed m-0">
    Serving <strong>Qwen4 vLLM</strong> workloads in production relies on day-0 Docker images (<code>vllm/vllm-openai:qwen4</code>) and official FP8 recipes (<code>Qwen/Qwen4-35B-A3B-FP8</code>), which require roughly <strong>75 GB VRAM</strong> on an 80GB H100/H200 node. Dedicated GPUs pay off at high batch concurrency, whereas low-volume traffic (&lt;10M tokens/day) is cheaper on serverless APIs ($0.06/$0.36). For single-PC GGUF builds, see our [Qwen 4 35B GGUF Guide](/blog/qwen-4-35b-gguf-vram-quantization-guide/). <em>Published December 7, 2026.</em>
  </p>
</div>

Serving **Qwen4 vLLM** endpoints hits one immediate wall: roughly 75 GB FP8 VRAM per node.

Teams migrating from consumer GPUs often underestimate the ~20B n-gram embedding table and hybrid DeltaNet state. Backed by the official [vLLM Qwen4 Recipe](https://recipes.vllm.ai/Qwen/Qwen4-35B-A3B), this guide covers Docker tags, `vllm serve` flags, GPU memory sizing, and when renting an 80GB GPU beats or loses to serverless APIs.

```mermaid
flowchart TD
    Traffic["Production Traffic Volume"] --> Scale{"Daily Token Volume?"}
    Scale -->|"< 10M Tokens/Day"| Serverless["Serverless API ($0.06/$0.36)<br/>~$36/mo · Zero GPU Idle Cost"]
    Scale -->|"High Concurrency / Private VPC"| vLLM["Self-Hosted vLLM (FP8 ~75 GB VRAM)<br/>vllm/vllm-openai:qwen4 · MTP + Prefix Cache"]
    vLLM -->|"Single 80GB GPU"| TP1["TP=1 + nvfp4 KV Cache<br/>1M Context Enabled"]
    vLLM -->|"Multi-GPU Cluster"| EP["--tensor-parallel-size 2+<br/>--enable-expert-parallel"]
```

## Qwen4 vLLM Memory Footprint: FP8 vs. BF16

Unlike standard dense transformers, `Qwen/Qwen4-35B-A3B` pairs 35B sparse MoE weights (~3B active per token) with a ~20B n-gram table and 3:1 Gated DeltaNet + Qwen Sparse Attention (QSA) layers:

| Serving Format | Est. GPU VRAM | Recommended Hardware | Source &amp; Notes |
| :--- | :--- | :--- | :--- |
| **FP8 (`Qwen4-35B-A3B-FP8`)** | **~75 GB Total** | **1x 80GB H100 / H200** | Vendor/vLLM recipe (incl. KV headroom) |
| **BF16 (Unquantized)** | **110+ GB** | **Multi-GPU (2x 80GB) / B300** | Full attention alone would hit ~80 GiB |
| **NVFP4 / FP8 KV Cache** | **Constant DeltaNet state** | Hopper / Blackwell / MI350X | Enables **1M context** on a single 80GB node |

### Throughput Expectations &amp; Honest Limits

* **Hardware-Dependent Speeds** *(Vendor-reported)*: FP8 single-request decode reaches ~77–190+ tok/s on single-card datacenter setups and up to ~514 tok/s on Blackwell B300 benchmarks with Multi-Token Prediction (MTP) enabled.
* **Kernel Launch Bottleneck**: Because only ~3B parameters fire per token, low-batch decode is dispatch-bound rather than FLOP-bound—always benchmark your actual concurrency before sizing nodes.
* **Consumer GPU Gap**: If you only have a 24GB RTX 4090 or 64GB Mac, vLLM FP8 won't fit; check our [Qwen4-35B-A3B API Guide](/blog/qwen4-35b-a3b-api-pricing-benchmarks-guide/) for serverless pricing.

### Why Hybrid Attention Needs `nvfp4` KV Quantization

Standard full-attention models at 1M context can consume up to ~80 GiB just for KV cache. Qwen4's 3:1 Gated DeltaNet + Qwen Sparse Attention (QSA) layout keeps linear-attention state constant, while `--kv-cache-dtype nvfp4` and `--attention-config.indexer_kv_dtype fp8` compress sparse KV buffers so 1M context fits on one 80GB card. Enabling `--enable-prefix-caching` further reuses shared system prompts and repository context across multi-turn coding agents, cutting prefill latency on repeated IDE requests without extra VRAM overhead.

Meanwhile, teams choosing between inference engines should match the runtime to their hardware: use `llama.cpp` or Ollama for local 24GB–64GB workstations, and reserve vLLM or SGLang for 80GB+ datacenter clusters serving concurrent multi-user batches.

## Production Qwen4 vLLM Serve Recipe &amp; Docker Setup

Official day-0 containers ship under `vllm/vllm-openai:qwen4` (NVIDIA CUDA) and `vllm/vllm-openai-rocm:qwen4` (AMD ROCm). Run the recipe below on an 80GB GPU with prefix caching, `nvfp4` KV quantization, and native `qwen4` parsers:

```bash
export VLLM_USE_RUST_FRONTEND=1

docker run --gpus all --ipc=host -p 8000:8000 \
  -v ~/.cache/huggingface:/root/.cache/huggingface \
  -e HF_TOKEN \
  vllm/vllm-openai:qwen4 \
  --model Qwen/Qwen4-35B-A3B-FP8 \
  --trust-remote-code \
  --enable-prefix-caching \
  --tensor-parallel-size 1 \
  --kv-cache-dtype nvfp4 \
  --attention-config.indexer_kv_dtype fp8 \
  --enable-auto-tool-choice \
  --tool-call-parser qwen4 \
  --reasoning-parser qwen4 \
  --speculative-config '{"method":"mtp","num_speculative_tokens":3,"index_share_for_mtp_iteration":true}'
```

### Multi-GPU Scaling Flags (`TP` vs. `EP`)

* **Tensor Parallelism (`--tensor-parallel-size 2`)**: Splits attention heads and MLP layers across 2–4 GPUs when serving BF16 weights or heavy 1M-context batches.
* **Expert Parallelism (`--enable-expert-parallel`)**: Distributes routed MoE experts across separate GPUs to cut all-reduce communication overhead under high concurrency.
* **Rust Frontend (`VLLM_USE_RUST_FRONTEND=1`)**: Reduces Python HTTP/tokenization dispatch latency when small 3B-active steps saturate CPU threads.

### Startup Flags &amp; Common Deployment Fixes

Before putting a self-hosted container behind production traffic, check four operational details:

* **Skip Autotune Stalls (`--disable-flashinfer-autotune`)**: Prevents multi-minute FlashInfer kernel-tuning delays during container cold starts on Hopper and Blackwell GPUs.
* **Cap Context on Tight VRAM (`--max-model-len`)**: If `auto` triggers OOM during concurrent bursts, pin `--max-model-len 131072` and set `--gpu-memory-utilization 0.90` to reserve CUDA graph headroom.
* **AMD ROCm Acceleration**: On MI350X/MI355X clusters, swap to the `vllm/vllm-openai-rocm:qwen4` image to enable fused MoE and MXFP4 paths under high batch concurrency.
* **Drop-In OpenAI Client Compatibility**: Both `http://localhost:8000/v1` (your self-hosted container) and `https://apivel.com/v1` share the same OpenAI SDK schema, letting you fail over on `503` or GPU preemption without rewriting agent code.

## Interactive Qwen4 vLLM GPU vs. Serverless Break-Even Calculator

Compare renting a self-hosted 80GB GPU against `$0.06/$0.36` serverless API billing. **Reproducible formula**: `Monthly GPU = Hourly Rate × Hours/Day × 30`; `Monthly Serverless = Daily M Tokens × 30 × (0.8 × $0.06 + 0.2 × $0.36) = Daily M × 30 × $0.12`. At default `$2.40/hr` (`24 hrs/day`) and `10M` tokens/day: `Self-Hosted = $1,728.00/mo` vs. `Serverless = $36.00/mo` (excludes setup ops and retry variance):

<div class="my-8 rounded-xl border border-indigo-500/30 bg-gray-900/90 p-6 shadow-xl">
  <div class="flex flex-wrap items-center justify-between gap-2 mb-4">
    <div class="text-base font-bold text-white">vLLM Dedicated GPU vs. Serverless API Estimator</div>
    <span class="text-xs font-mono text-indigo-300 bg-indigo-950/60 border border-indigo-700/40 px-2.5 py-1 rounded-full">Planning Model</span>
  </div>
  <div class="grid grid-cols-1 md:grid-cols-3 gap-4 mb-5">
    <div>
      <label for="qv-gpu" class="block text-xs font-semibold text-gray-300 mb-1">Cluster Hourly Rate</label>
      <select id="qv-gpu" class="w-full rounded-lg bg-gray-800 border border-gray-700 text-gray-100 text-sm px-3 py-2">
        <option value="1.80">2x L40S / Mid Cloud ($1.80/hr)</option>
        <option value="2.40" selected>1x 80GB H100/A100 ($2.40/hr)</option>
        <option value="4.80">2x 80GB Multi-GPU ($4.80/hr)</option>
      </select>
    </div>
    <div>
      <label for="qv-vol" class="block text-xs font-semibold text-gray-300 mb-1">Daily Token Volume</label>
      <select id="qv-vol" class="w-full rounded-lg bg-gray-800 border border-gray-700 text-gray-100 text-sm px-3 py-2">
        <option value="1">Low: 1M tokens/day</option>
        <option value="10" selected>Medium: 10M tokens/day</option>
        <option value="100">High: 100M tokens/day</option>
        <option value="600">Scale: 600M tokens/day</option>
      </select>
    </div>
    <div>
      <label for="qv-hrs" class="block text-xs font-semibold text-gray-300 mb-1">GPU Uptime: <span id="qv-hrs-val" class="text-indigo-400 font-mono">24h/day</span></label>
      <input id="qv-hrs" type="range" min="1" max="24" step="1" value="24" class="w-full accent-indigo-500 mt-2" />
    </div>
  </div>
  <div class="flex flex-wrap items-center justify-between gap-3 mb-4">
    <span class="text-xs text-gray-400">Adjust cluster rate, daily volume, or uptime and click Calculate Break-Even</span>
    <button type="button" id="qv-calc-btn" class="rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold px-4 py-2 transition-colors">Calculate Break-Even</button>
  </div>
  <div class="grid grid-cols-1 sm:grid-cols-3 gap-4 rounded-lg bg-gray-950/70 border border-gray-800 p-4">
    <div>
      <div class="text-xs text-gray-400">Dedicated vLLM GPU / Mo</div>
      <div id="qv-gpu-out" class="text-xl font-bold text-indigo-300 mt-1">$1,728.00</div>
    </div>
    <div>
      <div class="text-xs text-gray-400">Serverless API / Mo</div>
      <div id="qv-api-out" class="text-xl font-bold text-emerald-400 mt-1">$36.00</div>
    </div>
    <div>
      <div class="text-xs text-gray-400">Cost Winner</div>
      <div id="qv-rec-out" class="text-sm font-semibold text-amber-300 mt-1">Serverless saves $1,692/mo</div>
    </div>
  </div>
</div>

<script is:inline>
(function () {
  var gpuEl = document.getElementById('qv-gpu');
  var volEl = document.getElementById('qv-vol');
  var hrsEl = document.getElementById('qv-hrs');
  var calcBtn = document.getElementById('qv-calc-btn');
  var hrsVal = document.getElementById('qv-hrs-val');
  var gpuOut = document.getElementById('qv-gpu-out');
  var apiOut = document.getElementById('qv-api-out');
  var recOut = document.getElementById('qv-rec-out');
  if (!gpuEl || !volEl || !hrsEl) return;
  function update() {
    var rate = parseFloat(gpuEl.value);
    var dailyM = parseFloat(volEl.value);
    var hrs = parseInt(hrsEl.value, 10);
    hrsVal.textContent = hrs + 'h/day';
    var gpuMo = rate * hrs * 30;
    var apiMo = dailyM * 30 * 0.12;
    gpuOut.textContent = '$' + gpuMo.toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2});
    apiOut.textContent = '$' + apiMo.toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2});
    if (apiMo < gpuMo) {
      recOut.textContent = 'Serverless saves $' + Math.round(gpuMo - apiMo) + '/mo';
    } else {
      recOut.textContent = 'Self-hosted vLLM saves $' + Math.round(apiMo - gpuMo) + '/mo';
    }
  }
  gpuEl.addEventListener('change', update);
  volEl.addEventListener('change', update);
  hrsEl.addEventListener('input', update);
  if (calcBtn) calcBtn.addEventListener('click', update);
  update();
})();
</script>

## Self-Hosted vLLM vs. Managed Gateways: Which Fits?

| Hosting Path | Hardware / Ops Needed | Cost Model | Best For (Decision Rule) |
| :--- | :--- | :--- | :--- |
| **Self-Hosted vLLM (FP8)** | 1x 80GB H100/H200 + DevOps | ~$1,728/mo (24/7 at $2.40/hr) | **&gt;480M tokens/day** or air-gapped VPCs |
| **Qwen Cloud / OpenRouter** | Zero GPU / Zero DevOps | **$0.06 In / $0.36 Out per 1M** | Direct serverless testing without idle GPU burn |
| **APIVEL Gateway** | OpenAI SDK (`apivel.com/v1`) | `$0.20` trial, PayPal &amp; global cards | Multi-model failover &amp; zero-KYC billing |

### Clear Decision Rules: Self-Hosted vLLM vs. Serverless Gateways

* **Choose Self-Hosted vLLM** when sustained volume crosses ~480M tokens/day, strict air-gapped VPC compliance blocks external egress, or you require custom MTP speculative-decoding tuning.
* **Choose Qwen Cloud or OpenRouter** when you have low-to-medium volume and prefer direct first-party or marketplace serverless billing without managing GPU clusters.
* **Choose APIVEL** when you want unified OpenAI-compatible failover across Qwen4, DeepSeek, and Flash tiers, zero KYC, and PayPal Instant Checkout starting from `$0.20` trial credits.

## Frequently Asked Questions: Qwen4 vLLM

### Which Docker Image Should I Use for Qwen4 vLLM?

Use the official day-0 containers: **`vllm/vllm-openai:qwen4`** for NVIDIA CUDA GPUs or **`vllm/vllm-openai-rocm:qwen4`** for AMD ROCm accelerators.

### How Much VRAM Does Qwen4-35B-A3B-FP8 Need in vLLM?

The FP8 checkpoint requires roughly **75 GB total VRAM** on an 80GB GPU (such as an H100 or H200) once runtime buffers and KV cache are included.

### How Do I Enable Tool Calling and Reasoning in Qwen4 vLLM?

Pass `--enable-auto-tool-choice --tool-call-parser qwen4 --reasoning-parser qwen4` to `vllm serve`, alongside `--enable-prefix-caching` and the MTP `--speculative-config` JSON block.

### When Is Serverless API Cheaper Than Self-Hosting Qwen4 vLLM?

At `$2.40/hr` (`$1,728/mo` for 24/7 uptime) vs. `$0.12` per blended 1M tokens (`80/20` split), serverless APIs cost less below **~480M tokens/day** (~14.4B tokens/month). You can test small workloads via `$0.20` trial credits on APIVEL before provisioning dedicated GPUs.

<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Which Docker Image Should I Use for Qwen4 vLLM?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Use the official day-0 containers: vllm/vllm-openai:qwen4 for NVIDIA CUDA GPUs or vllm/vllm-openai-rocm:qwen4 for AMD ROCm accelerators."
      }
    },
    {
      "@type": "Question",
      "name": "How Much VRAM Does Qwen4-35B-A3B-FP8 Need in vLLM?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "The FP8 checkpoint requires roughly 75 GB total VRAM on an 80GB GPU (such as an H100 or H200) once runtime buffers and KV cache are included."
      }
    },
    {
      "@type": "Question",
      "name": "How Do I Enable Tool Calling and Reasoning in Qwen4 vLLM?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Pass --enable-auto-tool-choice --tool-call-parser qwen4 --reasoning-parser qwen4 to vllm serve, alongside --enable-prefix-caching and the MTP --speculative-config JSON block."
      }
    },
    {
      "@type": "Question",
      "name": "When Is Serverless API Cheaper Than Self-Hosting Qwen4 vLLM?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "At $2.40/hr ($1,728/mo for 24/7 uptime) vs. $0.12 per blended 1M tokens (80/20 split), serverless APIs cost less below ~480M tokens/day. You can test small workloads via $0.20 trial credits before provisioning dedicated GPUs."
      }
    }
  ]
}
</script>

<div class="cta-card">
<div class="my-10 rounded-2xl border border-indigo-500/40 bg-gradient-to-br from-indigo-950/60 via-gray-900 to-gray-950 p-8 shadow-2xl">
  <div class="text-xs font-bold uppercase tracking-wider text-emerald-400 mb-2">Skip $1,728/Mo Idle GPU Burn • Pay-As-You-Go</div>
  <div class="text-2xl font-bold text-white mb-3">Test Qwen4 via APIVEL Before Renting 80GB GPUs</div>
  <p class="text-sm text-gray-300 leading-relaxed mb-5">
    Claim your free test credits and switch in 30 seconds. Start with <strong>$0.20 in free trial credits</strong> (no subscription required), unlock a <strong>+50% first deposit bonus</strong> ($5 → $7.50, $29 → $43.50), or choose the <strong>$29 Developer Pack</strong> (56% OFF, 40M tokens, never expires) with <strong>PayPal Instant Checkout</strong> and global cards.
  </p>
  <div class="flex flex-wrap gap-4">
    <a rel="nofollow" href="https://apivel.com/sign-up?preset=qwen4-35b-a3b&redirect=%2Fdashboard%3Fquickstart%3Dtrue&from_blog=qwen4-vllm-serve-recipe-fp8-gpu-guide" class="inline-flex items-center justify-center rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white hover:bg-indigo-500 transition-all">
      Start With $0.20 Trial Credits →
    </a>
    <a rel="nofollow" href="https://apivel.com/pricing?from_blog=qwen4-vllm-serve-recipe-fp8-gpu-guide" class="inline-flex items-center justify-center rounded-xl border border-gray-700 bg-gray-800/80 px-6 py-3 text-sm font-semibold text-gray-200 hover:bg-gray-700 transition-all">
      Compare API Rates &amp; Packs
    </a>
  </div>
</div>
</div>
