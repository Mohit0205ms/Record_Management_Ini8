# Medical Document Management System

A full-stack web application for uploading, storing, and managing medical PDF documents. Built with Next.js frontend and Express.js backend with PostgreSQL database.

## Features

- 📄 PDF document upload with validation
- 📋 Document listing with metadata (name, size, upload date)
- ⬇️ Document download with original filenames
- 🗑️ Document deletion
- 📱 Responsive web interface
- 🔒 File type and size validation

## Tech Stack

- **Frontend**: Next.js 16, React 19, TypeScript, Tailwind CSS
- **Backend**: Express.js, Node.js
- **Database**: PostgreSQL (Neon serverless)
- **File Storage**: Local filesystem
- **Other**: Multer for file uploads, CORS for cross-origin requests

## Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- PostgreSQL database (Neon account recommended)

## Local Development Setup

### 1. Clone and Install Dependencies

```bash
# Install backend dependencies
cd backend
npm install

# Install frontend dependencies
cd frontend
npm install
```

### 2. Environment Configuration

#### Backend (.env)
```env
PORT=4000
DATABASE_URL=your_neon_database_url_here
```

#### Frontend (.env)
```env
NEXT_PUBLIC_API_BASE_URL=http://localhost:4000/api/documents
```

### 3. Database Setup

1. Create a Neon PostgreSQL database
2. Run the following SQL to create the documents table:

```sql
CREATE TABLE documents (
  id SERIAL PRIMARY KEY,
  filename VARCHAR(255) NOT NULL,
  original_filename VARCHAR(255),
  size INTEGER NOT NULL,
  created_at TIMESTAMP DEFAULT NOW()
);
```

### 4. Start the Application

```bash
# Terminal 1: Start backend server
cd backend
node index.js

# Terminal 2: Start frontend development server
cd frontend
npm run dev
```

### 5. Access the Application

Open [http://localhost:3000](http://localhost:3000) in your browser.

## API Documentation

### Base URL
```
http://localhost:4000/api/documents
```

### Endpoints

#### 1. Get All Documents
```http
GET /
```

**Response:**
```json
[
  {
    "id": 1,
    "filename": "prescription_1765354049253.pdf",
    "original_filename": "prescription.pdf",
    "size": 245760,
    "created_at": "2025-01-15T10:30:00Z"
  }
]
```

#### 2. Upload Document
```http
POST /upload
Content-Type: multipart/form-data
```

**Request Body:**
```
file: <PDF file>
```

**Response:**
```json
{
  "message": "File uploaded successfully",
  "document": {
    "id": 1,
    "filename": "prescription_1765354049253.pdf",
    "original_filename": "prescription.pdf",
    "size": 245760,
    "created_at": "2025-01-15T10:30:00Z"
  }
}
```

#### 3. Download Document
```http
GET /:id
```

**Response:** Binary file download with original filename.

#### 4. Delete Document
```http
DELETE /:id
```

**Response:**
```json
{
  "message": "Document deleted successfully"
}
```

### Example API Calls

#### Upload File (cURL)
```bash
curl -X POST http://localhost:4000/api/documents/upload \
  -F "file=@/path/to/document.pdf"
```

#### Get All Documents (cURL)
```bash
curl http://localhost:4000/api/documents/
```

#### Download Document (cURL)
```bash
curl -O http://localhost:4000/api/documents/1
```

#### Delete Document (cURL)
```bash
curl -X DELETE http://localhost:4000/api/documents/1
```

### Postman Collection
Import the following collection into Postman:

```json
{
  "info": {
    "name": "Medical Documents API",
    "schema": "https://schema.getpostman.com/json/collection/v2.1.0/collection.json"
  },
  "item": [
    {
      "name": "Get All Documents",
      "request": {
        "method": "GET",
        "header": [],
        "url": {
          "raw": "http://localhost:4000/api/documents/",
          "protocol": "http",
          "host": ["localhost"],
          "port": "4000",
          "path": ["api", "documents", ""]
        }
      }
    },
    {
      "name": "Upload Document",
      "request": {
        "method": "POST",
        "header": [],
        "body": {
          "mode": "formdata",
          "formdata": [
            {
              "key": "file",
              "type": "file",
              "src": []
            }
          ]
        },
        "url": {
          "raw": "http://localhost:4000/api/documents/upload",
          "protocol": "http",
          "host": ["localhost"],
          "port": "4000",
          "path": ["api", "documents", "upload"]
        }
      }
    }
  ]
}
```

## Project Structure

```
Ini8/
├── backend/
│   ├── config/
│   │   └── database.js
│   ├── models/
│   │   └── Document.js
│   ├── routes/
│   │   └── document.js
│   ├── uploads/          # File storage directory
│   ├── .env
│   ├── index.js
│   └── package.json
├── frontend/
│   ├── app/
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   └── globals.css
│   ├── components/
│   │   ├── DocumentMaintainer.tsx
│   │   └── Navbar.tsx
│   ├── .env
│   └── package.json
├── design.md
└── README.md
```

## Assumptions & Limitations

- Maximum file size: 5MB
- File type: PDF only
- No user authentication
- Local file storage (not suitable for production)
- Single-user system
- Basic error handling

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

ISC
