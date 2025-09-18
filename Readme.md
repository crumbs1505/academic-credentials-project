# Academic Credentials Microservice

A microservice for issuing and verifying academic credentials using PolygonID SDK.

## Setup Instructions

1) Install dependencies: `npm i`
2) Run build: `npm run build`
3) Start server: `npm run start`
4) Configure MongoDB connection string in `.env` file (rename from `.env.local`)

## API Endpoints

- `POST /initialize` - Initialize the issuer DID
- `POST /create-user-did` - Create a new user DID
- `POST /issue-academic-credential` - Issue an academic credential
- `POST /get-academic-credentials` - Get academic credentials owned by a DID

## Academic Credential Schema

The service issues credentials with the following academic information:
- Student Name
- Degree (e.g., Bachelor of Science, Master of Arts)
- Major/Field of Study
- GPA
- Graduation Year
- Institution Name
- Student Email
