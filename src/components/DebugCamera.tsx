import { useState, useRef, useEffect } from 'react';
import { Button, Card, Alert, Typography, Space } from 'antd';
import { Camera, RefreshCw } from 'lucide-react';

const { Title, Text } = Typography;

const DebugCamera = () => {
  const [preview, setPreview] = useState<string | null>(null);
  const [status, setStatus] = useState<string>('Not connected');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const checkBackend = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/health');
      if (response.ok) {
        setStatus('Backend connected ✅');
        setError(null);
        return true;
      } else {
        setStatus('Backend not responding ❌');
        setError('Backend server not running');
        return false;
      }
    } catch (err) {
      setStatus('Backend not available ❌');
      setError('Cannot connect to http://localhost:5000');
      return false;
    }
  };

  const getPreview = async () => {
    try {
      setLoading(true);
      const response = await fetch('http://localhost:5000/api/camera/preview');
      const data = await response.json();
      
      if (data.success && data.image) {
        setPreview(data.image);
        setStatus('Camera working ✅');
        setError(null);
      } else {
        setError(data.error || 'Failed to get camera preview');
        setStatus('Camera error ❌');
        setPreview(null);
      }
    } catch (err) {
      setError('Failed to fetch camera preview');
      setStatus('Connection error ❌');
      setPreview(null);
    } finally {
      setLoading(false);
    }
  };

  const startPreview = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }
    
    getPreview();
    intervalRef.current = setInterval(getPreview, 500); // Update every 500ms
  };

  const stopPreview = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    setPreview(null);
    setStatus('Preview stopped');
  };

  useEffect(() => {
    checkBackend();
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, []);

  return (
    <div className="max-w-4xl mx-auto p-4 space-y-4">
      <Card>
        <Title level={3}>🔧 Camera Debug Tool</Title>
        <Text type="secondary">
          Use this tool to test camera connectivity and preview
        </Text>
      </Card>

      {/* Status Card */}
      <Card>
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <Text strong>Status: {status}</Text>
            <Button 
              size="small" 
              icon={<RefreshCw className="w-4 h-4" />}
              onClick={checkBackend}
            >
              Check Backend
            </Button>
          </div>
          
          {error && (
            <Alert
              message="Error"
              description={error}
              type="error"
              showIcon
              closable
              onClose={() => setError(null)}
            />
          )}
        </div>
      </Card>

      {/* Camera Controls */}
      <Card>
        <div className="space-y-4">
          <Title level={5}>Camera Controls</Title>
          
          <Space>
            <Button
              type="primary"
              icon={<Camera className="w-4 h-4" />}
              onClick={startPreview}
              loading={loading}
            >
              Start Preview
            </Button>
            
            <Button
              onClick={stopPreview}
              disabled={!intervalRef.current}
            >
              Stop Preview
            </Button>
            
            <Button
              onClick={getPreview}
              loading={loading}
            >
              Single Capture
            </Button>
          </Space>
        </div>
      </Card>

      {/* Preview Area */}
      <Card>
        <Title level={5}>Camera Preview</Title>
        
        <div className="bg-gray-100 rounded-lg min-h-[400px] flex items-center justify-center">
          {loading ? (
            <div className="text-center">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500 mx-auto mb-2"></div>
              <Text>Loading camera...</Text>
            </div>
          ) : preview ? (
            <img
              src={preview}
              alt="Camera preview"
              className="max-w-full max-h-[400px] object-contain rounded"
            />
          ) : (
            <div className="text-center text-gray-400">
              <Camera className="w-16 h-16 mx-auto mb-2 opacity-50" />
              <Text type="secondary">No camera preview</Text>
              <br />
              <Text type="secondary" className="text-sm">
                Click "Start Preview" to see camera feed
              </Text>
            </div>
          )}
        </div>
      </Card>

      {/* Instructions */}
      <Card>
        <Title level={5}>📋 Troubleshooting</Title>
        <div className="space-y-2">
          <Text>1. Make sure Python backend is running (start_backend.bat)</Text>
          <br />
          <Text>2. Check if camera is connected and not used by other apps</Text>
          <br />
          <Text>3. Try running test_camera_simple.bat to test camera directly</Text>
          <br />
          <Text>4. Check Windows camera privacy settings</Text>
          <br />
          <Text>5. Close Skype, Teams, or other apps using camera</Text>
        </div>
      </Card>
    </div>
  );
};

export default DebugCamera;