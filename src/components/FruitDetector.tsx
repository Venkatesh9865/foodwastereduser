import { useState, useRef, useEffect } from 'react';
import { Button, Card, Spin, message, Badge, Space, Typography, Alert, Progress } from 'antd';
import { Camera, Upload, RefreshCw, Apple, Cherry, Banana } from 'lucide-react';
import { captureAndDetect, detectUploadedImage, getCameraPreview, DetectionResult, Detection } from '../services/api';

const { Title, Text } = Typography;

interface FruitDetectorProps {
  onDetectionComplete?: (result: DetectionResult) => void;
}

const FruitDetector = ({ onDetectionComplete }: FruitDetectorProps) => {
  const [loading, setLoading] = useState(false);
  const [detecting, setDetecting] = useState(false);
  const [preview, setPreview] = useState<string | null>(null);
  const [result, setResult] = useState<DetectionResult | null>(null);
  const [apiConnected, setApiConnected] = useState<boolean | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const previewIntervalRef = useRef<NodeJS.Timeout | null>(null);

  // Target fruits for detection
  const targetFruits = ['apple', 'orange', 'banana', 'mango', 'strawberry'];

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

    updatePreview();
    previewIntervalRef.current = setInterval(updatePreview, 300);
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
        const fruitCount = detectionResult.detections?.filter(d => 
          d.category === 'fruits' && targetFruits.includes(d.item)
        ).length || 0;
        
        message.success(`Detected ${fruitCount} target fruit(s)!`);
        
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

    const reader = new FileReader();
    reader.onload = (e) => {
      setPreview(e.target?.result as string);
    };
    reader.readAsDataURL(file);

    try {
      const detectionResult = await detectUploadedImage(file);
      setResult(detectionResult);

      if (detectionResult.success) {
        const fruitCount = detectionResult.detections?.filter(d => 
          d.category === 'fruits' && targetFruits.includes(d.item)
        ).length || 0;
        
        message.success(`Detected ${fruitCount} target fruit(s)!`);
        
        if (onDetectionComplete) {
          onDetectionComplete(detectionResult);
        }
      } else {
        message.error(detectionResult.error || 'Detection failed');
      }
    } catch (error) {
      message.error('Failed to detect fruits in uploaded image.');
      console.error('Upload detection error:', error);
    } finally {
      setLoading(false);
      setDetecting(false);
    }
  };

  const getFruitEmoji = (fruit: string) => {
    const emojiMap: { [key: string]: string } = {
      apple: '🍎',
      orange: '🍊', 
      banana: '🍌',
      mango: '🥭',
      strawberry: '🍓'
    };
    return emojiMap[fruit] || '🍎';
  };

  const getFruitColor = (fruit: string) => {
    const colorMap: { [key: string]: string } = {
      apple: '#ff4d4f',
      orange: '#fa8c16',
      banana: '#fadb14',
      mango: '#fa8c16',
      strawberry: '#ff4d4f'
    };
    return colorMap[fruit] || '#1890ff';
  };

  const detectedFruits = result?.detections?.filter(d => 
    d.category === 'fruits' && targetFruits.includes(d.item)
  ) || [];

  return (
    <div className="space-y-4">
      {/* Header */}
      <Card>
        <div className="text-center space-y-2">
          <Title level={4} className="mb-0">🍎 Fruit Detection System</Title>
          <Text type="secondary">
            Detects: Apple, Orange, Banana, Mango, Strawberry
          </Text>
          <div className="flex justify-center gap-2 mt-2">
            {targetFruits.map(fruit => (
              <Badge key={fruit} count={getFruitEmoji(fruit)} style={{ backgroundColor: 'transparent' }} />
            ))}
          </div>
        </div>
      </Card>

      {/* API Connection Status */}
      {apiConnected === false && (
        <Alert
          message="Backend API Not Connected"
          description="Please start the Python backend server by running 'start_backend.bat'"
          type="warning"
          showIcon
          closable
        />
      )}

      {/* Camera Preview */}
      <Card>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <Title level={5} className="mb-0">Camera Feed</Title>
            <Space>
              <Button
                size="small"
                onClick={preview ? stopPreview : startPreview}
                icon={<Camera className="w-4 h-4" />}
                disabled={!apiConnected}
              >
                {preview ? 'Stop' : 'Start'} Preview
              </Button>
            </Space>
          </div>

          <div className="relative bg-gray-100 rounded-lg overflow-hidden min-h-[300px] flex items-center justify-center">
            {detecting ? (
              <div className="flex flex-col items-center gap-4">
                <Spin size="large" />
                <Text>🔍 Scanning for fruits...</Text>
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
                <Text type="secondary">Camera preview</Text>
              </div>
            )}
          </div>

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
              🍎 Detect Fruits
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
              <Title level={5} className="mb-0">🎯 Detection Results</Title>
              <Badge 
                status={result.success ? "success" : "error"} 
                text={result.success ? "Success" : "Failed"} 
              />
            </div>

            {result.success ? (
              <div className="space-y-4">
                {/* Fruit Detection Summary */}
                <div className="bg-gradient-to-r from-green-50 to-blue-50 p-4 rounded-lg">
                  <Text strong>🍎 Fruits Detected: {detectedFruits.length}</Text>
                  <div className="mt-2">
                    <Progress 
                      percent={Math.min(100, (detectedFruits.length / 5) * 100)} 
                      strokeColor={{
                        '0%': '#108ee9',
                        '100%': '#87d068',
                      }}
                      format={() => `${detectedFruits.length}/5 fruits`}
                    />
                  </div>
                </div>

                {/* Individual Fruit Results */}
                {detectedFruits.length > 0 ? (
                  <div>
                    <Text strong>🎯 Detected Fruits:</Text>
                    <div className="mt-2 space-y-2">
                      {detectedFruits.map((detection, index) => (
                        <div
                          key={index}
                          className="flex items-center justify-between p-4 bg-white border-2 rounded-lg shadow-sm"
                          style={{ borderColor: getFruitColor(detection.item) }}
                        >
                          <div className="flex items-center gap-3">
                            <span className="text-3xl">{getFruitEmoji(detection.item)}</span>
                            <div>
                              <Text strong className="capitalize text-lg">
                                {detection.item}
                              </Text>
                              <br />
                              <Text type="secondary" className="text-sm">
                                Confidence: {Math.round(detection.confidence * 100)}%
                              </Text>
                            </div>
                          </div>
                          <Badge
                            count={`${Math.round(detection.confidence * 100)}%`}
                            style={{ backgroundColor: getFruitColor(detection.item) }}
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                ) : (
                  <Alert
                    message="No Target Fruits Detected"
                    description="Try positioning the camera closer to fruits or upload a clearer image."
                    type="info"
                    showIcon
                  />
                )}
              </div>
            ) : (
              <Alert
                message="Detection Failed"
                description={result.error || 'Unable to detect fruits in the image.'}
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

export default FruitDetector;