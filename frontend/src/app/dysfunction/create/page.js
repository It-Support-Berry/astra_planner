'use client';

import React, { useCallback, useState, useEffect, Suspense  } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Form, Select } from 'antd';
import { getMachines } from '@/modules/machines/machines';
import { getTeams } from '@/modules/team/team.module';
import { getDysfunctionDefaults } from '@/modules/dysfunction/dysfunction.module';
import CustomNotification from '@/components/shared/CustomNotification';
import { useLoading, LoadingSpinner } from '@/components/shared/CustomSubmitLoading';
import { CustomErrorModal } from '@/components/shared/CustomErrorModal';
import ActionPlanAndDysfunctionForm from '@/components/actionPlanAndDysfunction/ActionPlanAndDysfunctionForm';
import { dysfunctionCreate } from '@/modules/dysfunction/dysfunction.module';
import CustomSubmitButton from '@/components/shared/CustomSubmitButton';
import Loading from '@/components/shared/ComtomLoading';


function DysfunctionCreateContent(){
    const router = useRouter();
    const [machines, setMachines] = useState([]);
    const [teams, setTeams] = useState([]);
    const [dysfunctionDefaults, setDefaults] = useState([]);
    const [loading, setLoading] = useState(true);
    const [loadingSubmit, setLoadingSubmit] = useState(false);
    const [nameButton, setNameButton] = useState('Validate');
    const {spinning, showLoader} = useLoading();
    const searchParams = useSearchParams();
    const type = searchParams.get('type');
    const {Option } = Select;

    // récupérer la liste des machines et des équipes
    useEffect(() => {
        setLoading(true);
        const fetch = async () => {
            try {
                const [responseMachine, responseTeam, responseDefault] = await Promise.all([
                    getMachines(),
                    getTeams(), 
                    getDysfunctionDefaults()
                ]);
    
                setMachines(responseMachine.data);
                setTeams(responseTeam.data);
                setDefaults(responseDefault.data);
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

    /**
     * Quand tous les champs sont remplis
     * @param {*} values contenu du formulaire
    */
    const onFinish = (values) => {
        setLoadingSubmit(true);
        if (Array.isArray(values.machine)) {
            values.machine = values.machine.map(id => parseInt(id));
        }
        values.action = nameButton;
        values.type = type;
        handleFormSubmit(values);
    };

    
    /**
     * Quand le formulaire n'est pas rempli correctement
     * @param {*} errorInfo 
     */
    const onFinishFailed = (errorInfo) => {
        console.log('Failed:', errorInfo);
    };

    // traitement du formulaire
    const handleFormSubmit = useCallback(async(values) => {
        try {
            await showLoader(values, () => dysfunctionCreate({ data: values }));
            router.push('/home');
            CustomNotification({ type: 'success', message: 'Aléa', description: 'La création a été effectuée avec succès.' });
            
        } catch (error) {
            CustomErrorModal({
                content: `Lors de la création d'un aléa`,
                router: router,
            })
        }
    }, [showLoader, router]);
    
    return loading ? <Loading /> : (
        <>
            <h1 className='ml-32'>
                {type === 'security' ? "Création d'une action sécurité" : "Création d'un aléa"}
            </h1>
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
                <Form.Item 
                    name="dysfunctionDefault" 
                    label="Motif" rules={[
                    { required: true, message: 'Champ obligatoire' }]}
                >
                    <Select placeholder="Sélectionner un motif ">
                        {dysfunctionDefaults.map((dysfunctionDefault) => (
                            <Option key={dysfunctionDefault.id} value={dysfunctionDefault.id}>
                                {dysfunctionDefault.name}
                            </Option>
                        ))}
                    </Select>
                </Form.Item>

                <ActionPlanAndDysfunctionForm 
                    machines={machines}
                    teams={teams}
                    type={type}
                />
                {
                    <div className="flex gap-40 justify-center">
                        <Form.Item className="ml-24">
                            <CustomSubmitButton
                                buttonText="Valider"
                                buttonType="submit"
                                onSubmit={() => setNameButton('Validate')}
                                loading={loadingSubmit}
                            />  
                        </Form.Item>
                        <Form.Item>
                            <CustomSubmitButton
                                buttonText="Résoudre"
                                buttonType="submit"
                                onSubmit={() => setNameButton('Resolve')}
                                loading={loadingSubmit}
                            />  
                        </Form.Item>
                    </div>
                    
                }
            </Form>
            <LoadingSpinner spinning={spinning} />
        </>
    );

}

export default function DysfunctionCreate() {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <DysfunctionCreateContent />
        </Suspense>
    );
}