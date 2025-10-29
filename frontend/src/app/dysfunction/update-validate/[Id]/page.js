'use client';

import { CustomErrorModal } from '@/components/shared/CustomErrorModal';
import CustomNotification from '@/components/shared/CustomNotification';
import CustomSubmitButton from '@/components/shared/CustomSubmitButton';
import { LoadingSpinner, useLoading } from '@/components/shared/CustomSubmitLoading';
import { getDysfunctionById, updateOrValidateDysfunction } from '@/modules/dysfunction/dysfunction.module';
import Loading from '@/components/shared/ComtomLoading';
import { Form, Input } from 'antd';
import { useRouter } from 'next/navigation';
import { useCallback, useEffect, useState } from 'react';

// Cette page permet d'ajouter plusieurs solutions ou de valider un aléa
export default function DysfunctionValidate({params: {Id}}){

    // Les différents Hooks pour stocker les états utilisés sur la page
    const router = useRouter();
    const [dysfunctiondata, setDysfunction] = useState({});
    const [loading, setLoading] = useState(false);
    const [loadingSubmit, setLoadingSubmit] = useState(false);
    const {TextArea } = Input;
    const [nameButton, setNameButton] = useState('Validate');
    const {spinning, showLoader} = useLoading();


    //méthode pour récupérer les machines, l'équipe et les défauts saisis lors de la création
    useEffect(() => {
        setLoading(true);
        const fetchDysfunction = async () => {
            try {
                const response = await getDysfunctionById(Id);
                setDysfunction(response.data)
                setLoading(false);
                
            } catch (error) {
                CustomErrorModal({
                    content: `Lors de la récupération d'un aléa`,
                    router: router
                })
            }
        };
        fetchDysfunction();
    }, [Id, router]);

    

    /**
     * Quand tous les champs sont remplis
     * @param {*} values contenu du formulaire
    */
    const onFinish = (values) => {
        setLoadingSubmit(true);
        values.action = nameButton;
        handleFormSubmit(values);
    };

    
    /**
     * Quand le formulaire n'est pas rempli correctement
     * @param {*} errorInfo 
     */
    const onFinishFailed = (errorInfo) => {
        console.log('Failed:', errorInfo);
    };

     // Traitement du formulaire
    const handleFormSubmit = useCallback(async(values) => {
        try {
            await showLoader(values, () => updateOrValidateDysfunction(Id, values));
            router.push('/home');
            CustomNotification({ type: 'success', message: 'Aléa', description: 'La validation a été effectuée avec succès.' });
        } catch (error) {
            CustomErrorModal({
                content: `Lors de la validation d'un aléa`,
                router: router
            })
        }
    }, [showLoader, Id, router]);


    return loading ? <Loading /> : (
        <>
            <h1 className='ml-24'>Modifier / Résoudre un aléa</h1>
            <Form
                name="wrap"
                labelCol={{flex: '110px'}}
                labelAlign="left"
                labelWrap
                wrapperCol={{flex: 1}}
                colon={false}
                style={{maxWidth: 800, margin: '0 auto', marginTop: '10px'}}
                autoComplete="off"
                onFinish={onFinish}
                onFinishFailed={onFinishFailed}
                initialValues={{
                    machine: dysfunctiondata.machine && dysfunctiondata.machine.map(m => m.name).join(', '),
                    team: dysfunctiondata.team?.name,
                    defaults: dysfunctiondata.defaults, 
                    dysfunctionDefault:dysfunctiondata.dysfunctionDefaults?.name
                }}
            >
                <Form.Item 
                    name="dysfunctionDefault"
                    label="Motif"
                >
                    <Input readOnly/>
                </Form.Item>


                <Form.Item 
                    name="machine"
                    label="Machine"
                >
                    <Input readOnly/>
                </Form.Item>

                <Form.Item 
                    name="team"
                    label="Equipe"
                >
                    <Input readOnly/>
                </Form.Item>

                <Form.Item 
                    label="Défaut" 
                    name="defaults"
                >
                    <TextArea 
                        rows={6} 
                        showCount
                        maxLength={250}
                        readOnly
                    />
                </Form.Item>

                <Form.Item 
                    label="Solution" 
                    name="solution"
                    rules={[
                        {
                            required: true,
                            message: 'Champ obligatoire',
                        },
                        {
                            min: 5,
                            message: 'Minimum 5 caractères!',
                        },
                    ]}
                >
                    <TextArea 
                        rows={6} 
                        showCount
                        maxLength={250}
                    />
                </Form.Item>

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
            </Form>
           <LoadingSpinner spinning={spinning} />
        </>
    );
}