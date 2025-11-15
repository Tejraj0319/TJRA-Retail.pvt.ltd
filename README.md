Analytics Backend Service

1. Architecture Decision

This system is designed for **fast ingestion of analytics events** while ensuring reliable processing and reporting.

Ingestion Service: Receives events via POST /event. 
Events are validated and immediately pushed to a Redis queue.
Why Redis?

  Acts as an in-memory queue for fast, asynchronous processing.
  Prevents blocking the client during database writes.
  Ensures events are reliably stored temporarily until the processor consumes them.

Processor Service: A background worker that pulls events from Redis and inserts them into MongoDB.
Reporting Service: Reads aggregated data from MongoDB and returns summaries via GET /stats.

Flow:
Client → Ingestion Service → Redis Queue → Processor Service → MongoDB → Reporting Service

2. Database Schema
We are using 
Collection: events

site_id    - String         
event_type - String
path       - String         
user_id    - String         
timestamp  - Date           


Example Document:
json
{
  "site_id": "site-abc-123",
  "event_type": "page_view",
  "path": "/pricing",
  "user_id": "user-xyz-789",
  "timestamp": "2025-11-12T19:30:01Z"
}


3. Setup Instructions
Prerequisites

 Node.js v20+
 Docker Desktop
 Optional: Postman for testing

Start Redis and MongoDB
 Redis
docker run -d --name redis -p 6379:6379 redis
 MongoDB
docker run -d --name mongodb -p 27017:27017 mongo


Check running containers:
docker ps
Start Services
Ingestion Service
cd ingestion-service
npm install
node index.js


Runs on port 3000

Processor Service

cd processor-service
npm install
node worker.js

Background worker processing events from Redis

Reporting Service

cd reporting-service
npm install
node index.js


Runs on port 3001

4. API Usage

4.1 Ingestion API

POST /event

POST http://localhost:3000/event 
{
  "site_id": "site-abc-123",
  "event_type": "page_view",
  "path": "/pricing",
  "user_id": "user-xyz-789",
  "timestamp": "2025-11-12T19:30:01Z"
}

Response:
{
  "message": "Event received successfully"
}


4.2 Reporting API

GET http://localhost:3001/stats?site_id=site-abc-123&date=2025-11-12

Response Example:

{
  "site_id": "site-abc-123",
  "date": "2025-11-12",
  "total_views": 1450,
  "unique_users": 212,
  "top_paths": [
    { "path": "/pricing", "views": 700 },
    { "path": "/blog/post-1", "views": 500 },
    { "path": "/", "views": 250 }
  ]
}