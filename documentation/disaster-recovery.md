# Disaster Recovery Plan

## Backup Strategy
- PostgreSQL full backup daily
- Incremental backup every 4 hours
- Kubernetes manifests stored in Git
- Application images stored in container registry

## RPO and RTO
- Recovery Point Objective: 15 minutes for critical data
- Recovery Time Objective: 30 minutes for critical services

## Recovery Steps
1. Restore database backup.
2. Recreate Kubernetes namespace.
3. Redeploy Helm charts.
4. Validate health endpoints.
5. Switch DNS traffic to recovered environment.
