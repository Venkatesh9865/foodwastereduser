import { useState, useRef } from 'react';
import { Card, Button, message, Typography, Alert } from 'antd';
import { Camera, Upload } from 'lucide-react';

const { Title, Text } = Typography;

const SimpleCamera = () => {
  const [preview, setPreview] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [connected, setConnected] = useState<boolean | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const checkBackend = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/health');
      if (response.ok) {
        setConnected(true);
        message.success('Backend connected!');
      } else {
        setConnected(false);
        message.error('Backend not responding');
      }
    } catch (error) {
      setConnected(false);
      message.error('Cannot connect to backend');
    }
  };

  const getPreview = async () => {
    setLoading(true);
    try {
      const response = await fetch('http://localhost:5000/api/camera/preview');
      const data = await response.json();
      
      if (data.success && data.image) {
        setPreview(data.image);
        message.success('Camera preview loaded');
      } else {
        message.error(data.error || 'Camera not available');
      }
    } catch (error) {
      message.error('Failed to get camera preview');
    } finally {
      setLoading(false);
    }
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      setPreview(e.target?.result as string);
      message.success('Image uploaded successfully');
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="max-w-2xl mx-auto space-y-4">
      <Card>
        <Title level={4}>📷 Camera & Upload</Title>
        <Text type="secondary">
          Capture from camera or upload image files
        </Text>
      </Card>

      {/* Connection Status */}
      {connected === false && (
        <Alert
          message="Backend Not Connected"
          description="Please run start_backend.bat to enable camera features"
          type="warning"
          showIcon
          action={
            <Button size="small" onClick={checkBackend}>
              Retry
            </Button>
          }
        />
      )}

      {/* Camera Controls */}
      <Card>
        <div className="space-y-4">
          <div className="flex gap-3">
            <Button
              type="primary"
              icon={<Camera className="w-4 h-4" />}
              onClick={getPreview}
              loading={loading}
              disabled={connected === false}
            >
              Get Camera Preview
            </Button>
            
            <Button
              icon={<Upload className="w-4 h-4" />}
              onClick={() => fileInputRef.current?.click()}
            >
              Upload Image
            </Button>
            
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleFileUpload}
              className="hidden"
            />
          </div>

          {/* Preview Area */}
          <div className="bg-gray-100 rounded-lg min-h-[300px] flex items-center justify-center">
            {loading ? (
              <div className="text-center">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500 mx-auto mb-2"></div>
                <Text>Loading camera...</Text>
              </div>
            ) : preview ? (
              <img
                src={preview}
                alt="Preview"
                className="max-w-full max-h-[400px] object-contain rounded"
              />
            ) : (
              <div className="text-center text-gray-400">
                <Camera className="w-16 h-16 mx-auto mb-2 opacity-50" />
                <Text type="secondary">No image loaded</Text>
                <br />
                <Text type="secondary" className="text-sm">
                  Use camera or upload an image
                </Text>
              </div>
            )}
          </div>
        </div>
      </Card>

      {/* Instructions */}
      <Card>
        <Title level={5}>📋 Instructions</Title>
        <div className="space-y-2">
          <Text>1. Start backend: run start_backend.bat</Text>
          <br />
          <Text>2. Click "Get Camera Preview" to use camera</Text>
          <br />
          <Text>3. Or click "Upload Image" to select a file</Text>
          <br />
          <Text>4. Camera requires proper permissions and drivers</Text>
        </div>
      </Card>
    </div>
  );
};

export default SimpleCamera;