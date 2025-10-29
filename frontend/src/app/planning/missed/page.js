"use client";

import React, { useEffect, useState } from 'react';
import { getMachines } from '@/modules/machines/machines';
import { getChecklist, createPlanningChecklist} from '@/modules/checklist/checklist.module';
import { getTeams } from '@/modules/team/team.module';
import { Form, Input, Select, Radio, message} from 'antd';
import Loading from '@/components/shared/ComtomLoading';
import CustomSubmitButton from '@/components/shared/CustomSubmitButton';
import ChecklistForm from '@/components/checklist/ChecklistForm';
import CustomNotification from '@/components/shared/CustomNotification';
import { LoadingSpinner, useLoading } from '@/components/shared/CustomSubmitLoading';
import { CustomErrorModal } from '@/components/shared/CustomErrorModal';
import { useRouter } from 'next/navigation';

// Ce omposant est utiliser pour créer une checklist avec les informations nécessaires pour les planifications oubliées
export default function PlanningMissed(){

    const [machines, setMachines] = useState([]);
    const [teams, setTeams] = useState([]);
    const [checklists, setChecklist] = useState([]);
    const [selectedStatuses, setSelectedStatuses] = useState({});
    const [loading, setLoading] = useState(false);
    const [loadingSubmit, setLoadingSubmit] = useState(false);
    const {Option } = Select;
    const {TextArea } = Input;
    const router = useRouter();
    const {spinning, showLoader} = useLoading();
    const [messageApi, contextHolder] = message.useMessage();

    //Requete pour récupérer la liste des machines et la checklist
    useEffect(() => {
        setLoading(true);
        const fetch = async () => {
            try {
                const [responseMachine, responseTeam, responseChecklist] = await Promise.all([
                    getMachines(),
                    getTeams(),
                    getChecklist('checklist-color-change')
                ]);

                setMachines(responseMachine.data);
                setTeams(responseTeam.data);
                setChecklist(responseChecklist.data);
                
                setLoading(false);
            } catch (error) {
                CustomErrorModal({
                    content: `Lors de la récupération des données pour la planification oubliée`,
                    router: router,
                })
            }
        };

        fetch();
    }, [router]);


    //Récupérer les changement lors qu'on clique sur un élément du tableau 
    const handleRadioChange = (record, e) => {
        setSelectedStatuses(prev => ({
            ...prev,
            [record.key]: e.target.value,
        }));
    };

    // Les colonnes a afficher dans le tableau
    const columns = [
        {
            title: 'Points à vérifier',
            dataIndex: 'description',
        },
        {
            title: 'Statut',
            align: 'center',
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

    // Les données a afficher dans le tableau 
    const dataSource = checklists.map((checklist) => ({ ...checklist, key: checklist.id }));

    /**
     * Quand on soumet le formulaire, on vérifie si tous les champs sont remplis
     * @param {*} dataForm contenu du formulaire
    */
    const onFinish = (dataForm) => {
        setLoadingSubmit(true);
        const isFinish = Object.keys(selectedStatuses).length === dataSource.length;

        if (!isFinish) {
            error();
            setLoadingSubmit(false);
        }
        else{
            const values = {
                ...dataForm,
                ...selectedStatuses,
                isFinish,
                type: 'missed'
            };
            handleFormSubmit(values);
        }
    };

    // Afficher un message d'erreur si tous les champs ne sont remplis
    const error = () => {
        messageApi.open({
            type: 'error',
            content: 'Tous les champs doivent être remplis',
        });
    };


    // Traitement du formulaire lorqu'il est soumis
    const handleFormSubmit = async(values) => {
        try {
            await showLoader(values, () => createPlanningChecklist({ data: values }));
            router.push('/home');
            CustomNotification({ type: 'success', message: 'Planification oubliée', description: 'La création a été effectuée avec succès.' });

        } catch (error) {
            CustomErrorModal({
                content: `Lors de la validation de la planification oubliée`,
                router: router,
            })
        }
    };


    return loading ? <Loading /> : (
        <>
            <h1 className='ml-32'>Chgt d'OF et couleur / chgt d'Of et de version </h1>
            <Form 
                name="wrap"
                colon={false}
                autoComplete="off"
                onFinish={onFinish}
            >
                <Form.Item name="machine" label="Machine" rules={[
                    { required: true, message: 'Champ obligatoire' }]}
                    className='grid mx-auto max-w-screen-md'
                >
                    <Select
                        placeholder="Sélectionner une machine "
                        showSearch
                        filterOption={(input, option) =>
                            option.children.toLowerCase().indexOf(input.toLowerCase()) >= 0
                        }
                    >
                        {machines.map((machine) => (
                            <Option key={machine.id} value={machine.id}>
                                {machine.name}
                            </Option>
                        ))}
                    </Select>
                </Form.Item>

                <Form.Item
                    className='grid mx-auto max-w-screen-md'
                    name="team" label="Equipe" 
                    rules={[
                    { required: true, message: 'Champ obligatoire' }]}
                >
                    <Select
                        placeholder="Sélectionner une équipe "
                    >
                        {teams.map((team) => (
                            <Option key={team.id} value={team.id}>
                                {team.name}
                            </Option>
                        ))}
                    </Select>
                </Form.Item>
                
                <Form.Item
                    className='grid mx-auto max-w-screen-md'
                    label="N° OF"
                    name="numberOf"
                    rules={[{required: true , message: 'Champ obligatoire'}]}
                >
                    <Input />
                </Form.Item>
                        
                <Form.Item
                    className='grid mx-auto max-w-screen-md'
                    label="N° Article"
                    name="number"
                    rules={[{required: true , message: 'Champ obligatoire'}]}
                >
                    <Input />
                </Form.Item>

                <Form.Item 
                    className='grid mx-auto max-w-screen-md'
                    label="Description" 
                    name="descriptionPlanning"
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
                    dataSource={dataSource}
                    columns={columns}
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
            {contextHolder}
        </>
    );
}