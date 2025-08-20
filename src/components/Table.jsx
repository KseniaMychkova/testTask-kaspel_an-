import { Table, Button, Space } from "antd"
import dayjs from 'dayjs';
import { EditOutlined, DeleteOutlined } from '@ant-design/icons';

function Table_({ data, onEdit, onDelete }) {
    const columns = [
        {
            title: 'Имя',
            dataIndex: 'name',
            key: 'name',
            sorter: (a, b) => a.name.localeCompare(b.name),
            sortDirections: ['descend', 'ascend'],
        },
        {
            title: 'Дата',
            dataIndex: 'date',
            key: 'date',
            render: (date) => dayjs(date).format('DD.MM.YYYY'),
            sorter: (a, b) => dayjs(a.date).unix() - dayjs(b.date).unix(),
            sortDirections: ['descend', 'ascend'],
        },
        {
            title: 'Числовое значение',
            dataIndex: 'numberValue',
            key: 'numberValue',
            sorter: (a, b) => a.numberValue - b.numberValue,
            sortDirections: ['descend', 'ascend'],
        },
        {
            title: 'Действия',
            key: 'actions',
            render: (_, record) => (
                <Space size="middle">
                    {record.actions}
                    <Button
                        type="primary"
                        icon={<EditOutlined />}
                        onClick={() => onEdit(record)}
                        size="small" >
                    </Button>
                    <Button
                        type="primary"
                        danger
                        icon={<DeleteOutlined />}
                        onClick={() => onDelete(record.key)}
                        size="small" >
                    </Button>
                </Space>
            ),
            filters: [
                { text: 'action1', value: 'action1' },
                { text: 'action2', value: 'action2' },
                { text: 'action3', value: 'action3' },
            ],
            onFilter: (value, item) => item.actions.includes(value)
        },
    ];

    return (
        <>
            <Table
                columns={columns}
                dataSource={data}
                pagination={{
                    defaultPageSize: '5',
                    showSizeChanger: true,
                    pageSizeOptions: [5, 10, 15, 20]
                }}
            />
        </>
    )
}

export default Table_