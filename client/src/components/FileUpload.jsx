import { useState, useRef } from 'react'
import { UploadCloud, Image } from 'lucide-react'

export function FileUpload({ onUpload }) {
    const [isDragging, setIsDragging] = useState(false);
    const fileInputRef = useRef(null);

    const handleDrag = (e) => {
        e.preventDefault();
        if (e.type === "dragenter" || e.type === "dragover") setIsDragging(true);
        else setIsDragging(false);
    };

    const handleDrop = (e) => {
        e.preventDefault();
        setIsDragging(false);
        if (e.dataTransfer.files[0]) onUpload(e.dataTransfer.files[0]);
    };

    return (
        <div
            onClick={() => fileInputRef.current?.click()}
            onDragEnter={handleDrag} onDragLeave={handleDrag} onDragOver={handleDrag} onDrop={handleDrop}
            className={`
            h-80 border-2 border-dashed rounded-3xl flex flex-col items-center justify-center cursor-pointer transition-all duration-300
            ${isDragging ? 'border-fasal-primary bg-fasal-light scale-[0.99]' : 'border-gray-300 hover:border-fasal-primary hover:bg-gray-50'}
        `}
        >
            <input ref={fileInputRef} type="file" className="hidden" accept="image/*" onChange={(e) => e.target.files[0] && onUpload(e.target.files[0])} />

            <div className={`w-20 h-20 rounded-full flex items-center justify-center mb-6 transition-colors ${isDragging ? 'bg-fasal-primary text-white' : 'bg-green-50 text-fasal-primary'}`}>
                <UploadCloud className="w-10 h-10" />
            </div>

            <h3 className="text-xl font-bold text-gray-800 mb-2">Click to Upload Image</h3>
            <p className="text-gray-500">or drag and drop here</p>
        </div>
    )
}
