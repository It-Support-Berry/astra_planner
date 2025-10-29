import React from 'react';
import { useRouter } from 'next/navigation';
import { format } from 'date-fns';
import { CustomTable } from '@/components/shared/CustomTable';
import CustomDeleteModal from '@/components/shared/CustomDeleteModal';
import userRolesModule from '@/utils/user/user';
import { RenderTextArea } from '@/components/shared/CustomTable';
import TeamBadge from '@/components/shared/TeamBadge';


export default function PlanningList({planningsInProgress}){
    
    const router = useRouter();

    //Récupération du rôle de l'utilisateur connecté
    const isAdmin = userRolesModule.isAdmin();
    const isLeader = userRolesModule.isLeader();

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
            title:'Motif',
            dataIndex: 'planningPurpose',
            width: 130,
            align: 'center',
            render: (planningPurpose) => 
            <RenderTextArea 
                name='planningPurpose'
                value={planningPurpose.description} 
                maxHeight='100px'
                readOnly
            />
        },
        {
            title:'Description',
            dataIndex: 'descriptionPlanning',
            width: 130,
            align: 'center',
            render: (descriptionPlanning) => 
            <RenderTextArea 
                name='descriptionPlanning'
                value={descriptionPlanning} 
                maxHeight='100px'
                readOnly
            />
        },
        {
            title: 'Équipe',
            dataIndex: 'team',
            width: 50,
            align: 'center',
            render: (team) => <TeamBadge team={team} />
        },
        {
            title:'Date',
            dataIndex: 'date',
            width: 50,
            align: 'center',
            render: (date) => format(new Date(date), "dd/MM/yyyy")
        },
    ];
    
    if(isAdmin) {
        columns.push({
            title: 'Actions',
            dataIndex: 'action',
            width: 50,
            align: 'center',
            render: (_, record) => {
                if (record.state === 'validate') {
                    return <div>Non</div>;
                } else {
                    return (
                        <CustomDeleteModal 
                            id={record.key} 
                            type={'planning'} 
                            role="admin"
                        />
                    );
                }
            }
        });
    }

    // les données pour remplir le tableau des controle en cours 
    const dataPlanning = planningsInProgress.map((planning) => ({
        ...planning,
        key: planning.id,
    }));



    // Fonction permettant de determiner le type de checklist a utiliser
    function planningType(planning) {
        if (planning.planningPurpose.description === 'Changement de Couleur') {
            return 'Changement de Couleur';
        } else if (planning.planningPurpose.description === 'Changement de Moule + 5 Moulées avec le moule obligatoire') {
            return 'Changement de Moule + 5 Moulées avec le moule obligatoire';
        } else if (planning.planningPurpose.description === 'Changement_couleur_AS04') {
            return 'Changement_couleur_AS04';
        }
        else if (planning.planningPurpose.description === 'Changement_couleur_AS07') {
            return 'Changement_couleur_AS07';
        }
        else if (planning.planningPurpose.description === 'Changement_couleur_AS21') {
            return 'Changement_couleur_AS21';
        }
    }

    const handleRowClick  = (id) => {
        if (isLeader || isAdmin) {
            const planning = planningsInProgress.find(item => item.id === id);
            
            if (planning) {
                const type = planningType(planning);
                switch (type) {
                    case "Changement de Couleur":
                    case "Changement de Moule + 5 Moulées avec le moule obligatoire":
                    case "Changement_couleur_AS04":
                    case "Changement_couleur_AS07":
                    case "Changement_couleur_AS21":
                        navigateToPlanningChecklist(id, type, planning.checklist && planning.checklist === true);
                        break;
                    default:
                        router.push(`/planning/validate/${id}`);
                }
            }
        }
    };

    // Fonction pour déterminer la route de navigation
    const navigateToPlanningChecklist = (id, type, validateState) => {
        if (validateState) {
            router.push(`/planning/checklist/validate/${id}?type=${type}`);
        } else {
            router.push(`/planning/checklist/create/${id}?type=${type}`);
        }
    };
    
    return(
        <>
            <CustomTable 
                dataSource={dataPlanning} 
                columns={columns} 
                onRowClick={handleRowClick }
                rowClassName={(record) => record.isUrgent ? 'bg-red-500' : ''}
                enablePagination={false}
            />
        </>
    );
}