import { useEffect, useState } from 'react';
import { Form, Input, Radio, Select } from 'antd';
import { useRouter } from 'next/navigation';
import { CustomErrorModal } from '@/components/shared/CustomErrorModal';
import { getMachines } from '@/modules/machines/machines';
import { getTeams } from '@/modules/team/team.module';
import { getLeakageChecklist, getLeakageById } from '@/modules/leakage/leakage.module';
import Loading from '@/components/shared/ComtomLoading';
import CustomSubmitButton from '../shared/CustomSubmitButton';
import ChecklistForm from '../checklist/ChecklistForm';


/**
 * Composant permet de créer le formulaire pour une fuite 
 * @returns 
 */
export default function LeakageForm({onFormSubmit, Id , isUpdate}){

    // Les différents Hooks pour stocker les états utilisés dans le composant
    const {Option } = Select;
    const {TextArea } = Input;
    const router = useRouter();
    const [machines, setMachines] = useState([]);
    const [teams, setTeams] = useState([]);
    const [checklists, setChecklists] = useState([]);
    const [leakage, setLeakage] = useState([]);
    const [loading, setLoading] = useState(false);
    const [loadingSubmit, setLoadingSubmit] = useState(false);
    
    const [selectedStatuses, setSelectedStatuses] = useState({});

    //méthode pour récupérer la liste des machines, équipes
    useEffect(() => {
        setLoading(true);
        const fetch = async () => {
            try {
                const [responseMachine, responseTeam, responseChecklist] = await Promise.all([
                    getMachines(),
                    getTeams(), 
                    getLeakageChecklist()
                ]);
    
                setMachines(responseMachine.data);
                setTeams(responseTeam.data);
                setChecklists(responseChecklist.data)

                // Vérifier si on est sur une modification
                if (isUpdate) {
                    const responseLeakage = await getLeakageById(Id);
                    setLeakage(responseLeakage.data);
                }
                setLoading(false);
            } catch (error) {
                CustomErrorModal({
                    content: `Lors de la récupération des données pour créer / modifier une fuite`,
                    router: router,
                })
            }
        };

        fetch();
    }, [Id, isUpdate, router]);

    // Les données a afficher dans le tableau 
    const dataSource = checklists.map((checklist) => ({ ...checklist, key: checklist.id }));

     // Les colonnes a afficher dans le tableau
    const columns = [
        {
            title: 'Points à vérifier',
            dataIndex: 'description',
            with:'70'
        },
        {
            title: 'Statut',
            align: 'center',
            with:'30',
            render: (record) => (
                <Radio.Group
                    name='radio'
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

    // cocher par défaut les statuts qui ont des réponses
    useEffect(() => {
        const initialSelectedStatuses = {};
        checklists.forEach((checklist) => {
            const answeredQuestion = leakage.leakageResponseItem?.find(item => item.question === checklist.description);

            // Si le statut est 'OK' ou 'NOK', le cocher par défaut
            if (answeredQuestion) {
                initialSelectedStatuses[checklist.id] = answeredQuestion.response;
            } 
        });
        
        // Mettre à jour l'état sélectionné
        setSelectedStatuses(initialSelectedStatuses);
    }, [checklists, leakage]);

    /**
     * Quand tous les champs sont remplis
     * @param {*} dataForm contenu du formulaire
    */
    const onFinish = (dataForm) => {
        setLoadingSubmit(true);
        const isFinish = Object.keys(selectedStatuses).length === dataSource.length;
        const values = {
            ...dataForm,
            ...selectedStatuses,
            isFinish
        };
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
                <h1 className='ml-32 mb-10'>
                    {isUpdate ? "Modification / Validation Fuite" : "Déclaration d'une fuite"}
                </h1>
                <Form 
                    name="wrap"
                    labelCol={{flex: '110px'}}
                    labelAlign="left"
                    labelWrap
                    wrapperCol={{flex: 1}}
                    colon={false}
                    style={{maxWidth: 800, margin: '0 auto', marginTop: '10px'}}
                    initialValues={
                        isUpdate 
                        ? {
                            machine: leakage.machine?.id,
                            team: leakage.team?.id,
                            description: leakage.description,
                          }
                        : {}
                    }
                    
                    onFinish={onFinish}
                    onFinishFailed={onFinishFailed}
                    autoComplete="off"
                >
                    <Form.Item name="machine" label="Machine" rules={[
                        { required: true, message: 'Champ obligatoire' }]}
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
                                                    
                    
                    <Form.Item name="team" label="Equipe" 
                        rules={[{ required: true, message: 'Champ obligatoire' }]}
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
                    
                    <Form.Item label="Description" name="description"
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
        </>

    );
}