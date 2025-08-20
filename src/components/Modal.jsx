import { Modal, Form, Input, DatePicker, InputNumber } from 'antd';
import { useEffect } from 'react';
import dayjs from 'dayjs';


function Modal_({ visible, editingRecord, onSave, onCancel, form }) {

    useEffect(() => {
        if (visible) {
            if (editingRecord) {
                form.setFieldsValue({
                    ...editingRecord,
                    date: dayjs(editingRecord.date),
                    numberValue: Number(editingRecord.numberValue)
                });
            } else {
                form.resetFields();
                form.setFieldsValue({ numberValue: 0 })
            }
        }
    }, [visible, form, editingRecord])

    const handleModalSave = () => {
        form.validateFields()
            .then(values => {
                onSave(values);
            })
            .catch(errorInfo => {
                console.log('Ошибки ввода данных:', errorInfo);

            });
    };

    const handleCancel = () => {
        form.resetFields();
        onCancel();
    };

    return (
        <>
            <Modal
                title={editingRecord ? 'Редактировать запись' : 'Добавить запись'}
                open={visible}
                onOk={handleModalSave}
                onCancel={handleCancel}
                okText={editingRecord ? 'Обновить' : 'Добавить'}
            >
                <Form
                    form={form}
                    layout="vertical"
                    initialValues={{ numberValue: 0 }}
                >
                    <Form.Item
                        name="name"
                        label="Имя"
                        rules={[
                            { required: true, message: 'Введите имя' },
                            { min: 2, message: 'Имя должно содержать минимум 2 символа' }
                        ]}
                    >
                        <Input placeholder="Введите имя" />
                    </Form.Item>

                    <Form.Item
                        name="date"
                        label="Дата"
                        rules={[{ required: true, message: 'Выберите дату' }]}
                    >
                        <DatePicker style={{ width: '100%' }} />
                    </Form.Item>

                    <Form.Item
                        name="numberValue"
                        label="Числовое значение"
                        rules={[
                            { required: true, message: 'Введите числовое значение' },
                            { type: 'number', min: 0, message: 'Значение должно быть положительным' }
                        ]}
                    >
                        <InputNumber
                            style={{ width: '100%' }}
                            placeholder="Введите число"
                            min={0}
                        />
                    </Form.Item>
                </Form>
            </Modal>
        </>
    )
}

export default Modal_