"use client";

import PlanningChecklist from '@/components/planning/planningChecklist';
import { CustomErrorModal } from '@/components/shared/CustomErrorModal';
import CustomNotification from '@/components/shared/CustomNotification';
import { LoadingSpinner, useLoading } from '@/components/shared/CustomSubmitLoading';
import { updatePlanningChecklist } from '@/modules/checklist/checklist.module';
import { useRouter, } from 'next/navigation';


/**
 * Composant qui permet de créer une checklist pour les machines AS
 * Il utilise les hooks d'état pour stocker les informations ainsi que l'état actif de l'onglet et l'état de chargement.
 */
export default function ValidateChecklist( {params : {Id}} ){

    const router = useRouter();
    const {spinning, showLoader} = useLoading();
    
    // traitement du formulaire 
    const handleFormSubmit = async(values) => {
        try {
            await showLoader(values, () => updatePlanningChecklist({ data: values }));
            router.push('/home');
            CustomNotification({ type: 'success', message: 'Checklist', description: 'La validation a été effectuée avec succès.' });

        } catch (error) {
            CustomErrorModal({
                content: `Lors de la modification de la checklist`,
                router: router,
            })
        }
    };

    return (
        <>
            <PlanningChecklist 
                Id={Id}
                onSubmit={(values) => handleFormSubmit(values)} 
            />
            <LoadingSpinner spinning={spinning} />
        </>
    );
}