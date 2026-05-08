# Architecture

Users access the React frontend through an ingress/load balancer. The frontend communicates with the Spring Boot product service. PostgreSQL stores product data, Redis supports caching, and Prometheus scrapes backend metrics. Grafana visualizes metrics, Loki stores logs, and Alertmanager sends alerts.

```text
User -> CDN/Ingress -> React Frontend -> Spring Boot API -> PostgreSQL
                                      -> Prometheus -> Grafana
                                      -> Loki       -> Alertmanager
```
