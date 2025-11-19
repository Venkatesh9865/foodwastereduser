import { Card, Calendar, Badge, List, Tag, Button } from 'antd';
import { Calendar as CalendarIcon, Clock } from 'lucide-react';
import Layout from '../components/Layout';
import dayjs, { Dayjs } from 'dayjs';

const Schedule = () => {
  const getListData = (value: Dayjs) => {
    const dateStr = value.format('YYYY-MM-DD');
    const scheduleMap: any = {
      '2025-11-15': [
        { type: 'warning', content: 'Vegetable waste pickup - 10:00 AM' },
        { type: 'success', content: 'Fruit waste collection - 2:00 PM' },
      ],
      '2025-11-18': [
        { type: 'error', content: 'General waste pickup - 9:00 AM' },
      ],
      '2025-11-20': [
        { type: 'info', content: 'Recyclable waste collection - 11:00 AM' },
      ],
    };
    return scheduleMap[dateStr] || [];
  };

  const dateCellRender = (value: Dayjs) => {
    const listData = getListData(value);
    return (
      <ul className="events">
        {listData.map((item: any, index: number) => (
          <li key={index}>
            <Badge status={item.type as any} text={item.content} />
          </li>
        ))}
      </ul>
    );
  };

  const upcomingPickups = [
    {
      id: 1,
      date: '2025-11-15',
      time: '10:00 AM',
      type: 'Vegetable Waste',
      location: 'Kitchen',
      status: 'Scheduled',
    },
    {
      id: 2,
      date: '2025-11-15',
      time: '2:00 PM',
      type: 'Fruit Waste',
      location: 'Storage',
      status: 'Scheduled',
    },
    {
      id: 3,
      date: '2025-11-18',
      time: '9:00 AM',
      type: 'General Waste',
      location: 'Dining Hall',
      status: 'Scheduled',
    },
  ];

  return (
    <Layout>
      <div className="p-4 md:p-6 space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-gray-800">Pickup Schedule</h1>
          <p className="text-gray-600 mt-1">View and manage waste pickup schedules</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Calendar */}
          <div className="lg:col-span-2">
            <Card>
              <Calendar
                dateCellRender={dateCellRender}
                className="w-full"
              />
            </Card>
          </div>

          {/* Upcoming Pickups */}
          <div>
            <Card
              title={
                <div className="flex items-center gap-2">
                  <CalendarIcon className="w-5 h-5" />
                  <span>Upcoming Pickups</span>
                </div>
              }
            >
              <List
                dataSource={upcomingPickups}
                renderItem={(item) => (
                  <List.Item>
                    <div className="w-full">
                      <div className="flex justify-between items-start mb-2">
                        <div>
                          <div className="font-semibold text-gray-800">{item.type}</div>
                          <div className="text-sm text-gray-600 flex items-center gap-1 mt-1">
                            <Clock className="w-3 h-3" />
                            {item.date} at {item.time}
                          </div>
                          <div className="text-sm text-gray-500 mt-1">📍 {item.location}</div>
                        </div>
                        <Tag color="blue">{item.status}</Tag>
                      </div>
                      <div className="flex gap-2 mt-2">
                        <Button size="small" type="link">View</Button>
                        <Button size="small" type="link">Edit</Button>
                      </div>
                    </div>
                  </List.Item>
                )}
              />
            </Card>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Schedule;


