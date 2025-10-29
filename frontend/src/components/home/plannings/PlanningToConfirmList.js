import React from 'react';
import { Input } from 'antd';
import { useRouter } from 'next/navigation';
import { CustomTable } from '@/components/shared/CustomTable';
import userRolesModule from '@/utils/user/user';



export default function PlanningsToConfirmList({ planningsToConfirm}){
    
    const router = useRouter();
    const { TextArea } = Input;


    //Récupération du rôle de l'utilisateur connecté
    const isAdmin = userRolesModule.isAdmin();
    const isQuality = userRolesModule.isQuality();

    //Colonnes pour les planifications en cours d'utilisation
    const columns = [
        {
            title:'Machine',
            dataIndex: 'machine',
            width: 70,
            align: 'center',
            render: (machine) => {
                const machineNames = machine.map(m => m.name).join(', ');
                return (
                    <TextArea 
                        name='machine'
                        className='text-center'
                        value={machineNames} 
                        autoSize={{ minRows: 1, maxRows: 3 }} 
                        style={{overflowY: 'auto', maxHeight: '40px'}} 
                    />
                );
            }
        },
        {
            title:'Motif',
            dataIndex: 'planningPurpose',
            width: 130,
            align: 'center',
            render: (planningPurpose) => 
            <TextArea 
                name='planningPurpose'
                className='text-center'
                value={planningPurpose.description} 
                autoSize={{ minRows: 1, maxRows: 4 }} 
                style={{overflowY: 'auto', maxHeight: '100px'}} 
            />
        },
        {
            title: 'Équipe',
            dataIndex: 'team',
            width: 50,
            align: 'center',
            render: (team) => {
                return team.name;
            }
        },
        {
            title: 'Article / Moule',
            dataIndex: 'number',
            width: 50,
            align: 'center',
        },
    ];

    // les données pour remplir le tableau des controle en cours 
    const dataPlanning = planningsToConfirm.map((planning) => ({
        ...planning,
        key: planning.id,
    }));

    // Gestion du clic sur une ligne dans le tableau des aléas
    const onRowClick = (id) => {
        if (isQuality || isAdmin) {
            router.push(`/planning/confirm/${id}`);
        }
    };


    return (
        <>
            <CustomTable 
                dataSource={dataPlanning} 
                columns={columns} 
                onRowClick={onRowClick }
                enablePagination={false}
            />
        </> 
    );
}