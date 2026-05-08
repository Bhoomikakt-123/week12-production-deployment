# Week 12: Production Deployment & DevOps Pipeline

## Project Overview
This project is a production-ready full-stack e-commerce application with a complete DevOps pipeline. It includes a React frontend, Spring Boot backend service, Docker containerization, GitHub Actions CI/CD, Terraform infrastructure structure, Kubernetes manifests, Helm charts, monitoring with Prometheus/Grafana/Loki/Alertmanager, security scanning, backup scripts, and disaster recovery documentation.

## Technology Stack
- Frontend: React + Vite
- Backend: Spring Boot 3 + Java 17 + Maven
- Database: PostgreSQL
- Cache: Redis
- Containerization: Docker + Docker Compose
- CI/CD: GitHub Actions
- Infrastructure as Code: Terraform
- Orchestration: Kubernetes + Helm
- Monitoring: Prometheus, Grafana, Loki, Alertmanager
- Security: Trivy, OWASP Dependency Check, Kubernetes Network Policies

## Folder Structure
```text
week12-production-deployment/
├── frontend/
├── backend/product-service/
├── infrastructure/
│   ├── terraform/
│   ├── kubernetes/
│   ├── helm/
│   └── scripts/
├── monitoring/
├── security/
├── databases/
├── documentation/
├── .github/workflows/
├── docker-compose.yml
└── README.md
```

## How to Run Locally
### Prerequisites
Install Node.js 18+, Java 17+, Maven, Docker Desktop, and Git.

### Run with Docker Compose
```bash
docker compose up --build
```
Open:
- Frontend: http://localhost:3000
- Backend API: http://localhost:8080/api/products
- Backend Health: http://localhost:8080/actuator/health
- Prometheus: http://localhost:9090
- Grafana: http://localhost:3001

### Run Frontend Manually
```bash
cd frontend
npm install
npm run dev
```

### Run Backend Manually
```bash
cd backend/product-service
mvn spring-boot:run
```

## GitHub Push Commands
```bash
git init
git add .
git commit -m "Week 12 Production Deployment DevOps Project"
git branch -M main
git remote add origin https://github.com/Bhoomikakt-123/week12-production-deployment.git
git push -u origin main
```

## DevOps Pipeline
The GitHub Actions pipeline performs code checkout, frontend build, backend test/package, Docker build validation, Trivy scanning, and deployment placeholder steps for Kubernetes.

## Deployment Note
Terraform and Kubernetes files are safe templates for submission and learning. Before deploying to a real cloud account, update AWS credentials, domain names, backend state bucket, database password, image repository names, and Kubernetes cluster details.

## Quality Standards Checklist
- [x] Complete project overview
- [x] Step-by-step setup instructions
- [x] Organized code structure
- [x] Frontend and backend implementation
- [x] Docker and Docker Compose
- [x] CI/CD workflow
- [x] Terraform IaC structure
- [x] Kubernetes and Helm deployment
- [x] Monitoring configuration
- [x] Security scanning configuration
- [x] Backup and disaster recovery documentation
