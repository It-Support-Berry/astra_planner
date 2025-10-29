"use client";

import { useRouter } from 'next/navigation';
import PlanningForm from '@/components/planning/PlanningForm';
import { CustomErrorModal } from '@/components/shared/CustomErrorModal';
import CustomNotification from '@/components/shared/CustomNotification';
import { LoadingSpinner, useLoading } from '@/components/shared/CustomSubmitLoading';
import { planningCreate } from '@/modules/planning/planning.module';


export default function PlanningCreate(){

    const router = useRouter();
    const {spinning, showLoader} = useLoading();

    const handleFormSubmit = async(values) => {
        try {
            await showLoader(values, () => planningCreate({ data: values }));
            router.push('/home');
            CustomNotification({ type: 'success', message: 'Planification', description: 'La création a été effectuée avec succès.' });

        } catch (error) {
            CustomErrorModal({
                content: `Lors de la création d'une planification ...`,
                router: router,
            })
        }
    };


    return(
        <div>
            <PlanningForm
                title={"Création d'une intervention"}
                onFormSubmit={(values) => handleFormSubmit(values)} 
            />
            <LoadingSpinner 
                spinning={spinning} 
            />
        </div>
    );
}