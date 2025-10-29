import { Card, Input, Table, Typography } from 'antd';

/**
 * Composant qui permet d'afficher les détails d'une page
 * @param {*} data données a afficher 
 * @param {*} Title titre a afficher 
 * @returns 
 */
export function CustomDetailView ({ data, title }) {

    const columns = [
        {
            dataIndex: 'label',
            width: 100,
            key: 'label',
        },
        {
            dataIndex: 'value',
            width: 100,
            key: 'value',
            render: (text) => (
                <Typography.Text>
                    {text && text.length > 40 ? (
                        <Input.TextArea
                            value={text}
                            autoSize={{ minRows: 1, maxRows: 5 }}
                            style={{ overflowY: 'auto', maxHeight: '40px' }}
                            readOnly
                        />
                    ) : (
                        text
                    )}
                </Typography.Text>
            ),
        },
    ];

    return (
        <>
            <div className="flex items-center justify-center">
                <div className="w-3/5 m-4 p-6 border border-gray-300 rounded-lg bg-white shadow-lg">
                    <Card title={title} >
                        <Table
                            columns={columns}
                            dataSource={data}
                            pagination={false}
                            showHeader={false}
                        />
                    </Card>
                </div>
            </div>
        </>
    );
}