# Deployment Guide

## Local Deployment
Run `docker compose up --build` from the project root.

## Kubernetes Deployment
```bash
kubectl apply -f infrastructure/kubernetes/base/namespaces/namespaces.yaml
kubectl apply -f infrastructure/kubernetes/base/services/product-service.yaml
helm upgrade --install frontend infrastructure/helm/frontend
helm upgrade --install product-service infrastructure/helm/product-service
```

## Terraform Deployment
```bash
cd infrastructure/terraform
terraform init
terraform plan -var-file=environments/dev/terraform.tfvars
terraform apply -var-file=environments/dev/terraform.tfvars
```

## Production Checklist
- Configure real cloud credentials
- Configure Docker registry image names
- Replace sample secrets
- Configure domain and TLS certificate
- Enable monitoring alerts
- Test backup and restore
