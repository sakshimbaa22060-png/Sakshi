
import React, { useState, useRef, useEffect } from 'react';

interface CameraInputProps {
  value: string | null;
  onCapture: (dataUrl: string) => void;
  onRetake: () => void;
}

const CameraIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
);

const RetakeIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M4 4v5h5M20 20v-5h-5" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M4 9a9 9 0 0114.12-5.12M20 15a9 9 0 01-14.12 5.12" />
    </svg>
);


const CameraInput: React.FC<CameraInputProps> = ({ value, onCapture, onRetake }) => {
  const [isStreaming, setIsStreaming] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const streamRef = useRef<MediaStream | null>(null);

  useEffect(() => {
    // If a photo is captured, we don't need the camera.
    if (value) {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach(track => track.stop());
        streamRef.current = null;
        setIsStreaming(false);
      }
      return;
    }

    // Flag to prevent updates on an unmounted component.
    let isMounted = true;

    const startCamera = async () => {
      if (streamRef.current || !isMounted) return;
      
      try {
        const constraints = { video: { facingMode: { ideal: 'environment' } } };
        let stream: MediaStream;

        try {
            stream = await navigator.mediaDevices.getUserMedia(constraints);
        } catch (e) {
            console.warn("Could not get environment camera, falling back to default.", e);
            stream = await navigator.mediaDevices.getUserMedia({ video: true });
        }

        if (!isMounted) {
          stream.getTracks().forEach(track => track.stop());
          return;
        }

        streamRef.current = stream;
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
        setIsStreaming(true);
      } catch (err) {
        console.error("Error accessing camera:", err);
        if (isMounted) {
            setError("Could not access camera. Please grant permission in your browser settings and refresh the page.");
        }
      }
    };

    startCamera();

    // Cleanup function.
    return () => {
      isMounted = false;
      if (streamRef.current) {
        streamRef.current.getTracks().forEach(track => track.stop());
        streamRef.current = null;
      }
      setIsStreaming(false);
    };
  }, [value]);

  const handleCapture = () => {
    if (videoRef.current && canvasRef.current) {
      const video = videoRef.current;
      const canvas = canvasRef.current;
      
      const MAX_DIMENSION = 1024;
      let { videoWidth: width, videoHeight: height } = video;

      if (width > height) {
        if (width > MAX_DIMENSION) {
          height = Math.round(height * (MAX_DIMENSION / width));
          width = MAX_DIMENSION;
        }
      } else {
        if (height > MAX_DIMENSION) {
          width = Math.round(width * (MAX_DIMENSION / height));
          height = MAX_DIMENSION;
        }
      }

      canvas.width = width;
      canvas.height = height;
      const context = canvas.getContext('2d');
      
      if (context) {
        context.drawImage(video, 0, 0, width, height);
        const capturedDataUrl = canvas.toDataURL('image/jpeg', 0.85);
        onCapture(capturedDataUrl);
      }
    }
  };
  
  const handleRetake = () => {
    onRetake();
    setError(null);
  };

  if (error) {
    return <div className="p-4 text-red-700 bg-red-100 border border-red-400 rounded-lg">{error}</div>;
  }

  return (
    <div className="w-full">
      <div className="relative w-full aspect-video bg-gray-800 rounded-lg overflow-hidden border-2 border-gray-300">
        {value ? (
          <img src={value} alt="Captured" className="w-full h-full object-cover" />
        ) : (
          <video ref={videoRef} autoPlay playsInline muted className="w-full h-full object-cover"></video>
        )}
         {!value && isStreaming && <div className="absolute inset-0 border-4 border-dashed border-white/30 rounded-lg"></div>}
      </div>
      <canvas ref={canvasRef} className="hidden"></canvas>
      <div className="mt-4 flex justify-center">
        {value ? (
           <button
             type="button"
             onClick={handleRetake}
             className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-gray-600 hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500 transition-colors"
           >
            <RetakeIcon />
             Retake Photo
           </button>
        ) : (
           <button
             type="button"
             onClick={handleCapture}
             disabled={!isStreaming}
             className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
           >
            <CameraIcon />
             Take Photo
           </button>
        )}
      </div>
    </div>
  );
};

export default CameraInput;
