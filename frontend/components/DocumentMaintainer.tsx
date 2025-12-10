'use client';

import { useEffect, useState } from 'react';

interface Document {
  id: number;
  filename: string;
  size: number;
  created_at: string;
}

// const documents = [
//   {
//     name: 'Prescription.pdf',
//     size: '240 KB',
//     uploadedOn: '2025-01-14',
//   },
//   {
//     name: 'Blood_Test_Report.pdf',
//     size: '530 KB',
//     uploadedOn: '2025-01-10',
//   },
//   {
//     name: 'Prescription.pdf',
//     size: '240 KB',
//     uploadedOn: '2025-01-14',
//   },
//   {
//     name: 'Blood_Test_Report.pdf',
//     size: '530 KB',
//     uploadedOn: '2025-01-10',
//   },
//   {
//     name: 'Prescription.pdf',
//     size: '240 KB',
//     uploadedOn: '2025-01-14',
//   },
//   {
//     name: 'Blood_Test_Report.pdf',
//     size: '530 KB',
//     uploadedOn: '2025-01-10',
//   },
//   {
//     name: 'Prescription.pdf',
//     size: '240 KB',
//     uploadedOn: '2025-01-14',
//   },
//   {
//     name: 'Blood_Test_Report.pdf',
//     size: '530 KB',
//     uploadedOn: '2025-01-10',
//   },
//   {
//     name: 'Prescription.pdf',
//     size: '240 KB',
//     uploadedOn: '2025-01-14',
//   },
//   {
//     name: 'Blood_Test_Report.pdf',
//     size: '530 KB',
//     uploadedOn: '2025-01-10',
//   },
//   {
//     name: 'Prescription.pdf',
//     size: '240 KB',
//     uploadedOn: '2025-01-14',
//   },
//   {
//     name: 'Blood_Test_Report.pdf',
//     size: '530 KB',
//     uploadedOn: '2025-01-10',
//   },
//   {
//     name: 'Prescription.pdf',
//     size: '240 KB',
//     uploadedOn: '2025-01-14',
//   },
//   {
//     name: 'Blood_Test_Report.pdf',
//     size: '530 KB',
//     uploadedOn: '2025-01-10',
//   },
// ];

const DocumentMaintainer = () => {
  const [fileName, setFileName] = useState('No file selected');
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [documents, setDocuments] = useState<Document[]>([]);
  const [isUploading, setIsUploading] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  const fetchALLDocuments = async() => {
    try {
      setIsLoading(true);
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}`);
      const data = await res.json();
      console.log("Fetched documents: ", data);
      // Ensure data is an array
      setDocuments(Array.isArray(data) ? data : []);
    } catch (error) {
      console.log("Error in fetching all documents: ", error);
      setDocuments([]); // Set to empty array on error
    } finally {
      setIsLoading(false);
    }
  }

  const uploadFile = async() => {
    if (!selectedFile) {
      alert('Please select a file first');
      return;
    }
    try{
      setIsUploading(true);
      const formData = new FormData();
      formData.append('file', selectedFile);
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/upload`,{
        method: 'POST',
        body: formData
      });
      const data = await res.json();
      if (res.ok) {
        console.log("Upload successful:", data);
        alert('File uploaded successfully!');
        setSelectedFile(null);
        setFileName('No file selected');
        fetchALLDocuments();
      } else {
        console.error("Upload failed:", data);
        alert(`Upload failed: ${data.error}`);
      }
    }catch(error) {
      console.log("Error while uploading document: ", error);
    }finally{
      setIsUploading(false);
    }
  }

  const downloadDocument = async(id: number) => {
    try{
      window.open(`${process.env.NEXT_PUBLIC_API_BASE_URL}/${id}`, "_blank");
    }catch(error) {
      alert('Facing some error while downloading the document!');
    }
  }

  const deleteDocument = async (id: number) => {
    if (!confirm('Are you sure you want to delete this document?')) {
      return;
    }

    try {
      if (!id) {
        alert('Document is not present!');
        return
      }
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/${id}`, {
        method: 'DELETE',
      });

      if (res.ok) {
        alert('Document deleted successfully!');
        fetchALLDocuments();
      } else {
        const data = await res.json();
        alert(`Delete failed: ${data.error}`);
      }
    } catch (error) {
      console.log("Error deleting document:", error);
      alert('Error deleting document. Please try again.');
    }
  }

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  }

  useEffect(()=>{
    fetchALLDocuments();
  },[]);

  return (
    <div className='text-black bg-white h-[70vh] rounded-b-xl p-4 md:p-5 flex flex-col'>
      <div className='flex-shrink-0'>
        <span className='text-lg md:text-xl font-bold block mb-4'>Upload Medical Document</span>

        <div className='mb-6'>
        <input
          type='file'
          id='fileInput'
          accept='application/pdf'
          className='hidden'
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) {
              setSelectedFile(file);
              setFileName(file.name);
            } else {
              setSelectedFile(null);
              setFileName('No file selected');
            }
          }}
        />
        <label
          htmlFor='fileInput'
          className='inline-block text-black bg-[#FDFDFD] border px-3 py-2 md:px-4 md:py-1 rounded-lg cursor-pointer hover:bg-gray-50 transition-colors'
        >
          Choose File
        </label>
        <span className='text-sm text-gray-600 truncate max-w-[150px] md:max-w-[200px] ml-2 inline-block align-middle'>
          {fileName}
        </span>

        <div className='mt-3'>
          <button
            onClick={uploadFile}
            disabled={isUploading || !selectedFile}
            className='w-full md:w-25 h-10 bg-blue-500 rounded-xl hover:bg-blue-600 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed'
          >
            <span className='text-white'>
              {isUploading ? 'Uploading...' : 'Upload'}
            </span>
          </button>
          <p className='text-gray-500 text-sm mt-1'>Accepted files: PDF Only</p>
        </div>
        </div>
      </div>

      <div className='flex-1 overflow-y-auto'>
        <div className='flex justify-between items-center'>
          <p className='text-xl md:text-2xl py-4'>My Uploaded Documents</p>
          <button
            onClick={fetchALLDocuments}
            disabled={isLoading}
            className='w-25 h-8 bg-blue-500 rounded-xl hover:bg-blue-600 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed'
          >
            <span className='text-white'>
              {isLoading ? 'Resfreshing...' : 'Refresh'}
            </span>
          </button>
        </div>
        <div className='hidden md:block'>
          <table className='w-full border-collapse'>
            <thead className='sticky top-0 bg-gray-100 z-10 text-left'>
              <tr>
                <th className='p-3 font-medium'>Document Name</th>
                <th className='p-3 font-medium'>Size</th>
                <th className='p-3 font-medium'>Uploaded On</th>
                <th className='p-3 font-medium text-center'>Actions</th>
              </tr>
            </thead>
            <tbody>
              {documents?.map((doc) => (
                <tr key={doc.id} className='border-b'>
                  <td className='p-3'>{doc.filename}</td>
                  <td className='p-3'>{formatFileSize(doc.size)}</td>
                  <td className='p-3'>{formatDate(doc.created_at)}</td>
                  <td className='p-3 flex gap-3 justify-center'>
                    <button 
                      className='px-3 py-1 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700 transition-colors'
                      onClick={() => downloadDocument(doc.id)}
                    >
                      Download
                    </button>
                    <button
                      onClick={() => deleteDocument(doc.id)}
                      className='px-3 py-1 bg-red-600 text-white text-sm rounded-lg hover:bg-red-700 transition-colors'
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className='md:hidden space-y-4'>
          {documents?.map((doc) => (
            <div key={doc.id} className='bg-gray-50 p-4 rounded-lg border'>
              <div className='flex justify-between items-start mb-2'>
                <h3 className='font-medium text-sm break-all flex-1 mr-2'>{doc.filename}</h3>
                <div className='flex gap-2 flex-shrink-0'>
                  <button className='px-2 py-1 bg-blue-600 text-white text-xs rounded hover:bg-blue-700 transition-colors'>
                    Download
                  </button>
                  <button
                    onClick={() => deleteDocument(doc.id)}
                    className='px-2 py-1 bg-red-600 text-white text-xs rounded hover:bg-red-700 transition-colors'
                  >
                    Delete
                  </button>
                </div>
              </div>
              <div className='text-xs text-gray-600 space-y-1'>
                <p>Size: {formatFileSize(doc.size)}</p>
                <p>Uploaded: {formatDate(doc.created_at)}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default DocumentMaintainer;
