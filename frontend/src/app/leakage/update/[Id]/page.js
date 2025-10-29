"use client";

import React from 'react';
import LeakageForm from '@/components/leakage/LeakageForm';
import CustomNotification from '@/components/shared/CustomNotification';
import { CustomErrorModal } from '@/components/shared/CustomErrorModal';
import { LoadingSpinner, useLoading } from '@/components/shared/CustomSubmitLoading';
import { leakageUpdate } from '@/modules/leakage/leakage.module';
import { useRouter } from 'next/navigation';



export default function LeakageUpdate({ params : {Id} }){

    const {spinning, showLoader} = useLoading();
    const router = useRouter();

    /**
     * Méthode pour envoyer le contenu du formulaire au back afin de faire l'insertion
     * @param {value} contenu du formulaire 
    */
    const handleFormSubmit = async(values) => {
        try {
            values.leakageId = Id;
            await showLoader(values, () => leakageUpdate({ data: values }));
            router.push('/home');
            CustomNotification({ type: 'success', message: 'Fuite', description: 'La modification a été effectuée avec succès.' });

        } catch (error) {
            CustomErrorModal({
                content: `Lors de la Déclaration d'une fuite`,
                router: router,
            })
        }
    };


    return(
        <>
            <LeakageForm 
                Id={Id}
                isUpdate="update"
                onFormSubmit={(values) => handleFormSubmit(values)} 
            />
            <LoadingSpinner spinning={spinning} />
        </>
    );
}