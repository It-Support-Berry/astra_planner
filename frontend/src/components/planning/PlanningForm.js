import React, { useEffect, useState, useMemo  } from 'react';
import { DatePicker, Form, Input, Select, Switch } from 'antd';
import locale from 'antd/es/date-picker/locale/fr_FR';
import moment from 'moment';
import { useRouter } from 'next/navigation';
import { CustomErrorModal } from '@/components/shared/CustomErrorModal';
import { getMachines } from '@/modules/machines/machines';
import { getPlanningById, getPlanningPurpose } from '@/modules/planning/planning.module';
import { getTeams } from '@/modules/team/team.module';
import Loading from '@/components/shared/ComtomLoading';
import CustomSubmitButton from '../shared/CustomSubmitButton';


/**
 * Ce composant permet de créer et de modifier une planification
 * Il utilise les hooks d'état pour stocker les informations ainsi que l'état actif de l'onglet et l'état de chargement.
 */
export default function PlanningForm({ title, onFormSubmit, Id, isUpdate, isValidate}){
    // Les différents Hooks pour stocker les états utilisés dans le composant
    const [machines, setMachines] = useState([]);
    const [teams, setTeams] = useState([]);
    const [planningData, setPlaniningData] = useState([]);
    const [planningPurpose, setPlanningPurpose] = useState([]);
    const [loading, setLoading] = useState(false);
    const {Option } = Select;
    const {TextArea } = Input;
    const router = useRouter();
    const [loadingSubmit, setLoadingSubmit] = useState(false);
    

    //méthode pour récupérer la liste des machines, motifs, équipes
    useEffect(() => {
        setLoading(true);
        const fetchPlanning = async () => {
            try {
                const [responseMachine, responseTeam, responsePlanningPurpose] = await Promise.all([
                    getMachines(),
                    getTeams(),
                    getPlanningPurpose()
                ]);
    
                setMachines(responseMachine.data);
                setTeams(responseTeam.data);
                setPlanningPurpose(responsePlanningPurpose.data);

                // Vérifier si on est sur une modification
                if (isUpdate || isValidate) {
                    const responseplanning = await getPlanningById(Id);
                    setPlaniningData(responseplanning.data);
                }
                setLoading(false);

            } catch (error) {
                CustomErrorModal({
                    content: `Lors de la récupération des données pour la planification`,
                    router: router,
                })
            }
        };

        fetchPlanning();
    }, [Id, isUpdate, isValidate, router]);

    /**
     * Quand tous les champs sont remplis
     * @param {*} values contenu du formulaire
    */
    const onFinish = (values) => {
        setLoadingSubmit(true);
        if (Array.isArray(values.machine)) {
            values.machine = values.machine.map(Id => parseInt(Id));
        }
        values.date = values.date.format('YYYY-MM-DD');
        onFormSubmit(values);
    };


    /**
     * Quand le formulaire n'est pas rempli correctement
     * @param {*} errorInfo 
    */
    const onFinishFailed = (errorInfo) => {
        console.log('Failed:', errorInfo);
    };
    

    return loading ? <Loading /> : (
        <>
            <h1 className='ml-32'>{title}</h1>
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
                initialValues={
                    isUpdate || isValidate ? 
                    {
                        machine: planningData.machine ? planningData.machine.map(machine => machine.id.toString()) : [],
                        team: planningData.team?.id,
                        planningPurpose: planningData.planningPurpose?.id,
                        numberOf: planningData.numberOf,
                        date: planningData.date ? moment(planningData.date, 'YYYY-MM-DD') : null,   
                        isUrgent: planningData.isUrgent,
                        description: planningData.descriptionPlanning,
                    }
                    : {}
                }
            >
                <Form.Item 
                        name="machine" 
                        label="Machine(s)" 
                        rules={[{ required: true, message: 'Champ obligatoire' }]}
                    >
                        <Select 
                            mode="tags"
                            placeholder="Sélectionner une machine"
                            showSearch
                            filterOption={(input, option) =>
                                option.children.toLowerCase().indexOf(input.toLowerCase()) >= 0
                            }
                            disabled={isValidate}
                        >
                            {machines.map((machine) => (
                                <Option key={machine.id} value={machine.id.toString()}>
                                    {machine.name}
                                </Option>
                            ))}
                        </Select>
                </Form.Item>

                <Form.Item name="team" label="Equipe" 
                    rules={[{ required: true, message: 'Champ obligatoire' }]}
                >
                    <Select
                        placeholder="Sélectionner une équipe"
                        disabled={isValidate}
                    >
                        {teams.map((team) => (
                            <Option key={team.id} value={team.id}>
                                {team.name}
                            </Option>
                        ))}
                    </Select>
                </Form.Item>

                <Form.Item name="planningPurpose" label="Motif" 
                    rules={[{ required: true, message: 'Champ obligatoire' }]}
                >
                    <Select
                        placeholder="Sélectionner un motif"
                        disabled={isValidate}
                    >
                        {planningPurpose.map((planning) => (
                            <Option key={planning.id} value={planning.id}>
                                {planning.description}
                            </Option>
                        ))}
                    </Select>
                </Form.Item>

                <Form.Item label="Date" name="date"
                    rules={[{ required: true, message: 'Champ obligatoire' }]}
                >
                    <DatePicker
                        locale={locale}
                        placeholder='Sélectionner une date'
                        style={{ width: '100%' }}
                        disabled={isValidate}
                    />
                </Form.Item>

                <Form.Item
                    label="N° OF"
                    name="numberOf"
                >
                    <Input disabled={isValidate}/>
                </Form.Item>

               
                {isValidate ? (
                    <Form.Item
                        label="Commentaire"
                        name="validationDescription"
                        rules={[{ required: true, message: 'Champ obligatoire' }]}
                    >
                        <TextArea
                            rows={6}
                            showCount
                            maxLength={200}
                        />
                    </Form.Item>
                ) : (
                    <>
                        <Form.Item label="Description" name="description">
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
                            />
                        </Form.Item>

                        <Form.Item label="Urgence" name="isUrgent" valuePropName="checked" className="whitespace-nowrap">
                            <Switch 
                                className="bg-blue-300 "
                                checkedChildren="Oui" unCheckedChildren="Non" defaultChecked={false}
                            />
                        </Form.Item>
                    </>
                )}

                <Form.Item className='ml-32'>
                    <CustomSubmitButton
                        buttonText="Valider"
                        buttonType="submit"
                        loading={loadingSubmit}
                    />  
                </Form.Item>
            </Form>
        </>
    );
}