"use client";

import React, { useEffect, useState } from 'react';
import Loading from '@/components/shared/ComtomLoading';
import { getAteliersCheklists } from '@/modules/atelier/atelier.module';
import { CustomErrorModal } from '@/components/shared/CustomErrorModal';
import { useRouter } from 'next/navigation';
import { Form, Input, Row, Col, Checkbox } from 'antd';
import CustomSubmitButton from '@/components/shared/CustomSubmitButton';
import { useLoading, LoadingSpinner } from '@/components/shared/CustomSubmitLoading';
import CustomNotification from '@/components/shared/CustomNotification';
import { CreateAtelier } from '@/modules/atelier/atelier.module';


/**
 * Composant qui permet de créer un tour atelier effectuer par un opérateur
 * Il utilise les hooks d'état pour stocker les informations ainsi que l'état actif de l'onglet et l'état de chargement.
 */
export default function AtelierCreate(){
    
    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const [loadingSubmit, setLoadingSubmit] = useState(false);
    const [checklists, setChecklist] = useState([]);
    const {spinning, showLoader} = useLoading();
    const {TextArea } = Input;

    

    // Fonction pour récupérer les différentes données à afficher
    useEffect(() => {
        const fetchChecklist = async () => {
            setLoading(true);
            try {
                const response = await getAteliersCheklists();
                setChecklist(response.data);
                setLoading(false);
                
            } catch (error) {
                CustomErrorModal({
                    content: `Lors de la récupération de la liste pour effectuer un tour d'atelier`,
                    router: router,
                })
            }
        };  
        fetchChecklist();
    }, [router]);

    


    /**
     * Quand tous les champs sont remplis
     * @param {*} values contenu du formulaire
    */
    const onFinish = (values) => {
        setLoadingSubmit(true);
        const questionsWithAnswers = {};
        checklists.forEach((question) => {
            questionsWithAnswers[question.id] = values[question.id] || false;
        });
        questionsWithAnswers.description = values.description || "";
        handleFormSubmit(questionsWithAnswers);
    };


    /**
     * Méthode pour envoyer le contenu du formulaire au back afin de faire l'insertion
     * @param {value} contenu du formulaire 
     */
    const handleFormSubmit = async(values) => {
        try {
            await showLoader(values, () => CreateAtelier({ data: values }));
            router.push('/home');
            CustomNotification({ type: 'success', message: 'Tour atelier', description: 'La création a été effectuée avec succès.' });

        } catch (error) {
            CustomErrorModal({
                content: `Lors de la création d'un tour d'atelier`,
                router: router,
            })
        }
    };


    return loading ? <Loading /> : (
        <>
            <h1 className='text-center'>Tour atelier </h1>
            <div className="mx-auto p-4 mt-10 bg-gray-200 rounded-lg shadow-md">
                <Form
                    className='grid mx-auto max-w-screen-md gap-4'
                    name="wrap"
                    labelCol={{flex: '100px'}}
                    labelAlign="left"
                    labelWrap
                    wrapperCol={{flex: 1}}
                    colon={false}
                    onFinish={onFinish}
                >
                    {checklists.map((checklist, index) => (
                        <Form.Item key={index} className="rounded-md shadow-sm">
                            <Row align="middle" className="bg-white p-2 rounded-md">
                                <Col span={12}>
                                    <span className="whitespace-nowrap text-gray-700">{checklist.description}</span>
                                </Col>
                                <Col span={4} className='ml-60'>
                                    <Form.Item
                                        name={checklist.id}
                                        valuePropName="checked"
                                        noStyle
                                    >
                                        <Checkbox />
                                    </Form.Item>
                                </Col>
                            </Row>
                        </Form.Item>
                    ))}

                    <Form.Item name="description" className="rounded-md shadow-sm">
                        <TextArea 
                            placeholder='Description ici ...'
                            name='inputDescription'
                            rows={6} 
                            showCount
                            maxLength={250}
                            style={{
                                width: '100%',
                                resize: 'none',
                            }}
                            className="w-full p-2 rounded-md"
                        />
                    </Form.Item>

                    <Form.Item>
                        <CustomSubmitButton
                            buttonText="Valider"
                            buttonType="submit"
                            loading={loadingSubmit}
                        />  
                    </Form.Item>
                </Form>
            </div>
            <LoadingSpinner spinning={spinning} />
        </>
    );
}