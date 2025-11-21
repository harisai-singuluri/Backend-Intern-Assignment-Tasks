Short scalability note:

1. Split services: move auth and tasks into separate microservices behind an API Gateway.
2. Add Redis for caching and session/refresh token store.
3. Use managed MongoDB (Atlas) with read replicas for high availability.
4. Add load balancing (multiple backend replicas behind LB) and autoscaling.
5. Add centralized logging & tracing (ELK + Jaeger) and CI/CD pipelines.
