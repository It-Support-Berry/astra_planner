"use client";

import React from 'react';
import LeakageForm from '@/components/leakage/LeakageForm';
import { useRouter } from 'next/navigation';
import { useLoading, LoadingSpinner } from '@/components/shared/CustomSubmitLoading';
import CustomNotification from '@/components/shared/CustomNotification';
import { CustomErrorModal } from '@/components/shared/CustomErrorModal';
import { leakageCreate } from '@/modules/leakage/leakage.module';

/**
 * La page pour déclarer une fuite 
 * @returns 
 */
export default function LeakageCreate(){

    const router = useRouter();
    const {spinning, showLoader} = useLoading();



     /**
     * Méthode pour envoyer le contenu du formulaire au back afin de faire l'insertion
     * @param {value} contenu du formulaire 
     */
     const handleFormSubmit = async(values) => {
        try {
            await showLoader(values, () => leakageCreate({ data: values }));
            router.push('/home');
            CustomNotification({ type: 'success', message: 'Fuite', description: 'La création a été effectuée avec succès.' });

        } catch (error) {
            CustomErrorModal({
                content: `Lors de la Déclaration d'une fuite`,
                router: router,
            })
        }
    };


    return (
        <>
            <LeakageForm 
                onFormSubmit={(values) => handleFormSubmit(values)} 
            />
            <LoadingSpinner spinning={spinning} />
        </>

    );
}