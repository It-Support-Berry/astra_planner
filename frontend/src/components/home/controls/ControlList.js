import CustomDeleteModal from '@/components/shared/CustomDeleteModal';
import { CustomTable, RenderTextArea } from '@/components/shared/CustomTable';
import TeamBadge from '@/components/shared/TeamBadge';
import userRolesModule from '@/utils/user/user';
import { Button } from 'antd';
import { format } from 'date-fns';
import { useRouter } from 'next/navigation';
import { useState } from 'react';


export default function ControlList ({controlsInProgress}) {

    const router = useRouter();
    const [showDeleteModal, setShowDeleteModal] = useState(false);
    const [deleteParams] = useState({ id: null, type: null });

    //Récupération du rôle de l'utilisateur connecté
    const isAdmin = userRolesModule.isAdmin();
    const isQuality = userRolesModule.isQuality();
    const isLeader = userRolesModule.isLeader();


    //Colonnes pour les controles en cours d'utilisation
    const columnsControlInProgress = [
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
            title: 'Article',
            dataIndex: 'article',
            width: 50,
            align: 'center',
        },
        {
            title:'Défaut',
            dataIndex: 'defaults',
            width: 100,
            align: 'center',
            render: (defaults) => {
                return defaults.name;
            },
        },
        {
            title:'Description',
            dataIndex: 'description',
            width: 150,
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
            width: 50,
            align: 'center',
            render: (team) => <TeamBadge team={team} />
        },
        {
            title:'Date',
            dataIndex: 'createdAt',
            width: 50,
            align: 'center',
            render: (createdAt) => format(new Date(createdAt), "dd/MM/yyyy 'à' HH:mm:ss")
        }
    ];

    if (isQuality || isAdmin) {
        columnsControlInProgress.push({
            title: 'Validation',
            dataIndex: 'action',
            width: 40,
            align: 'center',
            render: (_, record) => {
                if (record.state === 'validate') {
                    return (
                        <Button
                            type='text'
                            danger
                            onClick={(e) => {
                                e.stopPropagation();
                                router.push(`/control/confirm/${record.id}`);
                            }}
                        >
                            En attente
                        </Button>
                    );
                } else {
                    return <div>Non</div>;
                }
            }
        });
    }


    if (isQuality) {
        columnsControlInProgress.push({
            title: <div className="columnTitle">Suppression</div>,
            dataIndex: 'action',
            width: 50,
            align: 'center',
            render: (_, record) => {
                if (record.state === 'validate') {
                    return <div>Non</div>;
                } else {
                    return <CustomDeleteModal id={record.key} type={'control'} role="controller"/>;
                }
            }
        });
    } else if(isAdmin) {
        columnsControlInProgress.push({
            title: 'Actions',
            dataIndex: 'action',
            width: 50,
            align: 'center',
            render: (_, record) => {
                return <CustomDeleteModal id={record.key} type={'control'} role="admin"/>;
            }
        });
    }

    // Les données pour remplir le tableau des controles en cours 
    const dataControlsInProgress = controlsInProgress.map((control) => ({
        ...control,
        key: control.id,
    }));

    // Gestion du clic sur une ligne dans le tableau Controles qualité
    const onRowClickInProgress = (id) => {
        if (isQuality) {
            router.push(`/control/update/${id}`);
        }
        if (isLeader || isAdmin) {
            router.push(`/control/validate/${id}`);
        }
    };

    return(
        <>
            <CustomTable 
                dataSource={dataControlsInProgress} 
                columns={columnsControlInProgress} 
                onRowClick={onRowClickInProgress}
                rowClassName={(record) => record.stoped ? 'bg-red-500' : ''}
                enablePagination={false}
            />
            
            {showDeleteModal && (
                <CustomDeleteModal 
                    id={deleteParams.id} 
                    type={deleteParams.type} 
                    showModal={true} 
                    onClose={() => setShowDeleteModal(false)} 
                />
            )}
        </>
    );
}
