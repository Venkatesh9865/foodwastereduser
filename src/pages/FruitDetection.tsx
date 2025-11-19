import React from 'react';
import { Card, Typography, Space, Divider } from 'antd';
import FruitDetector from '../components/FruitDetector';
import { DetectionResult } from '../services/api';

const { Title, Paragraph } = Typography;

const FruitDetection: React.FC = () => {
  const handleDetectionComplete = (result: DetectionResult) => {
    console.log('Detection completed:', result);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <Card className="mb-6">
          <div className="text-center">
            <Title level={2} className="mb-4">
              🍎 AI Fruit Detection System
            </Title>
            <Paragraph className="text-lg text-gray-600">
              Advanced camera-based detection for fresh fruits using computer vision
            </Paragraph>
            <Space size="large" className="mt-4">
              <div className="text-center">
                <div className="text-3xl mb-2">🍎</div>
                <div className="text-sm font-medium">Apple</div>
              </div>
              <div className="text-center">
                <div className="text-3xl mb-2">🍊</div>
                <div className="text-sm font-medium">Orange</div>
              </div>
              <div className="text-center">
                <div className="text-3xl mb-2">🍌</div>
                <div className="text-sm font-medium">Banana</div>
              </div>
              <div className="text-center">
                <div className="text-3xl mb-2">🥭</div>
                <div className="text-sm font-medium">Mango</div>
              </div>
              <div className="text-center">
                <div className="text-3xl mb-2">🍓</div>
                <div className="text-sm font-medium">Strawberry</div>
              </div>
            </Space>
          </div>
        </Card>

        {/* Instructions */}
        <Card className="mb-6">
          <Title level={4}>📋 How to Use</Title>
          <div className="space-y-2">
            <Paragraph>
              <strong>1.</strong> Make sure the Python backend is running (use start_backend.bat)
            </Paragraph>
            <Paragraph>
              <strong>2.</strong> Click "Start Preview" to see your camera feed
            </Paragraph>
            <Paragraph>
              <strong>3.</strong> Position fruits in front of the camera
            </Paragraph>
            <Paragraph>
              <strong>4.</strong> Click "🍎 Detect Fruits" to analyze the image
            </Paragraph>
            <Paragraph>
              <strong>5.</strong> Or upload an image file containing fruits
            </Paragraph>
          </div>
        </Card>

        {/* Fruit Detector Component */}
        <FruitDetector onDetectionComplete={handleDetectionComplete} />

        {/* Footer Info */}
        <Card className="mt-6">
          <div className="text-center text-gray-500">
            <Paragraph className="mb-0">
              🤖 Powered by Computer Vision • 📷 Real-time Detection • 🎯 High Accuracy
            </Paragraph>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default FruitDetection;