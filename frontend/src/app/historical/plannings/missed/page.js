"use client";

import React, { useEffect, useState, useMemo, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { getPlanningMissed, getSearchPlanningsMissed } from '@/modules/planning/planning.module';
import Loading from '@/components/shared/ComtomLoading';
import { CustomErrorModal } from '@/components/shared/CustomErrorModal';
import { CustomTable } from '@/components/shared/CustomTable';
import { format } from 'date-fns';
import { LoadingSpinner, useLoading } from '@/components/shared/CustomSubmitLoading';
import CustomFilterModal from '@/components/shared/CustomFilterModal';
import CustomNotification from '@/components/shared/CustomNotification';
import { DownloadPDFButton } from '@/components/shared/CustomGeneratePdf';
import { RenderTextArea } from '@/components/shared/CustomTable';


//Composant pour afficher la liste des planifications oubliées.
export default function PlanningMissed(){

    const [plannings, setPlannings] = useState([]);
    const [loading, setLoading] = useState(false);
    const router = useRouter();
    const {spinning, showLoader} = useLoading();

    // Utilisation de useEffect pour récupérer les planifications oubliées
    useEffect(() => {
        setLoading(true);
        const fetchPlannings = async () => {
            try {

                const responsePlannings = await getPlanningMissed();
                setPlannings(responsePlannings.data);
                setLoading(false);

            } catch (error) {
                // Affichage d'un modal d'erreur personnalisé en cas d'échec
                CustomErrorModal({
                    content: `Lors de la récupération des planifications oubliées`,
                    router: router
                })
            }
        };
        fetchPlannings();
    }, [router]);

    // Transformation des données de planifications pour le tableau
    const planningsData = plannings.map((planning) => ({
        ...planning,
        key: planning.id
    }));


    // Définition des colonnes pour le tableau
    const columns =[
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

    // Gestion du clique en faisant la rediection 
    const onRowClick = useCallback((id) => {
        router.push(`/historical/plannings/missed/${id}`);
    }, [router]);


    // Appliquer le filtre
    const handleFormSubmit = async(values) => {
        try {
            const response = await showLoader(values, () => getSearchPlanningsMissed({ data: values }));
            setPlannings(response.data);
            CustomNotification({ type: 'success', message: 'Recherche', description: 'Vérifier le tableau' });
        } catch (error) {
            CustomErrorModal({
                content: `Lors de la récupération des Aléas filtrés ...`,
                router: router,
            })
        }
    };



    // Les données pour télécharger le pdf
    const pdfTables = [
        {
            title: 'Historique des Planifications oubliées',
            columns: columns,
            data: [...planningsData],
        }
    ];


    // Rendu du composant principal avec gestion du chargement
    return loading ? <Loading /> : (
        <>
            <h1>Les planifications oubliées</h1>

            <div className="flex items-center justify-between mb-4">
                <CustomFilterModal
                    onFormSubmit={(values) => handleFormSubmit(values)} 
                />
                <DownloadPDFButton
                    tables={pdfTables} 
                    filename="Historique_oublie"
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