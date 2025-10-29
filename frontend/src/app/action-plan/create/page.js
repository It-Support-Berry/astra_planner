'use client';

import React, {useCallback, useState, useEffect} from 'react';
import { useRouter } from 'next/navigation';
import { getMachines } from '@/modules/machines/machines';
import { getTeams } from '@/modules/team/team.module';
import CustomNotification from '@/components/shared/CustomNotification';
import { useLoading, LoadingSpinner } from '@/components/shared/CustomSubmitLoading';
import { getActionPlanCreate } from '@/modules/actionPlan/actionPlan.module';
import { CustomErrorModal } from '@/components/shared/CustomErrorModal';
import ActionPlanAndDysfunctionForm from '@/components/actionPlanAndDysfunction/ActionPlanAndDysfunctionForm';
import { Form } from 'antd';
import CustomSubmitButton from '@/components/shared/CustomSubmitButton';
import Loading from '@/components/shared/ComtomLoading';


export default function ActionPlanCreate(){

    const [machines, setMachines] = useState([]);
    const [teams, setTeams] = useState([]);
    const [loading, setLoading] = useState(true);
    const [loadingSubmit, setLoadingSubmit] = useState(false);
    const router = useRouter();
    const {spinning, showLoader} = useLoading();

    // récupérer la liste des machines et des équipes
    useEffect(() => {
        setLoading(true);
        const fetch = async () => {
            try {
                const [responseMachine, responseTeam] = await Promise.all([
                    getMachines(),
                    getTeams()
                ]);
    
                setMachines(responseMachine.data);
                setTeams(responseTeam.data);
                setLoading(false);
            } catch (error) {
                CustomErrorModal({
                    content: `Lors de la création du controle`,
                    router: router,
                })
            }
        };
        fetch();
    }, [router]);


    // traitement du formulaire
    const handleFormSubmit = useCallback(async(values) => {
        try {
            await showLoader(values, () => getActionPlanCreate({ data: values }));
            router.push('/home');
            CustomNotification({ type: 'success', message: 'Plan d\'action', description: 'La création a été effectuée avec succès.' });
            
        } catch (error) {
            CustomErrorModal({
                content: `Lors de la création d'un plan d'action ...`,
                router: router,
            })
        }
    }, [showLoader, router]);

    //Quand tous les champs sont remplis et convertir les id den integer
    const onFinish = (values) => {
        setLoadingSubmit(true);
        if (Array.isArray(values.machine)) {
            values.machine = values.machine.map(id => parseInt(id));
        }
        handleFormSubmit(values);
    };
    
        
    //Quand le formulaire n'est pas rempli correctement
    const onFinishFailed = (errorInfo) => {
        console.log('Failed:', errorInfo);
    };


    return loading ? <Loading /> : (
        <>
            <h1 className={`ml-32 ${loading && 'hidden'}`}>Création d'un plan d'action  </h1>
            <Form
                name="wrap"
                labelCol={{flex: '110px'}}
                labelAlign="left"
                labelWrap
                wrapperCol={{flex: 1}}
                colon={false}
                style={{maxWidth: 800, margin: '0 auto', marginTop: '10px'}}
                onFinish={onFinish}
                onFinishFailed={onFinishFailed}
                autoComplete="off"
            >
                <ActionPlanAndDysfunctionForm 
                    machines={machines}
                    teams={teams}
                />
                {
                    !loading && (
                        <Form.Item className='ml-20'>
                            <CustomSubmitButton
                                buttonText="Valider"
                                buttonType="submit"
                                loading={loadingSubmit}
                            />  
                        </Form.Item>
                    )
                }
            </Form>
            <LoadingSpinner spinning={spinning} />
        </>
    );
}