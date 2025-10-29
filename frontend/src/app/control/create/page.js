"use client";

import React, { useState } from 'react';
import ControlForm from '@/components/control/ControlForm';
import { controlCreate } from '@/modules/control/control.module';
import { useRouter } from 'next/navigation';
import { useLoading, LoadingSpinner } from '@/components/shared/CustomSubmitLoading';
import CustomNotification from '@/components/shared/CustomNotification';
import { CustomErrorModal } from '@/components/shared/CustomErrorModal';


/**
 * Ce composant permet créer un contrôle en envoyant le contenu du formulaire à l'API
 */
export default function Create(){

    const router = useRouter();
    const {spinning, showLoader} = useLoading();


    /**
     * Méthode pour envoyer le contenu du formulaire au back afin de faire l'insertion
     * @param {value} contenu du formulaire 
     */
    const handleFormSubmit = async(values) => {
        try {
            await showLoader(values, () => controlCreate({ data: values }));
            router.push('/home');
            CustomNotification({ type: 'success', message: 'Contrôle', description: 'La création a été effectuée avec succès.' });

        } catch (error) {
            CustomErrorModal({
                content: `Lors de la création du contrôle`,
                router: router,
            })
        }
    };


    return(
        <>
            <ControlForm
                title={"Création d'un contrôle"}
                onFormSubmit={(values) => handleFormSubmit(values)} 
            />
            <LoadingSpinner spinning={spinning} />
        </>
    );
}