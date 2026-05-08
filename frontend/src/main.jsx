import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { ShieldCheck, Server, Activity, Cloud } from 'lucide-react';
import './style.css';

const API = import.meta.env.VITE_API_URL || 'http://localhost:8080';

function App() {
  const [products, setProducts] = useState([]);
  const [health, setHealth] = useState('checking');
  useEffect(() => {
    fetch(`${API}/api/products`).then(r => r.json()).then(setProducts).catch(() => setProducts([]));
    fetch(`${API}/actuator/health`).then(r => r.json()).then(d => setHealth(d.status)).catch(() => setHealth('DOWN'));
  }, []);
  return <main className="page">
    <section className="hero">
      <h1>Production-Ready E-Commerce DevOps Platform</h1>
      <p>React + Spring Boot application with CI/CD, Docker, Kubernetes, Terraform, monitoring, security and disaster recovery.</p>
      <div className="status">Backend Status: <b>{health}</b></div>
    </section>
    <section className="grid">
      <Card icon={<Cloud/>} title="Infrastructure as Code" text="Terraform modules for VPC, EKS, RDS and networking." />
      <Card icon={<Server/>} title="Kubernetes Deployment" text="Kubernetes manifests and Helm charts with HPA and probes." />
      <Card icon={<Activity/>} title="Monitoring" text="Prometheus, Grafana, Loki and Alertmanager setup." />
      <Card icon={<ShieldCheck/>} title="Security" text="Trivy scanning, network policies and secure container settings." />
    </section>
    <section className="products">
      <h2>Sample Products from Backend</h2>
      <div className="product-grid">{products.map(p => <div className="product" key={p.id}><h3>{p.name}</h3><p>{p.description}</p><strong>₹{p.price}</strong></div>)}</div>
    </section>
  </main>
}
function Card({icon,title,text}) { return <div className="card"><div>{icon}</div><h3>{title}</h3><p>{text}</p></div> }
createRoot(document.getElementById('root')).render(<App />);
