import React from 'react';
import { Card, Typography } from 'antd';
import SimpleUpload from '../components/SimpleUpload';

const { Title, Paragraph } = Typography;

const SimpleDetection: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4">
        <Card className="mb-6">
          <div className="text-center">
            <Title level={2}>🍎 Simple Fruit Detection</Title>
            <Paragraph className="text-lg">
              Upload images to detect fruits - No camera required!
            </Paragraph>
          </div>
        </Card>

        <SimpleUpload />

        <Card className="mt-6">
          <Title level={4}>📋 Instructions</Title>
          <div className="space-y-2">
            <Paragraph>1. Run start_simple.bat to start the backend</Paragraph>
            <Paragraph>2. Click "Upload Image" to select a fruit photo</Paragraph>
            <Paragraph>3. Wait for AI detection results</Paragraph>
            <Paragraph>4. Supported fruits: Apple, Orange, Banana, Mango, Strawberry</Paragraph>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default SimpleDetection;