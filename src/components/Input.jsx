import { Input } from 'antd';
import { SearchOutlined } from '@ant-design/icons';

const Input_ = ({ searchText, onChange }) => {
  return (
    <Input
      placeholder="Поиск по всем полям..."
      prefix={<SearchOutlined />}
      value={searchText}
      onChange={(e) => onChange(e.target.value)}
      style={{ width: '70%' }}
    />
  );
};

export default Input_;