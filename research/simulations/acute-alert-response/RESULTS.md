# Fictional alert and receiving-service results

| Scenario | Notices | Completed reference episodes | Window-observable completion fraction | Review stock | Receiving stock |
|---|---:|---:|---:|---:|---:|
| ordinary_alerts | 4129.9 | 786.1 | 58.9% | 139.9 | 18.3 |
| higher_detection | 4752.0 | 806.9 | 11.9% | 762.0 | 23.4 |
| higher_false_volume | 5266.9 | 621.7 | 6.4% | 1276.9 | 9.7 |
| higher_repetition | 5788.8 | 565.7 | 4.5% | 1798.8 | 7.2 |
| grouped_ideal | 1890.4 | 786.1 | 58.9% | 19.7 | 41.5 |
| grouping_loss | 1807.5 | 730.9 | 64.8% | 18.8 | 9.5 |
| review_expansion | 4129.9 | 786.1 | 58.9% | 43.0 | 41.5 |
| receiving_expansion | 4129.9 | 792.9 | 71.0% | 139.9 | 10.1 |
| integrated | 1890.4 | 812.2 | 72.0% | 19.7 | 10.3 |
| stronger_conventional_proxy | 2471.0 | 812.2 | 72.0% | 25.7 | 10.3 |
| limited_coverage | 1050.2 | 451.2 | 40.0% | 10.9 | 5.7 |
| surge | 2016.5 | 786.1 | 30.3% | 19.7 | 107.7 |
| shared_outage | 1969.2 | 739.2 | 27.3% | 19.7 | 138.9 |
| receiving_outage | 1890.4 | 719.2 | 28.0% | 19.7 | 121.5 |
| higher_detection_grouped | 2092.6 | 806.9 | 11.9% | 21.8 | 195.4 |
| no_false_receiving | 1890.4 | 812.2 | 72.0% | 19.7 | 8.6 |

Under the stipulated mechanism, redundant review can consume capacity without increasing unique reference-episode completions. Grouping can release review capacity but loss of a representative lowers the maximum number of episodes reachable through the modeled pathway. The oracle-like retention parameters are not an evaluated grouping method. A receiving constraint can remain binding even after review improves. The complete observation window and all reference episodes in matured cohorts are used for the window-specific fraction, not merely episodes that generate a notice.

The grid explores input coverage, detection, false notices, repeat volume, grouping error, review capacity and receiving capacity. These assumptions are not estimated and cannot rank clinical policies. The named surge/outage configurations additionally vary temporary demand and capacity. No mortality, patient harm, appropriate care or clinical effects are estimated.
