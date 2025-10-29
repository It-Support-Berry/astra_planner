"use client";

import React from 'react';
import { createPlanningChecklist } from '@/modules/checklist/checklist.module';
import { CustomErrorModal } from '@/components/shared/CustomErrorModal';
import { useRouter } from 'next/navigation';
import { useLoading, LoadingSpinner } from '@/components/shared/CustomSubmitLoading';
import CustomNotification from '@/components/shared/CustomNotification';
import PlanningChecklist from '@/components/planning/planningChecklist';



/**
 * Composant qui permet de créer une checklist pour les planifications
 * Il utilise les hooks d'état pour stocker les informations ainsi que l'état actif de l'onglet et l'état de chargement.
 */
export default function CreateChecklist({params : {Id}}){

    const router = useRouter();
    const {spinning, showLoader} = useLoading();

    /**
     * Méthode pour envoyer le contenu du formulaire au back afin de faire l'insertion
     * @param {value} contenu du formulaire 
     */
    const handleFormSubmit = async(values) => {
        try {
            await showLoader(values, () => createPlanningChecklist({ data: values }));
            router.push('/home');
            CustomNotification({ type: 'success', message: 'Checklist', description: 'La création a été effectuée avec succès.' });

        } catch (error) {
            // Affichage d'une boîte de dialogue d'erreur si une erreur se produit
            CustomErrorModal({
                content: `Lors de la création de la checklist`,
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