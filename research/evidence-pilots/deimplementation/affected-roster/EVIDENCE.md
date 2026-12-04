# Targeted evidence extraction

## Direct evidence

Christiaans-Dingelhoff and colleagues retrospectively examined 5,375 reviewed records across 14 Dutch hospitals. The record-review process identified 498 adverse events; 18 matched at least one of the four reporting systems (3.6% relative to that record-review set). The four systems included informal complaints, formal complaints, claims and professional incident reports.[^hc-e602]

This is an overlap result relative to a particular historical review process. It is not the absolute sensitivity of the four systems against all true adverse events, not a patient-level rate, not current national incidence, and not an AI intervention study. The reference itself can miss events. Linkage relied on event descriptions and dates; the abstract does not establish a perfect matching mechanism. Full text and independent appraisal remain outstanding. Claim C292 records the extraction.

## Methodological context

The International Working Group's review describes the simplest two-list method as depending on a closed population, correct linkage, independent captures and homogeneous capture probabilities.[^hc-e603] Brenner examines how two-source dependence can distort population estimates in surveillance settings.[^hc-e604] These motivate explicit sensitivity assumptions, not an assertion that a particular healthcare outage obeys a capture-recapture model.

The present package derives bounds for finite integer tables rather than estimating population size with an assumed independent capture model. The observed list counts are stipulated verified true positives. A separate off-list audit uses elementary hypergeometric tail inversion, not an implementation of optimal interval algorithms discussed in the previous source registry.[^hc-e560]

## Appraisal record

All three new PubMed records and abstracts were opened on 4 December 2026. The numerical extraction is from E602 abstract Methods and Results. The methods summaries are from E603 and E604 abstracts. No full-text appraisal, systematic review, formal certainty assessment, overlap analysis or independent scientific review is claimed. None estimates a clinical effect of AI.

## References

[^hc-e602]: Christiaans-Dingelhoff I, Smits M, Zwaan L, Lubberding S, van der Wal G, Wagner C. To what extent are adverse events found in patient records reported by patients and healthcare professionals via complaints, claims and incident reports? BMC Health Serv Res. 2011;11:49. https://doi.org/10.1186/1472-6963-11-49 ; https://pubmed.ncbi.nlm.nih.gov/21356056/ [E602](../../../../evidence/SOURCES.md#e602).
[^hc-e603]: International Working Group for Disease Monitoring and Forecasting. Capture-recapture and multiple-record systems estimation I: History and theoretical development. Am J Epidemiol. 1995;142(10):1047–1058. https://pubmed.ncbi.nlm.nih.gov/7485050/ [E603](../../../../evidence/SOURCES.md#e603).
[^hc-e604]: Brenner H. Use and limitations of the capture-recapture method in disease monitoring with two dependent sources. Epidemiology. 1995;6(1):42–48. https://doi.org/10.1097/00001648-199501000-00009 ; https://pubmed.ncbi.nlm.nih.gov/7888444/ [E604](../../../../evidence/SOURCES.md#e604).
[^hc-e560]: Wang W. Exact Optimal Confidence Intervals for Hypergeometric Parameters. J Am Stat Assoc. 2015;110:1491–1499. https://doi.org/10.1080/01621459.2014.966191 [E560](../../../../evidence/SOURCES.md#e560).
