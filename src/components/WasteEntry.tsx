import { useState } from 'react';
import { Card, Form, Input, Select, Button, DatePicker, InputNumber, message, Typography } from 'antd';
import { Plus, Save } from 'lucide-react';

const { Title } = Typography;
const { TextArea } = Input;

interface WasteItem {
  id: string;
  name: string;
  type: string;
  quantity: number;
  unit: string;
  date: string;
  location: string;
  notes: string;
}

const WasteEntry = () => {
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);
  const [wasteItems, setWasteItems] = useState<WasteItem[]>([]);

  const wasteTypes = [
    { value: 'fruits', label: '🍎 Fruits' },
    { value: 'vegetables', label: '🥬 Vegetables' },
    { value: 'bread', label: '🍞 Bread' },
    { value: 'dairy', label: '🥛 Dairy' },
    { value: 'meat', label: '🥩 Meat' },
    { value: 'leftovers', label: '🍽️ Leftovers' },
    { value: 'other', label: '📦 Other' }
  ];

  const units = [
    { value: 'kg', label: 'Kilograms' },
    { value: 'g', label: 'Grams' },
    { value: 'pieces', label: 'Pieces' },
    { value: 'cups', label: 'Cups' },
    { value: 'liters', label: 'Liters' }
  ];

  const locations = [
    { value: 'kitchen', label: '🏠 Kitchen' },
    { value: 'fridge', label: '❄️ Refrigerator' },
    { value: 'pantry', label: '📦 Pantry' },
    { value: 'dining', label: '🍽️ Dining Room' }
  ];

  const handleSubmit = async (values: any) => {
    setLoading(true);
    
    try {
      const newItem: WasteItem = {
        id: Date.now().toString(),
        name: values.name,
        type: values.type,
        quantity: values.quantity,
        unit: values.unit,
        date: values.date.format('YYYY-MM-DD'),
        location: values.location,
        notes: values.notes || ''
      };

      setWasteItems([...wasteItems, newItem]);
      message.success('Waste item added successfully!');
      form.resetFields();
      
    } catch (error) {
      message.error('Failed to add waste item');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <Card>
        <Title level={4}>📝 Add Waste Entry</Title>
        
        <Form
          form={form}
          layout="vertical"
          onFinish={handleSubmit}
          initialValues={{
            date: null,
            unit: 'kg'
          }}
        >
          <Form.Item
            name="name"
            label="Item Name"
            rules={[{ required: true, message: 'Please enter item name' }]}
          >
            <Input placeholder="e.g., Apples, Bread, Leftover rice" />
          </Form.Item>

          <Form.Item
            name="type"
            label="Waste Type"
            rules={[{ required: true, message: 'Please select waste type' }]}
          >
            <Select placeholder="Select waste type">
              {wasteTypes.map(type => (
                <Select.Option key={type.value} value={type.value}>
                  {type.label}
                </Select.Option>
              ))}
            </Select>
          </Form.Item>

          <div className="grid grid-cols-2 gap-4">
            <Form.Item
              name="quantity"
              label="Quantity"
              rules={[{ required: true, message: 'Please enter quantity' }]}
            >
              <InputNumber
                min={0}
                step={0.1}
                placeholder="0.0"
                className="w-full"
              />
            </Form.Item>

            <Form.Item
              name="unit"
              label="Unit"
              rules={[{ required: true, message: 'Please select unit' }]}
            >
              <Select>
                {units.map(unit => (
                  <Select.Option key={unit.value} value={unit.value}>
                    {unit.label}
                  </Select.Option>
                ))}
              </Select>
            </Form.Item>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <Form.Item
              name="date"
              label="Date"
              rules={[{ required: true, message: 'Please select date' }]}
            >
              <DatePicker className="w-full" />
            </Form.Item>

            <Form.Item
              name="location"
              label="Location"
              rules={[{ required: true, message: 'Please select location' }]}
            >
              <Select placeholder="Select location">
                {locations.map(location => (
                  <Select.Option key={location.value} value={location.value}>
                    {location.label}
                  </Select.Option>
                ))}
              </Select>
            </Form.Item>
          </div>

          <Form.Item
            name="notes"
            label="Notes (Optional)"
          >
            <TextArea
              rows={3}
              placeholder="Additional notes about the waste item..."
            />
          </Form.Item>

          <Form.Item>
            <Button
              type="primary"
              htmlType="submit"
              loading={loading}
              icon={<Save className="w-4 h-4" />}
              size="large"
              className="w-full"
            >
              Add Waste Entry
            </Button>
          </Form.Item>
        </Form>
      </Card>

      {/* Recent Entries */}
      {wasteItems.length > 0 && (
        <Card>
          <Title level={5}>📋 Recent Entries</Title>
          <div className="space-y-3">
            {wasteItems.slice(-3).map(item => (
              <div key={item.id} className="p-3 bg-gray-50 rounded-lg">
                <div className="flex justify-between items-start">
                  <div>
                    <div className="font-medium">{item.name}</div>
                    <div className="text-sm text-gray-500">
                      {item.quantity} {item.unit} • {item.type} • {item.date}
                    </div>
                  </div>
                  <div className="text-green-600 font-medium">
                    ✓ Added
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>
      )}
    </div>
  );
};

export default WasteEntry;