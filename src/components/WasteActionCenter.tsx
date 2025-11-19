import { useState } from 'react';
import { Card, Button, Steps, Select, Input, DatePicker, message, Typography, Space, Badge, Alert } from 'antd';
import { Trash2, Recycle, AlertTriangle, CheckCircle, Clock, MapPin } from 'lucide-react';

const { Title, Text } = Typography;
const { TextArea } = Input;

interface WasteAction {
  id: string;
  type: 'dispose' | 'recycle' | 'donate' | 'compost';
  items: string[];
  quantity: string;
  location: string;
  scheduledDate: string;
  status: 'pending' | 'scheduled' | 'completed';
  priority: 'low' | 'medium' | 'high';
}

const WasteActionCenter = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [selectedItems, setSelectedItems] = useState<string[]>([]);
  const [actionType, setActionType] = useState<string>('');
  const [quantity, setQuantity] = useState('');
  const [location, setLocation] = useState('');
  const [notes, setNotes] = useState('');
  const [actions, setActions] = useState<WasteAction[]>([]);

  const wasteTypes = [
    { value: 'dispose', label: '🗑️ Dispose', color: '#ff4d4f', icon: Trash2 },
    { value: 'recycle', label: '♻️ Recycle', color: '#52c41a', icon: Recycle },
    { value: 'donate', label: '🤝 Donate', color: '#1890ff', icon: CheckCircle },
    { value: 'compost', label: '🌱 Compost', color: '#faad14', icon: Recycle }
  ];

  const detectedItems = ['apple', 'banana', 'orange', 'bread', 'vegetables'];

  const steps = [
    { title: 'Select Items', icon: '📋' },
    { title: 'Choose Action', icon: '⚡' },
    { title: 'Set Details', icon: '📝' },
    { title: 'Schedule', icon: '📅' }
  ];

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrev = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSubmit = () => {
    const newAction: WasteAction = {
      id: Date.now().toString(),
      type: actionType as any,
      items: selectedItems,
      quantity,
      location,
      scheduledDate: new Date().toISOString(),
      status: 'scheduled',
      priority: 'medium'
    };

    setActions([...actions, newAction]);
    message.success('Waste action scheduled successfully!');
    
    // Reset form
    setCurrentStep(0);
    setSelectedItems([]);
    setActionType('');
    setQuantity('');
    setLocation('');
    setNotes('');
  };

  const getActionColor = (type: string) => {
    const colors = {
      dispose: '#ff4d4f',
      recycle: '#52c41a',
      donate: '#1890ff',
      compost: '#faad14'
    };
    return colors[type as keyof typeof colors] || '#666';
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 0:
        return (
          <div className="space-y-4">
            <Title level={5}>Select Food Items to Manage</Title>
            <div className="grid grid-cols-2 gap-3">
              {detectedItems.map(item => (
                <Card
                  key={item}
                  size="small"
                  className={`cursor-pointer transition-all ${
                    selectedItems.includes(item) 
                      ? 'border-blue-500 bg-blue-50' 
                      : 'hover:border-gray-400'
                  }`}
                  onClick={() => {
                    if (selectedItems.includes(item)) {
                      setSelectedItems(selectedItems.filter(i => i !== item));
                    } else {
                      setSelectedItems([...selectedItems, item]);
                    }
                  }}
                >
                  <div className="text-center">
                    <div className="text-2xl mb-2">
                      {item === 'apple' && '🍎'}
                      {item === 'banana' && '🍌'}
                      {item === 'orange' && '🍊'}
                      {item === 'bread' && '🍞'}
                      {item === 'vegetables' && '🥬'}
                    </div>
                    <Text className="capitalize">{item}</Text>
                    {selectedItems.includes(item) && (
                      <CheckCircle className="w-4 h-4 text-blue-500 mt-1 mx-auto" />
                    )}
                  </div>
                </Card>
              ))}
            </div>
          </div>
        );

      case 1:
        return (
          <div className="space-y-4">
            <Title level={5}>Choose Action Type</Title>
            <div className="grid grid-cols-2 gap-3">
              {wasteTypes.map(type => (
                <Card
                  key={type.value}
                  size="small"
                  className={`cursor-pointer transition-all ${
                    actionType === type.value 
                      ? 'border-2' 
                      : 'hover:border-gray-400'
                  }`}
                  style={{ 
                    borderColor: actionType === type.value ? type.color : undefined,
                    backgroundColor: actionType === type.value ? `${type.color}10` : undefined
                  }}
                  onClick={() => setActionType(type.value)}
                >
                  <div className="text-center">
                    <type.icon 
                      className="w-8 h-8 mx-auto mb-2" 
                      style={{ color: type.color }}
                    />
                    <Text strong>{type.label}</Text>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        );

      case 2:
        return (
          <div className="space-y-4">
            <Title level={5}>Set Details</Title>
            <div className="space-y-3">
              <div>
                <Text strong>Quantity/Weight</Text>
                <Input
                  placeholder="e.g., 2 kg, 5 items"
                  value={quantity}
                  onChange={(e) => setQuantity(e.target.value)}
                />
              </div>
              <div>
                <Text strong>Location</Text>
                <Select
                  placeholder="Select location"
                  className="w-full"
                  value={location}
                  onChange={setLocation}
                >
                  <Select.Option value="kitchen">🏠 Kitchen</Select.Option>
                  <Select.Option value="fridge">❄️ Refrigerator</Select.Option>
                  <Select.Option value="pantry">📦 Pantry</Select.Option>
                  <Select.Option value="bin">🗑️ Waste Bin</Select.Option>
                </Select>
              </div>
              <div>
                <Text strong>Notes (Optional)</Text>
                <TextArea
                  placeholder="Additional notes..."
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  rows={3}
                />
              </div>
            </div>
          </div>
        );

      case 3:
        return (
          <div className="space-y-4">
            <Title level={5}>Review & Schedule</Title>
            <Card className="bg-gray-50">
              <div className="space-y-3">
                <div className="flex justify-between">
                  <Text strong>Items:</Text>
                  <Text>{selectedItems.join(', ')}</Text>
                </div>
                <div className="flex justify-between">
                  <Text strong>Action:</Text>
                  <Badge 
                    color={getActionColor(actionType)}
                    text={wasteTypes.find(t => t.value === actionType)?.label}
                  />
                </div>
                <div className="flex justify-between">
                  <Text strong>Quantity:</Text>
                  <Text>{quantity}</Text>
                </div>
                <div className="flex justify-between">
                  <Text strong>Location:</Text>
                  <Text>{location}</Text>
                </div>
              </div>
            </Card>
            
            <Alert
              message="Action will be scheduled immediately"
              description="You can track progress in the Action History below"
              type="info"
              showIcon
            />
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-4 space-y-6">
      {/* Header */}
      <Card>
        <div className="text-center">
          <Title level={2}>🗑️ Food Waste Action Center</Title>
          <Text type="secondary">
            Manage detected food waste with smart actions
          </Text>
        </div>
      </Card>

      {/* Action Wizard */}
      <Card>
        <Steps 
          current={currentStep} 
          className="mb-6"
          items={steps.map(step => ({
            title: step.title,
            icon: <span className="text-lg">{step.icon}</span>
          }))}
        />

        <div className="min-h-[300px]">
          {renderStepContent()}
        </div>

        <div className="flex justify-between mt-6">
          <Button 
            onClick={handlePrev} 
            disabled={currentStep === 0}
          >
            Previous
          </Button>
          
          {currentStep < steps.length - 1 ? (
            <Button 
              type="primary" 
              onClick={handleNext}
              disabled={
                (currentStep === 0 && selectedItems.length === 0) ||
                (currentStep === 1 && !actionType) ||
                (currentStep === 2 && (!quantity || !location))
              }
            >
              Next
            </Button>
          ) : (
            <Button 
              type="primary" 
              onClick={handleSubmit}
            >
              Schedule Action
            </Button>
          )}
        </div>
      </Card>

      {/* Action History */}
      {actions.length > 0 && (
        <Card>
          <Title level={4}>📋 Recent Actions</Title>
          <div className="space-y-3">
            {actions.map(action => (
              <Card key={action.id} size="small" className="border-l-4" 
                    style={{ borderLeftColor: getActionColor(action.type) }}>
                <div className="flex justify-between items-start">
                  <div>
                    <Text strong className="capitalize">{action.type}</Text>
                    <br />
                    <Text type="secondary">{action.items.join(', ')}</Text>
                    <br />
                    <Space size="small">
                      <MapPin className="w-3 h-3" />
                      <Text className="text-xs">{action.location}</Text>
                      <Clock className="w-3 h-3" />
                      <Text className="text-xs">{action.quantity}</Text>
                    </Space>
                  </div>
                  <Badge 
                    status={action.status === 'completed' ? 'success' : 'processing'}
                    text={action.status}
                  />
                </div>
              </Card>
            ))}
          </div>
        </Card>
      )}
    </div>
  );
};

export default WasteActionCenter;