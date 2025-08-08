
## Node.js App on Kubernetes (Minikube Example)

This project demonstrates how to deploy a simple Node.js app on Kubernetes using Minikube.

## Features
- Node.js HTTP server
- Dockerized app
- Kubernetes ConfigMap, Deployment, and Service
- Scalable with multiple replicas
- Access via NodePort or `minikube service`

## Prerequisites
- [Docker](https://www.docker.com/)
- [Minikube](https://minikube.sigs.k8s.io/docs/)
- [kubectl](https://kubernetes.io/docs/tasks/tools/)

## Setup Instructions

### 1. Start Minikube
```bash
minikube start
```

### 2. Point Docker CLI to Minikube
```bash
eval $(minikube docker-env)
```

### 3. Build Docker image inside Minikube
```bash
eval $(minikube docker-env)
docker build -t node-k8s-app:v2 .
```

### 3. Deploy to Kubernetes
```bash
kubectl apply -f k8s/
```

### 4. Access the Application
```bash
minikube service node-k8s-service
```