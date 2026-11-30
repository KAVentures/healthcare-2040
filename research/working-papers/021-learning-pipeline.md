# WP021 — Sequential evidence loss and the limits of redundant search

30 November 2026. AI-assisted methodological working note. Elementary conditional probability and inclusion–exclusion; not a new theorem, clinical safety criterion or estimate of real review performance.

## 1. Complete pipeline recall

Let U be a finite reference set of relevant evidence items for a precisely specified question. A pipeline has k sequential stages, each passing a subset of the items it receives, with no later recovery. Let U_0=U and U_j be the relevant items remaining after stage j. For nonempty U_(j-1), define conditional retention r_j=|U_j|/|U_(j-1)|.

Then complete retention is

    R = |U_k|/|U_0| = product_j r_j.

This follows by cancellation. It requires no independence between stages. If any stage removes all remaining items, R=0 and subsequent conditional retention is undefined. The identity also holds for a random relevant item using conditional probabilities given survival. It does not cover recovery, later retrieval, multiple dependent branches or a changing relevance definition without modification.

The marginal accuracy of a classifier on a separate dataset cannot be substituted for r_j without additional evidence. Recall is not precision, and retaining a paper does not establish correct extraction or bias appraisal. The reference set may itself be incomplete. An all-stage retention metric measures only the defined reference population.

## 2. Redundant searches with correlated misses

For two search methods A and B applied to the same relevant reference items, let a and b denote their marginal recall and o the fraction both retrieve. The union recall is

    u = a + b - o.

The overlap satisfies max(0,a+b-1)<=o<=min(a,b), hence

    max(a,b)<=u<=min(1,a+b).

The result follows from inclusion–exclusion and nonnegative sizes of the four paired outcome categories. For two methods both with recall 0.8, the union may have recall anywhere from 0.8 to 1.0. Under a special independence assumption it would have recall 0.96, but the assumption is not implied by using different models or vendors.

Define overlap using paired reference items; count distinct study families where the outcome concerns studies rather than reports. A method that retrieves the same 80% as another adds no recall, even if its own performance is strong. A less accurate method may add more unique relevant evidence. Extra retrieved irrelevant records may increase reviewer workload and costs; union recall alone does not determine the preferred design.

## 3. Bottleneck sensitivity

For a fixed product of nonnegative conditional retentions, increasing one stage from r_i to r'_i yields an absolute change of

    (r'_i-r_i) product_(j != i) r_j.

Under the explicit assumption that every other conditional retention remains unchanged, this is a useful sensitivity calculation. In practice, altering discovery changes the mix seen by screening and extraction and may change their conditional performance. A stage improvement may also affect review burden. Do not interpret the expression as a causal intervention effect.

For example, with discovery 0.8 and subsequent conditional screening 0.95 and extraction usability 0.9, all-stage retention is 0.684. Raising screening to 0.99 changes the modeled result to 0.7128, while raising discovery to 0.95 with the original other stages changes it to 0.81225. These are invented conditions, not estimates of clinical literature performance.

## 4. Error significance

Let relevant items have nonnegative externally justified weights w_i with positive total. Weighted retention is the fraction of total reference weight retained. The same sequential identity holds when all stage retentions are measured using those weights. Ordinary recall can obscure missed high-consequence studies. Choosing weights is not a mathematical way to determine clinical importance or evidence certainty; it requires justified and independently reviewed decisions. A single omitted trial may reverse an inference even if overall item recall is high.

## 5. Queue conservation

Let B_t be the number of pending decision questions at the start of a period, A_t new questions, and C_t questions resolved by an accountable decision in that period. Under no other flows, B_(t+1)=B_t+A_t-C_t, with 0<=C_t<=B_t+A_t. If new questions consistently exceed completed decisions, backlog grows even when draft production increases. A rejection or no-change decision can count as a resolution if it is independently justified. A generated summary does not count.

The actual service can reopen questions, reprioritize them, merge duplicates or retire irrelevant ones; record those flows separately. The model does not assign clinical urgency or staffing. The objective is correct decisions, not emptying a queue by prematurely closing questions.

## 6. Study design

Evaluate paired retrieval overlap, complete pipeline retention, material errors, review workload, decision accuracy, actual implementation and patient outcomes. Use independent reference construction, current model versions, representative questions and held-out evaluation. Include negative evidence and non-English sources as appropriate. Do not infer patient benefit from review recall.

The companion simulation varies fictional recall, overlap and conditional retention. All effects are mathematical consequences of assumptions. No actual evidence review system has been evaluated.
