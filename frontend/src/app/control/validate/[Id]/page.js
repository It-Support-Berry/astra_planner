"use client";

import React, { useEffect, useState, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { Form, Input} from 'antd';
import { getControlById } from '@/modules/control/control.module';
import { useLoading, LoadingSpinner } from '@/components/shared/CustomSubmitLoading';
import { controlValidate } from '@/modules/control/control.module';
import CustomNotification from '@/components/shared/CustomNotification';
import Loading from '@/components/shared/ComtomLoading';
import CustomSubmitButton from '@/components/shared/CustomSubmitButton';
import { CustomErrorModal } from '@/components/shared/CustomErrorModal';


// composant qui permet de valider un contrôle en envoyant le contenu du formulaire
export default function ControlValidate ({params : {Id} }){

    // Les différents Hooks pour stocker les états utilisés dans le composant
    const router = useRouter();
    const {spinning, showLoader} = useLoading();
    const [controlData, setControlData] = useState([]);
    const [loading, setLoading] = useState(false);
    const [loadingSubmit, setLoadingSubmit] = useState(false);
    const {TextArea } = Input;
    const [nameButton, setNameButton] = useState(null);

    //Méthode pour récupérer les détails d'un contrôle
    useEffect(() => {
        const fetchControl = async () => {
            setLoading(true);
            try {
                const responseControl = await getControlById(Id);
                setControlData(responseControl.data);
                setLoading(false);
            } catch (error) {
                CustomErrorModal({
                    content: `Lors de la récupération des données pour valider du contrôle`,
                    router: router,
                })
            }
        };
        fetchControl();
    }, [Id, router]);


    //Tous les champs du formulaire sont valides
    const onFinish = (values) => {
        setLoadingSubmit(true)
        values.action = nameButton;
        handleFormSubmit(values);
    };

    //Dans champs invalides sur le formulaire
    const onFinishFailed = (errorInfo) => {
        console.log('Failed:', errorInfo);
    };

    // Quand on clique sur le buton valider
    const handleValidateButtonClick = useCallback(() => {
        setNameButton('Validate');
    }, []);
    
    // Quand on clique sur le buton Résoudre
    const handleResolveButtonClick = useCallback(() => {
        setNameButton('Resolve');
    }, []);

    // Traitement du formulaire
    const handleFormSubmit = useCallback(async(values) => {
        try {
            await showLoader(values, () => controlValidate(Id, values));
            router.push('/home');
            CustomNotification({ type: 'success', message: 'Contrôle', description: 'La validation a été effectuée avec succès.' });
           
        } catch (error) {
            CustomErrorModal({
                content: `Lors de la validation du contrôle`,
                router: router,
            })
        }
    }, [showLoader, Id, router]);



    return loading ? <Loading /> : (
        <>
            <h1 className='ml-28'>Valider un contrôle</h1>
            <div className="mx-auto w-150 p-4 mt-10"> 
                <Form 
                    name="wrap"
                    labelCol={{flex: '110px'}}
                    labelAlign="left"
                    labelWrap
                    wrapperCol={{flex: 1}}
                    colon={false}
                    style={{maxWidth: 800, margin: '0 auto', marginTop: '10px'}}
                    initialValues={{
                        machine: controlData.machine?.name,
                        default: controlData.defaults?.name,
                        controller: controlData.userControl?.firstname + ' ' + controlData.userControl?.lastname,
                        description: controlData?.descriptionResolve,
                    }}
                    onFinish={onFinish}
                    onFinishFailed={onFinishFailed}
                    autoComplete="off"
                >
                    <Form.Item
                        label="machine"
                        name="machine"
                        >
                        <Input readOnly/>
                    </Form.Item>

                    <Form.Item
                        label="Défault"
                        name="default"
                    >
                        <Input readOnly/>
                    </Form.Item>
            
                    <Form.Item
                        label="Contrôleur"
                        name="controller"
                    >
                        <Input  readOnly/>
                    </Form.Item>
                
                    {controlData?.descriptionResolve !== null && (
                        <Form.Item
                            label="Description"
                            name="description"
                        >
                            <TextArea rows={5} readOnly />
                        </Form.Item>
                    )}

                    <Form.Item 
                        label="Description" 
                        name="descriptionResolve"
                        rules={[{required: true , message: 'Champ obligatoire'}]}
                    >
                        <TextArea 
                            rows={5} 
                            showCount
                            maxLength={200}
                        />
                    </Form.Item>

                    <div className="flex gap-40 justify-center ml-20">

                        <Form.Item>
                            <CustomSubmitButton
                                buttonText="Valider"
                                buttonType="submit"
                                onSubmit={handleValidateButtonClick}
                                loading={loadingSubmit}
                            />  
                        </Form.Item>

                        <Form.Item>
                            <CustomSubmitButton
                                buttonText="Résoudre"
                                buttonType="submit"
                                onSubmit={handleResolveButtonClick}
                                loading={loadingSubmit}
                            />  
                        </Form.Item>
                    </div>
                </Form>
            </div>
            <LoadingSpinner spinning={spinning} />
        </>
    );
}