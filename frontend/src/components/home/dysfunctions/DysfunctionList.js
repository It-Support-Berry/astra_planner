import React from 'react';
import { useRouter } from 'next/navigation';
import CustomDeleteModal from '@/components/shared/CustomDeleteModal';
import { CustomTable } from '@/components/shared/CustomTable';
import { format } from 'date-fns';
import { RenderTextArea } from '@/components/shared/CustomTable';
import TeamBadge from '@/components/shared/TeamBadge';



// Ce composant s'occupe uniquement du dysfonctionnement utilisé sur la page home avec les différentes actions
export default function DysfunctionList({dysfunctionsInProgress}){

    const router = useRouter();

    //Colonnes affichées sur le tableau
    const columnsDysfunctionInProgress = [
        {
            title:'Machine',
            dataIndex: 'machine',
            width: 40,
            align: 'center',
            render: (machine) => {
                const machineNames = machine.map(m => m.name).join(', ');
                return (
                    <RenderTextArea 
                        name='machine'
                        value={machineNames}
                        maxHeight='40px'
                        readOnly
                    />
                );
            }
        },
        {
            title:'Motifs',
            dataIndex: 'dysfunctionDefaults',
            width: 100,
            align: 'center',
            render: (dysfunctionDefaults) => {
                return dysfunctionDefaults.name;
            }
        },
        {
            title:'Défaut',
            dataIndex: 'defaults',
            width: 200,
            align: 'center',
            render: (defaults) => 
            <RenderTextArea 
                name='default'
                value={defaults} 
                maxHeight='100px'
                readOnly
            />
        },
        {
            title:'Date de création',
            dataIndex: 'createdAt',
            width: 50,
            align: 'center',
            render: (createdAt) => format(new Date(createdAt), "dd/MM/yyyy 'à' HH:mm:ss")
            
        },
        {
            title:'Equipe',
            dataIndex: 'team',
            width: 30,
            align: 'center',
            render: (team) => <TeamBadge team={team} />
        },
        // {
        //     title:'Type',
        //     dataIndex: 'type',
        //     width: 30,
        //     align: 'center',
        //     render: (text) => text === 'security' ? 'Sécurité' : text === 'dysfunction' ? 'Aléa' : text
        // },
        {
            title: 'Suppression',
            dataIndex: 'action',
            width: 20,
            align: 'center',
            render: (_, record) => (
                <CustomDeleteModal id={record.key} type={'dysfunction'}/>
            ),
        },
    ];


    // les données pour remplir le tableau des aléas
    const dataDysfunctionsInProgress = dysfunctionsInProgress.map((control) => ({
        ...control,
        key: control.id,
    }));

    // Gestion du clic sur une ligne dans le tableau des aléas
    const onRowClickDysfunction = (id) => {
        router.push(`/dysfunction/update-validate/${id}`);
    };
   
    return (
        <>
            <CustomTable
                columns={columnsDysfunctionInProgress}
                dataSource={dataDysfunctionsInProgress}
                onRowClick={onRowClickDysfunction}
                enablePagination={false}
            />
        </>
    );
}