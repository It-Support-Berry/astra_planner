import { useState } from 'react';
import { Table,Input } from 'antd';


function renderTable(dataSource, columns, onRowClick, pageSize, setPageSize, enablePagination, rowClassName) {

    // Fonction pour combiner les classes
    const combinedRowClassName = (record) => {
        let classes = 'clickable-row'; 
        if (rowClassName) {
            const additionalClass = rowClassName(record);
            if (additionalClass) {
                classes += ' ' + additionalClass;
            }
        }
        // Ajout de la classe pour le texte blanc si isUrgent est true
        if (record.isUrgent || record.stoped) {
            classes += ' text-white';
        }
        return classes;
    };


    return (
        <Table 
            columns={columns}
            dataSource={dataSource}
            pagination={enablePagination ? {
                pageSize: pageSize,
                onChange: (page, newPageSize) => setPageSize(newPageSize)
            } : false}
            
            onRow={(record) => {
                return {
                    onClick: () => {
                        onRowClick(record.id);
                    },
                };
            }}
            rowClassName={combinedRowClassName} 
        />
    );
}

export function CustomTable({ dataSource, columns, onRowClick, enablePagination = true, rowClassName }) {
    const [pageSize, setPageSize] = useState(10);
    return renderTable(dataSource, columns, onRowClick, pageSize, setPageSize, enablePagination, rowClassName );
}


// Composant réutilisable pour TextArea
export function RenderTextArea ({ name, value, maxHeight, readOnly}) {
    const { TextArea } = Input;
    return(
        <TextArea 
            name={name}
            className='text-center'
            value={value}
            autoSize={{ minRows: 1, maxRows: 4 }}
            style={{ overflowY: 'auto', maxHeight }} 
            readOnly={readOnly}
        />
    );
}
