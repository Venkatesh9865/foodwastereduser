import { useState, useRef } from 'react';
import { Button, Card, message, Typography, Space, Alert } from 'antd';
import { Upload, CheckCircle } from 'lucide-react';

const { Title, Text } = Typography;

interface Detection {
  item: string;
  confidence: number;
}

interface DetectionResult {
  success: boolean;
  detections?: Detection[];
  total_fruits?: number;
  error?: string;
}

const SimpleUpload = () => {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<DetectionResult | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setLoading(true);
    setResult(null);

    // Show preview
    const reader = new FileReader();
    reader.onload = (e) => setPreview(e.target?.result as string);
    reader.readAsDataURL(file);

    try {
      const formData = new FormData();
      formData.append('image', file);

      const response = await fetch('http://localhost:5000/api/detect/upload', {
        method: 'POST',
        body: formData,
      });

      const data = await response.json();
      setResult(data);

      if (data.success) {
        message.success(`Found ${data.total_fruits || 0} fruits!`);
      } else {
        message.error(data.error || 'Detection failed');
      }
    } catch (error) {
      message.error('Upload failed. Make sure backend is running.');
      setResult({ success: false, error: 'Connection failed' });
    } finally {
      setLoading(false);
    }
  };

  const getFruitEmoji = (fruit: string) => {
    const emojis: { [key: string]: string } = {
      apple: '🍎',
      orange: '🍊',
      banana: '🍌',
      mango: '🥭',
      strawberry: '🍓'
    };
    return emojis[fruit] || '🍎';
  };

  return (
    <div className="max-w-2xl mx-auto p-4 space-y-4">
      <Card>
        <div className="text-center space-y-4">
          <Title level={3}>🍎 Fruit Detection</Title>
          <Text type="secondary">
            Upload an image to detect: Apple, Orange, Banana, Mango, Strawberry
          </Text>
          
          <Button
            type="primary"
            size="large"
            icon={<Upload className="w-5 h-5" />}
            onClick={() => fileInputRef.current?.click()}
            loading={loading}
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
      </Card>

      {preview && (
        <Card>
          <Title level={5}>Uploaded Image</Title>
          <div className="text-center">
            <img
              src={preview}
              alt="Uploaded"
              className="max-w-full max-h-64 object-contain rounded"
            />
          </div>
        </Card>
      )}

      {result && (
        <Card>
          <Title level={5}>Detection Results</Title>
          
          {result.success ? (
            result.detections && result.detections.length > 0 ? (
              <div className="space-y-3">
                <Alert
                  message={`Found ${result.total_fruits} fruits!`}
                  type="success"
                  showIcon
                />
                
                {result.detections.map((detection, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between p-3 bg-green-50 rounded-lg border"
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">{getFruitEmoji(detection.item)}</span>
                      <div>
                        <Text strong className="capitalize">{detection.item}</Text>
                        <br />
                        <Text type="secondary" className="text-sm">
                          Confidence: {Math.round(detection.confidence * 100)}%
                        </Text>
                      </div>
                    </div>
                    <CheckCircle className="w-6 h-6 text-green-500" />
                  </div>
                ))}
              </div>
            ) : (
              <Alert
                message="No fruits detected"
                description="Try uploading a clearer image with fruits"
                type="info"
                showIcon
              />
            )
          ) : (
            <Alert
              message="Detection Failed"
              description={result.error}
              type="error"
              showIcon
            />
          )}
        </Card>
      )}
    </div>
  );
};

export default SimpleUpload;