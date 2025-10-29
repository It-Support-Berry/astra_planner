import React from 'react';
import { Table } from 'antd';


export default function ChecklistForm({ dataSource, columns }){

    
    return (
        <>
            <Table 
                className='mb-3'
                dataSource={dataSource} 
                columns={columns} 
                pagination={false}
            />
        </>
    );
}