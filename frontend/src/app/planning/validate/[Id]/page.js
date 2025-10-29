'use client';

import React from 'react';
import PlanningForm from "@/components/planning/PlanningForm";
import { CustomErrorModal } from '@/components/shared/CustomErrorModal';
import CustomNotification from '@/components/shared/CustomNotification';
import { LoadingSpinner, useLoading } from '@/components/shared/CustomSubmitLoading';
import { planningValidate } from '@/modules/planning/planning.module';
import { useRouter } from 'next/navigation';




/**
 * Ce composant permet de faire une validation de la planification 
* Il utilise les hooks d'état pour stocker les informations ainsi que l'état actif de l'onglet et l'état de chargement.
 */
export default function PlanningValidate( {params : {Id}} ){
    // const [loading, setLoading] = useState(true);
    const router = useRouter();
    const {spinning, showLoader} = useLoading();    


    /**
     * Méthode pour envoyer le contenu du formulaire à l'api pour faire la modification
     * @param {values} contenu du formulaire 
     */
    const handleFormSubmit = async(values) => {
        try {
            await showLoader(values, () => planningValidate(Id, values));
            router.push('/home');
            CustomNotification({ type: 'success', message: 'Planification', description: 'La validation a été effectuée avec succès.' });

        } catch (error) {
            CustomErrorModal({
                content: `Lors de la validation de la planification`,
                router: router,
            })
        }
    };


    return (
        <>
            <PlanningForm
                title={"Valider une planification"}
                onFormSubmit={(values) => handleFormSubmit(values)} 
                Id={Id}
                isValidate="isValidate"
            />
            <LoadingSpinner spinning={spinning} />
        </>
    );
}