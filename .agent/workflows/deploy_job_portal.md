---
description: Deploy Job Portal (frontend, backend, AI chatbot) with Docker Compose
---

1. **Prerequisites**
   - Install Docker Desktop (or Docker Engine) on your machine.
   - Ensure `docker` and `docker compose` commands are available in your PATH.
   - From the project root (`Job Portal`), verify the three Dockerfiles exist:
     - `backend/Dockerfile`
     - `frontend/Dockerfile`
     - `Ai Chatbot for webiste/Dockerfile`
   - Verify `docker-compose.yml` exists at the project root.

2. **Build and start all services**
   ```bash
   docker compose up --build
   ```
   - This will build each image and start containers:
     - Backend API on **http://localhost:3000**
     - Frontend UI on **http://localhost** (served by Nginx)
     - AI Chatbot API on **http://localhost:8000**

3. **Verify services**
   - Open a browser and navigate to the URLs above.
   - Test a sample API endpoint, e.g., `GET http://localhost:3000/home`.
   - Test the chatbot endpoint: `POST http://localhost:8000/ask` with JSON payload.

4. **Stop the stack**
   ```bash
   docker compose down
   ```
   - This stops containers and removes the network.

5. **Optional: Add a database**
   - Uncomment the `depends_on` and add a `db` service in `docker-compose.yml` if you need persistence.
   - Update backend `.env` with DB connection string.

6. **Troubleshooting**
   - Run `docker compose logs` to view logs.
   - Use `docker compose ps` to see container status.
   - If ports are already in use, adjust the port mappings in `docker-compose.yml`.
