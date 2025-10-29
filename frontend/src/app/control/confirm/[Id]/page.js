'use client';

import React, { useCallback, useEffect, useState } from 'react';
import { Form, Input } from 'antd';
import { useRouter } from 'next/navigation';
import { CustomErrorModal } from '@/components/shared/CustomErrorModal';
import CustomNotification from '@/components/shared/CustomNotification';
import CustomSubmitButton from '@/components/shared/CustomSubmitButton';
import { LoadingSpinner, useLoading } from '@/components/shared/CustomSubmitLoading';
import { confirmControlValidate, getControlById } from '@/modules/control/control.module';
import Loading from '@/components/shared/ComtomLoading';



// Composant qui permet de confirmer la validation d'un controle 
export default function ConfirmControl({params : {Id} }){

    // Les différents Hooks pour stocker les états utilisés dans le composant
    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const [loadingSubmit, setLoadingSubmit] = useState(false);
    const [controlData, setControlData] = useState([]);
    const {spinning, showLoader} = useLoading();
    const {TextArea } = Input;

     
    //Méthode pour récupérer les détails d'un controle à partir de son ID
    useEffect(() => {
        const fetchControl = async () => {
            setLoading(true);
            try {
                const responseControl = await getControlById(Id);
                setControlData(responseControl.data);
          
                setLoading(false);
            } catch (error) {
                CustomErrorModal({
                    content: `Lors de la récupération des données pour confirmer la validation du contrôle`,
                    router: router
                })
            }
        };
        fetchControl();
    }, [Id, router]);

    /**
     * Méthode pour confirmer la validation
     * @param {values} contenu du formulaire 
     */
    const handleFormSubmit = useCallback(async() => {
        setLoadingSubmit(true);
        try {
            await showLoader(null, () => confirmControlValidate(Id));
            router.push('/home');
            CustomNotification({ type: 'success', message: 'Contrôle', description: 'La validation a été confirmée avec succès.' });
            
        } catch (error) {
            CustomErrorModal({
                content: `Lors de la confirmation du contrôle`,
                router: router
            })
        }
    }, [showLoader, Id, router]);
    

    return loading ? <Loading /> : (
        <>
           
            <h1 className='ml-32'>Confirmer la validation du contrôle</h1>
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
                        default: controlData.default?.name,
                        leader : controlData.userResolve?.firstname + ' ' + controlData.userResolve?.lastname,
                        description: controlData.descriptionResolve,
                    }}
                >
                <Form.Item
                        label="machine"
                        name="machine"
                    >
                        <Input  readOnly />
                    </Form.Item>

                    <Form.Item
                        label="Défaut"
                        name="default"
                    >
                        <Input readOnly/>
                    </Form.Item>

                    <Form.Item
                        label="Chef d'équipe"
                        name="leader"
                    >
                        <Input  readOnly/>
                    </Form.Item>
                    
                    <Form.Item 
                        label="Les actions" 
                        name="description"
                    >
                        <TextArea rows={8} readOnly />
                    </Form.Item>

                    <Form.Item className='ml-20'>
                        <CustomSubmitButton
                            buttonText="Valider"
                            buttonType="submit"
                            onSubmit={handleFormSubmit}
                            loading={loadingSubmit}
                        />  
                    </Form.Item>
                                                
                </Form>
            </div>
            <LoadingSpinner spinning={spinning} />
        </>
    );
}