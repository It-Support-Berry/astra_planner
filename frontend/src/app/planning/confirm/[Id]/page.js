"use client";

import React, { useEffect, useState } from 'react';
import { Form, Input, Radio } from 'antd';
import Loading from '@/components/shared/ComtomLoading';
import { getPlanningById } from '@/modules/planning/planning.module';
import { getChecklist } from '@/modules/checklist/checklist.module';
import { useRouter } from 'next/navigation';
import CustomSubmitButton from '@/components/shared/CustomSubmitButton';
import { CustomErrorModal } from '@/components/shared/CustomErrorModal';
import ChecklistForm from '@/components/checklist/ChecklistForm';
import CustomNotification from '@/components/shared/CustomNotification';
import { confirmPlanningChecklist } from '@/modules/checklist/checklist.module';
import { LoadingSpinner, useLoading } from '@/components/shared/CustomSubmitLoading';


// Composant pour confirmer la validation d'une checklist 
export default function PlanningToConfirm( {params : {Id}} ){
    
    const [planningData, setPlaniningData] = useState([]);
    const [loading, setLoading] = useState(false);
    const [loadingSubmit, setLoadingSubmit] = useState(false);
    const [checklists, setChecklist] = useState([]);
    const [selectedStatuses, setSelectedStatuses] = useState({});
    const {TextArea } = Input;
    const {spinning, showLoader} = useLoading();
    const router = useRouter();

    //méthode pour récupérer la liste des machines, motifs, équipes
    useEffect(() => {
        setLoading(true);
        const fetchPlanning = async () => {
            try {
                const [responseplanning, responseChecklist] = await Promise.all([
                    getPlanningById(Id),
                    getChecklist('checklist-to-confirm-planning')
                ]);

                setPlaniningData(responseplanning.data);
                setChecklist(responseChecklist.data);
                
                setLoading(false);
            } catch (error) {
                CustomErrorModal({
                    content: `Lors de la récupération des données pour la planification à cdonfirmer`,
                    router: router,
                })
            }
        };
        fetchPlanning();
    }, [Id, router]);

    // Les colonnes a afficher dans le tableau
    const columns = [
        {
            title: 'Points à vérifier',
            dataIndex: 'description',
            width: 90,
        },
        {
            title: 'Statut',
            align: 'center',
            width: 10,
            render: (record) => (
                <Radio.Group
                    className="whitespace-nowrap ml-16"
                    onChange={(e) => handleRadioChange(record, e)}
                    value={selectedStatuses[record.key]}
                >
                    <Radio value="OK"> OK </Radio>
                    <Radio value="NOK"> NOK </Radio>
                </Radio.Group>
            ),
        },
    ];

    //Récupérer les changement lors qu'on clique sur un élément du tableau 
    const handleRadioChange = (record, e) => {
        setSelectedStatuses(prev => ({
            ...prev,
            [record.key]: e.target.value,
        }));
    };

    // Les données a afficher dans le tableau 
    const dataSource = checklists.map((checklist) => ({ ...checklist, key: checklist.id }));


    /**
     * Quand les champs sont remplis
     * @param {*} dataForm contenu du formulaire
    */
    const onFinish = (dataForm) => {
        setLoadingSubmit(true);
        const values = { ...dataForm };
        Object.entries(selectedStatuses).forEach(([key, value]) => {
            values[`${key}`] = value;
        });
        
        const planningId = Id;
        values.planningId = planningId;
        handleFormSubmit(values);
    };


    // Soumettre le formulaire avec les données
    const handleFormSubmit = async(values) => {
        try {
            await showLoader(values, () => confirmPlanningChecklist({ data: values }));
            router.push('/home');
            CustomNotification({ type: 'success', message: 'Checklist', description: 'La validation a été effectuée avec succès.' });

        } catch (error) {
            CustomErrorModal({
                content: `Lors de la récupération des données pour la planification`,
                router: router,
            })
        }
    };


    //Dans champs invalides sur le formulaire
    const onFinishFailed = (errorInfo) => {
        console.log('Failed:', errorInfo);
    };

    
    return loading ? <Loading /> : (
        <>
            <h1 className='ml-32'>Validation Checklist</h1>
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
                    machine: planningData.machine ? planningData.machine.map(machine => machine.name) : [],
                    team: planningData.team?.name,
                    planningPurpose: planningData.planningPurpose?.description,
                }}
            >
                <Form.Item name="machine" label="Machine(s)" >
                    <Input readOnly/>
                </Form.Item>

                <Form.Item name="team" label="Equipe" >
                    <Input readOnly/>
                </Form.Item>

                <Form.Item name="planningPurpose" label="Motif" >
                   <Input readOnly/>
                </Form.Item>

                <Form.Item 
                    label="Description" 
                    name="validationDescription"
                    rules={[{ required: true, message: 'Champ obligatoire' }]}
                >
                    <TextArea 
                        rows={5} 
                        name='inputDescription'
                        showCount
                        maxLength={250}
                        />
                </Form.Item>

                <ChecklistForm 
                    columns={columns}
                    dataSource={dataSource}
                />

                <Form.Item className='ml-32'>
                    <CustomSubmitButton
                        buttonText="Valider"
                        buttonType="submit"
                        loading={loadingSubmit}
                    />  
                </Form.Item>
            </Form>
            <LoadingSpinner spinning={spinning} />
        </>
    );
}