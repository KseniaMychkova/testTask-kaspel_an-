import React, { useState } from 'react';
import { Button, Form, message, Card } from 'antd';
import { SearchOutlined } from '@ant-design/icons';
import { testData } from './data'
import dayjs from 'dayjs';
import Input_ from './components/Input'
import Table_ from './components/Table'
import Modal_ from './components/Modal'

const testDataFiltred = testData.map((el) => ({ ...el, key: el.id }))

function App() {
  const [data, setData] = useState(testDataFiltred);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [editingRecord, setEditingRecord] = useState(null);
  const [searchText, setSearchText] = useState('');
  const [form] = Form.useForm();

  const filteredData = data.filter(item =>
    item && Object.values(item).some(value =>
      value !== null &&
      value !== undefined &&
      String(value).toLowerCase().includes(searchText.toLowerCase())
    )
  );

  const showModal = () => {
    setEditingRecord(null);
    form.resetFields();
    setIsModalVisible(true);
  };

  const handleEdit = (record) => {
    setEditingRecord(record);
    form.setFieldsValue({
      ...record,
      date: dayjs(record.date)
    });
    setIsModalVisible(true);
  };

  const handleDelete = (key) => {
    setData(prev => prev.filter(el => el.key !== key));
    message.success('Запись удалена');
  };

  const handleSave = (values) => {
    if (editingRecord) {
      const updatedRecord = {
        ...editingRecord,
        name: values.name,
        numberValue: values.numberValue,
        date: values.date.valueOf(),
      };

      setData(prev => prev.map(item =>
        item.key === editingRecord.key ? updatedRecord : item
      ));
      message.success('Запись обновлена');
    } else {
      const newRecord = {
        id: Date.now(),
        name: values.name,
        numberValue: values.numberValue,
        date: values.date.valueOf(),
        actions: "action1",
        key: Date.now()
      };

      setData(prev => [...prev, newRecord]);
      message.success('Запись добавлена');
    }
    setIsModalVisible(false);
    form.resetFields();
  };

  const handleCancel = () => {
    setIsModalVisible(false);
    form.resetFields();
  };

  return (
    <div style={{ padding: '20px' }}>
      <Card>
        <div style={{ marginBottom: 16, display: 'flex', gap: '10px', alignItems: 'center' }}>
          <Input_
            placeholder="Поиск по всем полям"
            prefix={<SearchOutlined />}
            value={searchText}
            onChange={setSearchText}
            style={{ width: 300 }}
          />
          <Button
            type="primary"
            onClick={showModal}
          >
            Добавить
          </Button>
        </div>

        <Table_
          data={filteredData}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />

        <Modal_
          visible={isModalVisible}
          editingRecord={editingRecord}
          onSave={handleSave}
          onCancel={handleCancel}
          form={form}
        />
      </Card>
    </div>
  );
};

export default App;