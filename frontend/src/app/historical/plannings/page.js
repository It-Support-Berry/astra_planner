"use client";
import React, { useEffect, useState } from 'react';
import { format } from 'date-fns';
import { useRouter } from 'next/navigation';
import { CustomErrorModal } from '@/components/shared/CustomErrorModal';
import CustomFilterModal from '@/components/shared/CustomFilterModal';
import { CustomTable } from '@/components/shared/CustomTable';
import { LoadingSpinner, useLoading } from '@/components/shared/CustomSubmitLoading';
import CustomNotification from '@/components/shared/CustomNotification';
import { getSearchPlannings, getPlanningConfirm } from '@/modules/planning/planning.module';
import Loading from '@/components/shared/ComtomLoading';
import { DownloadPDFButton } from '@/components/shared/CustomGeneratePdf';
import { RenderTextArea } from '@/components/shared/CustomTable';



/**
 * Ce composant est responsable de l'affichage des planifications validées.
 * Il utilise les hooks d'état pour stocker les planifications ainsi que l'état actif de l'onglet et l'état de chargement.
 */
export default function PlanningConfirm(){
    

    // Les différents Hooks pour stocker les états utilisés dans le composant
    const [plannings, setPlannings] = useState([]);
    const [loading, setLoading] = useState(false);
    const router = useRouter();
    const {spinning, showLoader} = useLoading();

    // Utilisation de useEffect pour récupérer les planifications
    useEffect(() => {
        setLoading(true);
        const fetchPlannings = async () => {
            try {

                const responsePlannings = await getPlanningConfirm();
                setPlannings(responsePlannings.data);
                setLoading(false);

            } catch (error) {
                // Affichage d'un modal d'erreur personnalisé en cas d'échec
                CustomErrorModal({
                    content: `Lors de la récupération des planifications`,
                    router: router,
                })
            }
        };
        fetchPlannings();
    }, [router]);

    // Gestion du clic sur une ligne dans le tableau
    const onRowClick = (id) => {
        router.push(`/historical/plannings/${id}`);
    };

    // les données pour les nouvelles planifications
    const planningsData = plannings.map((planning) => ({
        ...planning,
        key: planning.id
    }));



    // Définition des colonnes pour le tableau de planification
    const columns = [
        {
            title: 'Machine',
            dataIndex: 'machine',
            width: 100,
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
            },
        },
        {
            title: 'Motif',
            dataIndex: 'planningPurpose',
            width: 100,
            align: 'center',
            render: (planningPurpose) => {
                return planningPurpose.description;
            }
        },
        {
            title: 'Équipe',
            dataIndex: 'team',
            width: 100,
            align: 'center',
            render: (team) => {
                return team.name;
            }
        },
        {
            title: 'Opérateur',
            dataIndex: 'userValidator',
            width: 80,
            align: 'center',
            render: (userValidator) => (
                <div>
                    {userValidator ? `${userValidator.firstname} ${userValidator.lastname}` : ''}
                </div>
            )
        },
        {
            title: 'Date de validation',
            dataIndex: 'updatedAt',
            width: 100,
            align: 'center',
            render: (updatedAt) => format(new Date(updatedAt), "dd/MM/yyyy 'à' HH:mm:ss")
        }
    ];

    
    // Appliquer le filtre
    const handleFormSubmit = async(values) => {
        try {
            const response = await showLoader(values, () => getSearchPlannings({ data: values }));
            setPlannings(response.data);
            CustomNotification({ type: 'success', message: 'Recherche', description: 'Vérifier le tableau' });

        } catch (error) {
            CustomErrorModal({
                content: `Lors de la récupération des planifications filtrées ...`,
                router: router,
            })
        }
    };


    // Les données pour télécharger le pdf
    const pdfTables = [
        {
            title: 'Historique des Planifications',
            columns: columns,
            data: [...planningsData],
        }
    ];

    return loading ? <Loading /> : (
        <>
            <h1>Historiques des planifications</h1>
            <div className="flex items-center justify-between mb-4">
                <CustomFilterModal
                    onFormSubmit={(values) => handleFormSubmit(values)} 
                />
                <DownloadPDFButton
                    tables={pdfTables} 
                    filename="Historique_planifications"
                />
            </div>

            <CustomTable 
                dataSource={planningsData} 
                columns={columns} 
                onRowClick={(id) => onRowClick(id)} 
            />
            <LoadingSpinner 
                spinning={spinning} 
            />
        </>
    );
}