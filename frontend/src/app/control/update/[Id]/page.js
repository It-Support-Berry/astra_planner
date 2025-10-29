"use client";

import React from 'react';
import ControlForm from '@/components/control/ControlForm';
import { controlUpdate } from '@/modules/control/control.module';
import { useRouter } from 'next/navigation';
import { useLoading, LoadingSpinner } from '@/components/shared/CustomSubmitLoading';
import CustomNotification from '@/components/shared/CustomNotification';
import { CustomErrorModal } from '@/components/shared/CustomErrorModal';


// composant qui permet de modifier un contrôle en envoyant le contenu du formulaire à l'API
export default function ControlUpdateById( {params : {Id} }){
    const router = useRouter();
    const {spinning, showLoader} = useLoading();


    /**
     * Méthode pour envoyer le contenu du formulaire à l'api pour faire l'insertion
     * @param {values} contenu du formulaire 
     */
    const handleFormSubmit = async(values) => {
        try {
            await showLoader(values, () => controlUpdate(Id, values));
            router.push('/home');
            CustomNotification({ type: 'success', message: 'Contrôle', description: 'La modification a été effectuée avec succès.' });

        } catch (error) {
            CustomErrorModal({
                content: `Lors de la modification du controle`,
                router: router,
            })
        }
    };


    return (
        <>
            <ControlForm 
                title={'Modifier un Contrôle'}
                Id={Id}
                onFormSubmit={(values) => handleFormSubmit(values)} 
                isUpdate="isUpdate"
            />
            <LoadingSpinner spinning={spinning} />
        </>
    );
}