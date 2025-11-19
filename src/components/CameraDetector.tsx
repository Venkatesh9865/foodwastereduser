import { useState, useRef, useEffect } from 'react';
import { Button, Card, Spin, message, Badge, Space, Typography, Alert } from 'antd';
import { Camera, Upload, RefreshCw, CheckCircle, XCircle, Loader } from 'lucide-react';
import { captureAndDetect, detectUploadedImage, getCameraPreview, DetectionResult, Detection } from '../services/api';

const { Title, Text } = Typography;

interface CameraDetectorProps {
  onDetectionComplete?: (result: DetectionResult) => void;
  autoFillForm?: (detections: Detection[]) => void;
}

const CameraDetector = ({ onDetectionComplete, autoFillForm }: CameraDetectorProps) => {
  const [loading, setLoading] = useState(false);
  const [detecting, setDetecting] = useState(false);
  const [preview, setPreview] = useState<string | null>(null);
  const [result, setResult] = useState<DetectionResult | null>(null);
  const [apiConnected, setApiConnected] = useState<boolean | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const previewIntervalRef = useRef<NodeJS.Timeout | null>(null);

  // Check API connection on mount
  useEffect(() => {
    checkApiConnection();
    return () => {
      if (previewIntervalRef.current) {
        clearInterval(previewIntervalRef.current);
      }
    };
  }, []);

  const checkApiConnection = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/health');
      setApiConnected(response.ok);
      if (!response.ok) {
        message.warning('Backend API not connected. Please start the Python backend server.');
      }
    } catch (error) {
      setApiConnected(false);
      message.error('Cannot connect to backend API. Make sure the server is running on http://localhost:5000');
    }
  };

  const startPreview = async () => {
    if (previewIntervalRef.current) {
      clearInterval(previewIntervalRef.current);
    }

    const updatePreview = async () => {
      try {
        const previewData = await getCameraPreview();
        if (previewData.success && previewData.image) {
          setPreview(previewData.image);
        }
      } catch (error) {
        console.error('Preview update failed:', error);
      }
    };

    // Update preview every 200ms for smooth video-like experience
    updatePreview();
    previewIntervalRef.current = setInterval(updatePreview, 200);
  };

  const stopPreview = () => {
    if (previewIntervalRef.current) {
      clearInterval(previewIntervalRef.current);
      previewIntervalRef.current = null;
    }
    setPreview(null);
  };

  const handleCaptureAndDetect = async () => {
    if (!apiConnected) {
      message.error('Backend API not connected. Please start the Python backend server.');
      return;
    }

    setLoading(true);
    setDetecting(true);
    setResult(null);

    try {
      const detectionResult = await captureAndDetect();
      setResult(detectionResult);

      if (detectionResult.success) {
        message.success(`Detected ${detectionResult.summary?.total_items || 0} food item(s)!`);
        
        if (detectionResult.detections && detectionResult.detections.length > 0 && autoFillForm) {
          autoFillForm(detectionResult.detections);
        }

        if (onDetectionComplete) {
          onDetectionComplete(detectionResult);
        }
      } else {
        message.error(detectionResult.error || 'Detection failed');
      }
    } catch (error) {
      message.error('Failed to capture and detect. Please try again.');
      console.error('Detection error:', error);
    } finally {
      setLoading(false);
      setDetecting(false);
    }
  };

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (!apiConnected) {
      message.error('Backend API not connected. Please start the Python backend server.');
      return;
    }

    setLoading(true);
    setDetecting(true);
    setResult(null);

    // Show preview of uploaded image
    const reader = new FileReader();
    reader.onload = (e) => {
      setPreview(e.target?.result as string);
    };
    reader.readAsDataURL(file);

    try {
      const detectionResult = await detectUploadedImage(file);
      setResult(detectionResult);

      if (detectionResult.success) {
        message.success(`Detected ${detectionResult.summary?.total_items || 0} food item(s)!`);
        
        if (detectionResult.detections && detectionResult.detections.length > 0 && autoFillForm) {
          autoFillForm(detectionResult.detections);
        }

        if (onDetectionComplete) {
          onDetectionComplete(detectionResult);
        }
      } else {
        message.error(detectionResult.error || 'Detection failed');
      }
    } catch (error) {
      message.error('Failed to detect food in uploaded image.');
      console.error('Upload detection error:', error);
    } finally {
      setLoading(false);
      setDetecting(false);
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'vegetables':
        return 'green';
      case 'fruits':
        return 'orange';
      case 'breads':
        return 'gold';
      default:
        return 'default';
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'vegetables':
        return '🥬';
      case 'fruits':
        return '🍎';
      case 'breads':
        return '🍞';
      default:
        return '🍽️';
    }
  };

  return (
    <div className="space-y-4">
      {/* API Connection Status */}
      {apiConnected === false && (
        <Alert
          message="Backend API Not Connected"
          description="Please start the Python backend server by running 'start_backend.bat' or 'python api_server.py' in the python_backend directory."
          type="warning"
          showIcon
          closable
        />
      )}

      {/* Camera Preview Area */}
      <Card>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <Title level={5} className="mb-0">Camera Detection</Title>
            <Space>
              {preview && (
                <Button
                  size="small"
                  onClick={stopPreview}
                  icon={<XCircle className="w-4 h-4" />}
                >
                  Stop Preview
                </Button>
              )}
              <Button
                size="small"
                onClick={startPreview}
                icon={<Camera className="w-4 h-4" />}
                disabled={!apiConnected}
              >
                Start Preview
              </Button>
            </Space>
          </div>

          {/* Preview Display */}
          <div className="relative bg-gray-100 rounded-lg overflow-hidden min-h-[300px] flex items-center justify-center">
            {detecting ? (
              <div className="flex flex-col items-center gap-4">
                <Spin size="large" />
                <Text>Detecting food items...</Text>
              </div>
            ) : preview ? (
              <img
                src={preview}
                alt="Camera preview"
                className="max-w-full max-h-[400px] object-contain"
              />
            ) : (
              <div className="text-center text-gray-400">
                <Camera className="w-16 h-16 mx-auto mb-2 opacity-50" />
                <Text type="secondary">No preview available</Text>
                <br />
                <Text type="secondary" className="text-sm">
                  Click "Start Preview" to see camera feed
                </Text>
              </div>
            )}
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3">
            <Button
              type="primary"
              icon={<Camera className="w-4 h-4" />}
              onClick={handleCaptureAndDetect}
              loading={loading}
              disabled={!apiConnected}
              className="flex-1"
              size="large"
            >
              Capture & Detect
            </Button>
            <Button
              icon={<Upload className="w-4 h-4" />}
              onClick={() => fileInputRef.current?.click()}
              disabled={!apiConnected || loading}
              size="large"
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
        </div>
      </Card>

      {/* Detection Results */}
      {result && (
        <Card>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <Title level={5} className="mb-0">Detection Results</Title>
              {result.success ? (
                <Badge status="success" text="Success" />
              ) : (
                <Badge status="error" text="Failed" />
              )}
            </div>

            {result.success && result.summary ? (
              <div className="space-y-3">
                {/* Summary */}
                <div className="bg-gray-50 p-4 rounded-lg">
                  <Text strong>Summary:</Text>
                  <div className="mt-2 space-y-1">
                    <Text>Total Items Detected: <strong>{result.summary.total_items}</strong></Text>
                    <br />
                    {result.summary.has_vegetables && (
                      <Badge color="green" text="Vegetables Found" className="mr-2" />
                    )}
                    {result.summary.has_fruits && (
                      <Badge color="orange" text="Fruits Found" className="mr-2" />
                    )}
                    {result.summary.has_breads && (
                      <Badge color="gold" text="Breads Found" className="mr-2" />
                    )}
                  </div>
                </div>

                {/* Detections List */}
                {result.detections && result.detections.length > 0 && (
                  <div>
                    <Text strong>Detected Items:</Text>
                    <div className="mt-2 space-y-2">
                      {result.detections.map((detection, index) => (
                        <div
                          key={index}
                          className="flex items-center justify-between p-3 bg-white border rounded-lg"
                        >
                          <div className="flex items-center gap-3">
                            <span className="text-2xl">{getCategoryIcon(detection.category)}</span>
                            <div>
                              <Text strong className="capitalize">
                                {detection.item.replace('_', ' ')}
                              </Text>
                              <br />
                              <Text type="secondary" className="text-sm capitalize">
                                {detection.category}
                              </Text>
                            </div>
                          </div>
                          <Badge
                            color={getCategoryColor(detection.category)}
                            count={`${Math.round(detection.confidence * 100)}%`}
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <Alert
                message="Detection Failed"
                description={result.error || 'Unable to detect food items in the image.'}
                type="error"
                showIcon
              />
            )}
          </div>
        </Card>
      )}
    </div>
  );
};

export default CameraDetector;

