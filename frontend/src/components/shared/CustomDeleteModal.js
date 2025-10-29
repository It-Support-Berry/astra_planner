import React, { useState } from 'react';
import { Modal, Button, Dropdown, Space } from 'antd';
import { ExclamationCircleOutlined, DeleteOutlined, DownOutlined } from '@ant-design/icons';
import { dysfunctionDelete } from '@/modules/dysfunction/dysfunction.module';
import { controlDelete } from '@/modules/control/control.module';
import { planningDelete } from '@/modules/planning/planning.module';
import { useRouter } from 'next/navigation';
import { leakageDelete } from '@/modules/leakage/leakage.module';

/**
 * Composant CustomDeleteModal qui affiche un menu déroulant pour les administrateurs 
 * ou un bouton de suppression pour les autres rôles.
 * 
 * @param {string} type - Le type d'enregistrement (ex: 'control', 'planning').
 * @param {string} id - L'identifiant de l'enregistrement à supprimer.
 * @param {boolean} isUrgent - Indique si l'action est urgente, ce qui peut modifier le style du bouton.
 * @param {string} role - Le rôle de l'utilisateur.
 */
export default function CustomDeleteModal({ type, id, isUrgent, role}) {

    const router = useRouter();
    const [loadings, setLoadings] = useState(false);
    const [links] = useState([
        { id: 'dysfunction', action: dysfunctionDelete },
        { id: 'control', action: controlDelete },
        { id: 'planning', action: planningDelete },
        { id: 'leakage', action: leakageDelete}
    ]);

    // Fonction asynchrone pour supprimer l'enregistrement correspondant au type spécifié.
    const deleteRecordData = async () => {
        const retrievedRecordLink = links.find(link => link.id === type);
        await retrievedRecordLink.action(id);
        setLoadings(false);
        window.location.reload();
    }

    //Affiche une modale de confirmation avant la suppression de l'enregistrement.
    const showDeleteConfirm = () => {
        Modal.confirm({
            title: 'Confirmer la suppression',
            content: 'Êtes-vous sûr de vouloir supprimer cet enregistrement ?',
            icon: <ExclamationCircleOutlined />,
            okType: 'danger',
            onOk() {
                deleteRecordData();
            },
            cancelText: "Annuler",
            onCancel() {
                setLoadings(false);
            }
        });
    };

    // Liste de actions a afficher 
    const items = [
        {
            label: 'Modifier',
            key: 'update',
            onClick: ({ domEvent }) => {
                domEvent.stopPropagation();
                if(type === 'control'){
                    router.push(`/control/update/${id}`);
                }
                if(type === 'planning'){
                    router.push(`/planning/update/${id}`)
                }
            }
        },
        {
            label: 'Supprimer',
            key: 'delete',
            onClick: ({ domEvent }) => {
                domEvent.stopPropagation();
                showDeleteConfirm();
            }
        }
    ];


    /**
     * Composant pour afficher un menu déroulant pour les administrateurs.
     * 
     * @param {Array} items - Les éléments du menu à afficher.
     * @returns {JSX.Element} - Un menu déroulant avec les actions disponibles.
    */
    const AdminDropdown = ({ items }) => {
        return (
            <Dropdown menu={{ items }}>
                <a 
                    onClick={(domEvent) => {
                        domEvent.stopPropagation();
                        domEvent.preventDefault();
                    }}
                >
                    <Space>
                        Actions
                        <DownOutlined />
                    </Space>
                </a>
            </Dropdown>
        );
    };


    /**
     * Composant pour afficher un bouton de suppression pour les autres rôles que l'admin.
     * 
     * @param {boolean} isUrgent - Indique si l'action est urgente.
     * @param {Function} showDeleteConfirm - Fonction pour afficher la modale de confirmation.
     * @param {boolean} loadings - Indique si l'action est en cours de chargement.
     * @param {Function} setLoadings - Fonction pour définir l'état de chargement.
     */
    const OthersRolesButton = ({ isUrgent, showDeleteConfirm, loadings, setLoadings }) => {
        return (
            <Button
                type='text'
                className='text-center'
                danger
                icon={<DeleteOutlined />}
                onClick={(e) => {
                    e.stopPropagation();
                    showDeleteConfirm();
                    setLoadings(true);
                }}
                loading={loadings}
                style={isUrgent ? { color: 'white' } : {}}
            >
            </Button>
        );
    };


    // Si le role est celui d'un admin
    if (role === 'admin' && (type === 'control' ||type === 'planning' )) {
        return <AdminDropdown items={items} />;
    }
    // Si le role est celui du chef d'équipe
    else {
        return (
            <OthersRolesButton
                isUrgent={isUrgent}
                showDeleteConfirm={showDeleteConfirm}
                loadings={loadings}
                setLoadings={setLoadings}
            />
        );
    }
}