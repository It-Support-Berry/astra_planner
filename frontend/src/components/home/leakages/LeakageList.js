import React from 'react';
import { useRouter } from 'next/navigation';
import { CustomTable } from '@/components/shared/CustomTable';
import CustomDeleteModal from '@/components/shared/CustomDeleteModal';
import { format } from 'date-fns';
import { RenderTextArea } from '@/components/shared/CustomTable';
import TeamBadge from '@/components/shared/TeamBadge';


export default function LeakageList({ leakagesInProgress}){

    const router = useRouter();

    //Colonnes pour les planifications en cours d'utilisation
    const columns = [
        {
            title:'Machine',
            dataIndex: 'machine',
            width: 50,
            align: 'center',
            render: (machine) => {
                return machine.name;
            },
        },
        {
            title:'Description',
            dataIndex: 'description',
            width: 130,
            align: 'center',
            render: (description) => {
                if (!description || description.trim() === '') {
                    return <div>Aucune description</div>;
                } else {
                    return (
                        <RenderTextArea 
                            name='description'
                            value={description} 
                            maxHeight='100px'
                            readOnly
                        />
                    );
                }
            }
        },
        {
            title: 'Équipe',
            dataIndex: 'team',
            width: 30,
            align: 'center',
            render: (team) => <TeamBadge team={team} />
        },   
        {
            title:'Date de création',
            dataIndex: 'createdAt',
            width: 50,
            align: 'center',
            render: (createdAt) => format(new Date(createdAt), "dd/MM/yyyy 'à' HH:mm:ss")
        },
        {
            title: 'Suppression',
            dataIndex: 'action',
            width: 40,
            align: 'center',
            render: (_, record) => (
                <CustomDeleteModal id={record.key} type={'leakage'}/>
            ),
        },
    ];

    // Les données pour remplir le tableau des controles en cours 
    const dataLeakagesInProgress = leakagesInProgress.map((leakage) => ({
        ...leakage,
        key: leakage.id,
    }));


    // La rediection sur la page de modifiication
    const onRowClick = (id) => {
        router.push(`/leakage/update/${id}`);
    };


    return (
        <>
            <CustomTable 
                dataSource={dataLeakagesInProgress} 
                columns={columns} 
                onRowClick={onRowClick}
                enablePagination={false}
            />
        </>

    );
}