"use client";

import React, { useEffect, useState } from 'react';
import { format } from 'date-fns';
import { useRouter } from 'next/navigation';
import { CustomErrorModal } from '@/components/shared/CustomErrorModal';
import CustomFilterModal from '@/components/shared/CustomFilterModal';
import { DownloadPDFButton } from '@/components/shared/CustomGeneratePdf';
import CustomNotification from '@/components/shared/CustomNotification';
import { LoadingSpinner, useLoading } from '@/components/shared/CustomSubmitLoading';
import { CustomTable } from '@/components/shared/CustomTable';
import { getActionPlan, getSearchActionPlans } from '@/modules/actionPlan/actionPlan.module';
import Loading from '@/components/shared/ComtomLoading';
import { RenderTextArea } from '@/components/shared/CustomTable';


/**
 * Ce composant affiche l'historique des plans d'action
 * Il utilise les hooks d'état pour stocker les informations ainsi que l'état actif de l'onglet et l'état de chargement.
 */
export default function ActionPlan(){

    // Les différents Hooks pour stocker les états utilisés dans le composant
    const [plans, setPlans] = useState([]);
    const [loading, setLoading] = useState(false);
    const router = useRouter();
    const {spinning, showLoader} = useLoading();

    // Fonction pour récupérer les différents des plans d'action
    useEffect(() => {
        setLoading(true);
        const fetchPlans = async () => {
            try {
                const response = await getActionPlan();
                setPlans(response.data);
                setLoading(false);
            } catch (error) {
                CustomErrorModal({
                    content: `Lors de la récupération des données du plan d'action...`,
                    router: router,
                })
            }
        };
        fetchPlans();
    }, [router]);


  // Définition des colonnes pour le tableau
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
                        className='text-center'
                        value={machineNames} 
                        maxHeight='50px'
                        readOnly
                    />
                );
            }
        },
        {
            title: 'Défaut',
            dataIndex: 'defaults',
            align: 'center',
            width: 250,
            render: (defaults) => 
            <RenderTextArea 
                name='defaults'
                value={defaults}
                maxHeight='100px'
                readOnly
            />
        },
        {
            title: 'Solution',
            dataIndex: 'solution',
            align: 'center',
            width: 250,
            render: (solution) => 
            <RenderTextArea 
                name='solution'
                value={solution} 
                className='text-center'
                maxHeight='100px'
                readOnly
            />
        },
        {
            title: 'Équipe',
            dataIndex: 'team',
            width: 70,
            align: 'center',
            render: (team) => {
                return team.name;
            }
        },
        {
            title:  'Date de création',
            dataIndex: 'createdAt',
            width: 100,
            align: 'center',
            render: (createdAt) => format(new Date(createdAt), "dd/MM/yyyy 'à' HH:mm:ss")
        },
      
    ];

    // les données a affichées dans le tableau
    const dataSource = plans.map((plan) => ({ ...plan, key: plan.id }));

    // Gestion du clic sur une ligne dans le tableau
    const onRowClick = (id) => {
        router.push(`/historical/action-plans/${id}`);
    };

    // Appliquer le filtre
    const handleFormSubmit = async(values) => {
        try {
            const response = await showLoader(values, () => getSearchActionPlans({ data: values }));
            setPlans(response.data);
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
            title: 'Historique des plans d\'action',
            columns: columns,
            data: dataSource,
        },
    ];


    return loading ? <Loading /> :(
        <>
            <h1>Historique des plans d'action</h1>

            <div className="flex items-center justify-between mb-4">
                <CustomFilterModal
                    onFormSubmit={(values) => handleFormSubmit(values)} 
                />
                <DownloadPDFButton 
                    tables={pdfTables} 
                    filename="Historique_plans_d'action"
                />
            </div>

        
            <CustomTable 
                dataSource={dataSource} 
                columns={columns} 
                onRowClick={onRowClick}
            />

            <LoadingSpinner
                spinning={spinning} 
            />
        </>
    );
} 