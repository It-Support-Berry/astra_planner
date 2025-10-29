"use client";
import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { getActionPlanById } from '@/modules/actionPlan/actionPlan.module';
import Loading from '@/components/shared/ComtomLoading';
import { CustomErrorModal } from '@/components/shared/CustomErrorModal';
import CustomLink from '@/components/shared/CustomLink';
import { DownloadDetailPDFButton } from '@/components/shared/CustomGeneratePdf';
import { format } from 'date-fns';
import { CustomDetailView } from '@/components/shared/CustomDetailView';

/**
 * Ce composant affiche les détails d'un plan d'action à partir de son Id
 * Il utilise les hooks d'état pour stocker les informations ainsi que l'état actif de l'onglet et l'état de chargement.
 */
export default function ActionPlanById ({params: {Id}}){

    // Les différents Hooks pour stocker les états utilisés dans le composant
    const router = useRouter();
    const [plan, setPlan] = useState([]);
    const [loading, setLoading] = useState(false);

    // Fonction pour récupérer les détails du plan d'action
    useEffect(() => {
        setLoading(true);
        const fetchPlan = async () => {
            try {
                const response = await getActionPlanById(Id);
                setPlan(response.data);
                setLoading(false);
            } catch (error) {
                CustomErrorModal({
                    content: `Lors de la récupération des informations détaillées du plan d'action...`,
                    router: router,
                })
            }
        };
        fetchPlan();
    }, [Id, router]);

    // Tableau contenant les informations à afficher sur la page 
    const detailsData = [
        { key: 'machine', label: 'Machine(s)', value: plan.machine?.map(m => m.name).join(', ')},
        { key: 'team', label: 'Équipe', value: plan.team?.name },
        { key: 'createdBy', label: 'Crée par', value: `${plan.user?.firstname} ${plan.user?.lastname}` },
        { key: 'creationDate', label: 'Date de création', value: plan.createdAt ? format(new Date(plan.createdAt), "dd/MM/yyyy 'à' HH:mm:ss") : 'Non disponible' },
        { key: 'default', label: 'Défaut', value: plan.defaults },
        { key: 'solution', label: 'Solution', value: plan.solution || 'Non disponible' },
    ];
    

    return loading ? <Loading /> : (
        <>
            <h1> Détails Plan d'action</h1>

            <CustomDetailView 
                data={detailsData}
                title={
                    <div className="mt-5 flex items-center justify-between">
                        <CustomLink path="/historical/action-plans" iconType="left" />
                        <DownloadDetailPDFButton
                            data={detailsData}
                            title="Détails Plan d'action"
                            filename={`details_plan_action_${Id}.pdf`}
                        />
                    </div>
                }
            />
        </>
    );
}