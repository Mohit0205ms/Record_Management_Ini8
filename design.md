1. Tech Stack Choices
----------------------------
Q1. What frontend framework did you use and why?
Ans> I have used Next.js as the front-end framework instead of plain React
      Reasons:-
      1. File-Based Routing :- simple routing with automatic route generation based on the file structure in the app/
      2. API Routes:- Allows creating backend API endpoint directly within the frontend project
      3. Built-in Optimizations:- it includeds automatic code splitting, image optimization without additional config
      4. TypeScript Integration:- native typeScript support with zero setup required.
      5. Modern React Features:- supports the latest React features like server components through the app router
      6. Easiser Deployement:- seamless deloyment options, especially with Vercel, through it works on any hosting platform.

Q2. What backend framework did you choose and why?
Ans> I have used Express.js as backend framework
      Reasons:- 
      1. Simplicity and Maturity:- express.js is the most widely used Node.js web framework with extensive communitysupport, middleware, and documentation
      2. Lightweight and Flexible:- express provides minimal structure, allowing developers to organize code as needed without imposing opinions on architecture.
      3. Rich Middleware ecosystem:- has thousands of middleware packages (like multer for file uploads, cors for cross-origin requests) that can be easily integrated
      4. Minimal Boilerplate:- requires less setup compared to more opinionated frameworks like NestJS, which is beneficial for rapid prototyping and smaller projects
    
Q3. What database did you choose and why?
Ans> I have used Neon which is PostgreSQL based serverless database.
      Reason:- 
      1. ACID compliance
      2. JSON support
      3. scalability
      4. auto-scaling
      5. zero maintenance

Q4. If you were to support 1,000 users, what changes would you consider?
Ans>  1. Cloud file storage s3 inasted of local for uploaded pdfs
      2. load balancing and multiple bakcend instances
      3. user authentication
      4. database optimization and conection pooling


2. Architecture Overview
--------------------------
Q1. Draw or describe the flow between frontend, backend, database, and file storage.
Ans> 

file upload flow
---------------------
user -> frontend (React/Next.js)
    | (FormData with file)
    v
backend (express.js) -> multer middleware
    | (saves file to uploads folder)
    v
backend -> database (postgreSQL/neon)
    | (stores filename, size, original_name)
    v
frontend <- success response

file download flow
---------------------
user -> frontend (click download)
    | (opens /:id URL)
    v
backend <- database query (get filename)
    | (locate file in uploads folder)
    v
user <- file stream (with original filename)

document list flow
---------------------
user -> frontend (page load)
    | (fetch /api/documents)
    v
backend <- database query (SELECT *)
    | (return document metadata)
    v
frontend <- JSON array (display table)


3. API Specification
---------------------------

base url: http://localhost:4000/api/documents

1. upload document
url: POST /upload
description: upload a pdf file to the server. stores it on disk and saves metadata to database
request:
        {
          file: <PDF file>
        }
response (success 200):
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
response (success 400/500):
                            {
                              "error": "No file uploaded" // or other error message
                            }

2. get all documents
url: GET /
description: retrieves list of all uploaded documents with metadata
request: no body required
response (success 200):
                      [
                        {
                          "id": 1,
                          "filename": "prescription_1765354049253.pdf",
                          "original_filename": "prescription.pdf", 
                          "size": 245760,
                          "created_at": "2025-01-15T10:30:00Z"
                        },
                        {
                          "id": 2,
                          "filename": "report_1765354100000.pdf",
                          "original_filename": "blood_test.pdf",
                          "size": 512000,
                          "created_at": "2025-01-15T10:35:00Z"
                        }
                      ]

3. download document
url: GET /:id
description: downloads the specified document file
request: no body required
response (sucess 200): Binary file stream with `Content-Disposition: attachment filename="original_filename.pdf"`
response (error 404):
                    {
                      "error": "Document not found"
                    }

4. delete document
url: DELETE /:id
description: deletes the document from database and file system
request: no body required
response (success 200):
                      {
                        "message": "Document deleted successfully"
                      }
response (error 404):
                    {
                      "error": "Document not found"
                    }

4. Data Flow Description
---------------------------

file upload 
---------------
1. user selects file -> frontend creates formData
2. POST /upload -> multer validates and saves file to disk with generated name
3. database stores metadata (generated filename, original name, size)
4. frontend shows success and refreshes list

file download
----------------
1. user clicks download -> opens /:id url
2. GET /:id -> database lookup for filename
3. file streamed from disk with original filename for download


5. Assumptions
----------------------
1. file types: only PDFs accepted for medical documents
2. file size: 5MB limit per file
3. authentication: none (single user environment )
4. storage: local filesystem for files, no cloud storage
