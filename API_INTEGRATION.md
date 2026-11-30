# NURTURA 3.0 — BACKEND INTEGRATION SPECIFICATION
> **Document Purpose:** Complete clinical API contract for the backend engineering team building with Node.js, Express, and MongoDB.

---

## 1. Architectural Overview & Conventions

1. **Protocol & Port:** Defaults to `http://localhost:5000/api` (configurable via `VITE_API_BASE_URL` in `.env`).
2. **Data Format:** Standard JSON (`application/json; charset=utf-8`) for all requests and responses (except multipart file uploads).
3. **Authentication Strategy:**
   - Standard HTTP Header: `Authorization: Bearer <jwt_token>`
   - Stored in browser `localStorage.getItem('nurtura_auth_token')`.
   - The token should encode `{ userId: string, role: 'parent' | 'doctor' | 'admin' }`.
4. **Identifier Conventions:**
   - IDs are treated as standard alphanumeric strings (compatible with MongoDB `ObjectId.toString()`).
   - Example user ID: `usr_663f19a0e4b01` or `663f19a0e4b01a2c3d4e5f6a`.
   - Example baby ID: `baby_663f1a23e4b02`.

---

## 2. Standard Envelope & Error Format

### Success Response Envelope
```json
{
  "success": true,
  "message": "Operation completed successfully",
  "data": { ... },
  "meta": {
    "page": 1,
    "limit": 20,
    "total": 128,
    "totalPages": 7
  }
}
```

### Error Response Envelope
```json
{
  "success": false,
  "status": 400,
  "message": "Validation failed on baby birth date",
  "errors": {
    "dateOfBirth": ["Date cannot be in the future"],
    "currentWeightKg": ["Must be a positive numeric value"]
  }
}
```

Common HTTP status codes used:
- `200 OK`: Request succeeded.
- `201 Created`: Resource successfully registered.
- `400 Bad Request`: Payload validation failed.
- `401 Unauthorized`: Missing or expired Bearer token.
- `403 Forbidden`: Insufficient role permissions (e.g. non-doctor attempting to sign SOAP notes).
- `404 Not Found`: Baby or record ID does not exist.
- `500 Internal Server Error`: Unhandled exception.

---

## 3. Authentication & User Endpoints

### `POST /auth/login`
- **Body:**
  ```json
  {
    "email": "sarah.jenkins@example.com",
    "password": "SecurePassword123!",
    "rememberMe": true
  }
  ```
- **Response `data`:**
  ```json
  {
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "user": {
      "id": "663f19a0e4b01a2c3d4e5f6a",
      "name": "Sarah Jenkins",
      "email": "sarah.jenkins@example.com",
      "role": "parent",
      "avatar": "https://...",
      "createdAt": "2026-01-15T08:00:00Z"
    }
  }
  ```

### `POST /auth/register/parent`
- **Body:**
  ```json
  {
    "name": "Sarah Jenkins",
    "email": "sarah@example.com",
    "phone": "+1 (555) 012-3456",
    "password": "SecurePassword123!"
  }
  ```

### `POST /auth/register/doctor` (Multipart form-data)
- **Fields:**
  - `name`: string
  - `email`: string
  - `phone`: string
  - `password`: string
  - `qualification`: string (e.g. "MD, DCH (Pediatrics)")
  - `registrationNumber`: string (e.g. "MED-REG-847291")
  - `specialization`: string (e.g. "Neonatology")
  - `yearsOfExperience`: number
  - `clinicOrHospital`: string
  - `document`: file binary (PDF, PNG, JPG)

---

## 4. Baby Profile Management

### `GET /babies`
- Headers: `Authorization: Bearer <token>`
- Response: Returns all babies belonging to the authenticated parent or authorized for the doctor.

### `POST /babies`
- **Body:**
  ```json
  {
    "name": "Aarav Sharma",
    "gender": "male",
    "dateOfBirth": "2026-05-15",
    "bloodGroup": "O+",
    "birthWeightKg": 3.3,
    "birthHeightCm": 50.0,
    "headCircumferenceCm": 35.0,
    "allergies": ["None"],
    "emergencyContact": {
      "name": "David Jenkins",
      "relationship": "Father",
      "phone": "+1 (555) 987-6543"
    }
  }
  ```

---

## 5. Daily Health & Routine Trackers

### Feeding: `POST /tracking/feeding`
```json
{
  "babyId": "663f1a23e4b02",
  "date": "2026-11-21",
  "time": "13:30",
  "type": "breast",
  "durationMinutes": 18,
  "side": "left",
  "notes": "Fed calmly, good latch"
}
```

### Sleep: `POST /tracking/sleep`
```json
{
  "babyId": "663f1a23e4b02",
  "date": "2026-11-21",
  "startTime": "14:00",
  "endTime": "15:30",
  "durationMinutes": 90,
  "type": "nap",
  "quality": "peaceful"
}
```

### Diaper: `POST /tracking/diaper`
```json
{
  "babyId": "663f1a23e4b02",
  "date": "2026-11-21",
  "time": "11:00",
  "type": "mixed",
  "color": "Mustard yellow",
  "notes": "Healthy consistency"
}
```

### Growth: `POST /tracking/growth`
```json
{
  "babyId": "663f1a23e4b02",
  "date": "2026-11-21",
  "ageInMonths": 6,
  "weightKg": 7.8,
  "heightCm": 67.5,
  "headCircumferenceCm": 43.2,
  "notes": "6-month routine evaluation"
}
```

---

## 6. Vaccinations & Immunization Schedules

### `GET /vaccinations?babyId=:id`
- Returns full recommended immunization schedule for the baby's age with statuses (`completed`, `upcoming`, `pending`).

### `PATCH /vaccinations/:id`
```json
{
  "status": "completed",
  "administeredDate": "2026-11-28",
  "batchNumber": "HEXA-9102",
  "clinicName": "Blossom Pediatric Clinic"
}
```

---

## 7. Pediatrician Clinical Modules

### `POST /clinical/soap-notes`
```json
{
  "babyId": "663f1a23e4b02",
  "subjective": "Parent reports infant is sleeping 6-7 hours stretch...",
  "objective": "Weight 7.8 kg (56th percentile). Fontanelle flat/soft...",
  "assessment": "Healthy 6-month-old infant meeting milestones appropriately...",
  "plan": "1. Administer 6-month booster. 2. Continue Vitamin D3 drops."
}
```

### `POST /clinical/prescriptions`
```json
{
  "babyId": "663f1a23e4b02",
  "medicines": [
    {
      "name": "Cholecalciferol (Vitamin D3) Infant Drops",
      "dosage": "400 IU (1 ml)",
      "frequency": "Once daily",
      "duration": "Ongoing until 12 months",
      "instructions": "Administer after morning feed"
    }
  ]
}
```

---

## 8. AI Chatbot Integration Interface

### `POST /ai/chat`
- **Request Body:**
  ```json
  {
    "babyId": "663f1a23e4b02",
    "question": "Explain my baby's latest growth measurements.",
    "history": [
      { "sender": "user", "text": "Hi" },
      { "sender": "assistant", "text": "Hello!" }
    ]
  }
  ```
- **Backend Responsibility:**
  1. Retrieve baby metrics (age, current weight, height, percentiles).
  2. Inject system prompt with pediatric safety guardrails (no emergency triage, no direct drug prescriptions).
  3. Query LLM (e.g., Gemini API).
- **Expected Response:**
  ```json
  {
    "success": true,
    "data": {
      "id": "msg_89410",
      "sender": "assistant",
      "text": "Based on Aarav's latest recorded weight of 7.8 kg...",
      "timestamp": "14:20"
    }
  }
  ```

---

## 9. Administrator & Compliance API

- `GET /admin/stats`: High-level metrics (total parents, doctors, baby profiles).
- `GET /admin/verifications`: List doctors with `verificationStatus: 'pending'`.
- `PATCH /admin/verifications/:doctorId`: Set status to `'approved'` | `'rejected'` | `'documents_required'`.
- `GET /admin/audit-logs`: Paginated audit events.
