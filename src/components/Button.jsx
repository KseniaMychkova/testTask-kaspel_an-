import { Button } from 'antd';

const Button_ = ({ onClick }) => {
  return (
    <Button
      type="primary"
      onClick={onClick}
    >
      Добавить
    </Button>
  );
};

export default Button_;