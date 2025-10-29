import { CustomErrorModal } from '@/components/shared/CustomErrorModal';
import { getControlById, getControlDefault } from '@/modules/control/control.module';
import { getMachines } from '@/modules/machines/machines';
import { getTeams } from '@/modules/team/team.module';
import Loading from '@/components/shared/ComtomLoading';
import { Form, Input, Radio, Select, Switch } from 'antd';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import CustomSubmitButton from '../shared/CustomSubmitButton';



/**
 * Ce composant permet de créer et de modifier un contrôle
 * Il utilise les hooks d'état pour stocker les informations ainsi que l'état actif de l'onglet et l'état de chargement.
 */
export default function ControlForm({ title, onFormSubmit, Id, isUpdate}){

    // Les différents Hooks pour stocker les états utilisés dans le composant
    const [machines, setMachines] = useState([]);
    const [defaults, setDefaults] = useState([]);
    const [teams, setTeams] = useState([]);
    const [controlData, setControlData] = useState([]);
    const [loading, setLoading] = useState(false);
    const [loadingSubmit, setLoadingSubmit] = useState(false);
    const {Option } = Select;
    const {TextArea } = Input;
    const router = useRouter();


    //méthode pour récupérer la liste des machines, motifs, équipes et le contrôle s'il s'agit une modification
    useEffect(() => {
        setLoading(true);
        const fetchControl = async () => {
            try {
                const [responseMachine, responseDefault, responseTeam] = await Promise.all([
                    getMachines(),
                    getControlDefault(),
                    getTeams()
                ]);
    
                setMachines(responseMachine.data);
                setDefaults(responseDefault.data);
                setTeams(responseTeam.data);

                // Vérifier si on est sur une modification
                if (isUpdate) {
                    const responseControl = await getControlById(Id);
                    setControlData(responseControl.data);
                }
                setLoading(false);
            } catch (error) {
                CustomErrorModal({
                    content: `Lors de la récupération des données pour créer / modifier un contrôle`,
                    router: router,
                })
            }
        };

        fetchControl();
    }, [Id, isUpdate, router]);


    /**
     * Quand tous les champs sont remplis
     * @param {*} values contenu du formulaire
    */
    const onFinish = (values) => {
        setLoadingSubmit(true)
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
            <div className="mx-auto w-150 p-4 "> 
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
                        ? 
                        {
                            machine: controlData.machine?.id,
                            tint: controlData.tint,
                            article: controlData.article,
                            mold: controlData.mold,
                            number_turn: controlData.numberTurn,
                            default: controlData.defaults?.id,
                            team: controlData.team?.id,
                            status:controlData.status,
                            stoped: controlData.stoped, 
                            description: controlData.description,
                        }
                        : { status: 'Dérogé', stoped: false }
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
                    
                    <Form.Item
                        label="Teinte"
                        name="tint"
                        rules={[{required: true , message: 'Champ obligatoire'}]}
                    >
                        <Input maxLength="3"/>
                    </Form.Item>
                
                    <Form.Item
                        label="Article"
                        name="article"
                        rules={[{required: true , message: 'Champ obligatoire'}]}
                    >
                        <Input  maxLength="4"/>
                    </Form.Item>
                    
                    <Form.Item
                        label="Moule"
                        name="mold"
                        rules={[{required: true , message: 'Champ obligatoire'}]}
                    >
                        <Input />
                    </Form.Item>
                
                    <Form.Item name="number_turn" label="Nbre_Tour" rules={[
                        { required: true, message: 'Champ obligatoire' }]}
                    >
                        <Select placeholder="Sélectionner le nombre de tour">
                            <Option value="1er">1er</Option>
                            <Option value="2ème">2ème</Option>
                            <Option value="3ème">3ème</Option>
                            <Option value="4ème">4ème</Option>
                            <Option value="Laboratoire"> Laboratoire</Option>
                        </Select>
                    </Form.Item>
                    
                    <Form.Item name="default" label="Défaut" rules={[
                        { required: true, message: 'Champ obligatoire' }]}
                    >
                        <Select
                            placeholder="Sélectionner un défaut "
                        >
                            {defaults.map((defaultControl) => (
                                <Option key={defaultControl.id} value={defaultControl.id}>
                                    {defaultControl.name}
                                </Option>
                            ))}
                        </Select>
                    </Form.Item>
                    
                    <Form.Item name="team" label="Equipe" rules={[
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
                    
                    <Form.Item label="Description" name="description">
                        <TextArea 
                            rows={5} 
                            name='inputDescription'
                            showCount
                            maxLength={250}
                        />
                    </Form.Item>
                
                    <Form.Item name="status"
                        rules={[{ required: true, message: 'Champ obligatoire' }]}
                    >
                        <Radio.Group className="whitespace-nowrap gap-10">
                            <Radio value="Dérogé" className="mr-20"> Dérogé </Radio>
                            <Radio value="Ecarté" className="mr-20 ml-20"> Ecarté </Radio>
                            <Radio value="Information qualité"  className="ml-16" > Information qualité </Radio>
                        </Radio.Group>
                    </Form.Item>
                    
                    <Form.Item label="Arrêter la machine" name="stoped" valuePropName="checked" className="whitespace-nowrap">
                        <Switch 
                            className="bg-blue-300 ml-5"
                            checkedChildren="Oui" unCheckedChildren="Non" defaultChecked={false}
                        />
                    </Form.Item>

                    <Form.Item className='ml-32'>
                        <CustomSubmitButton
                            buttonText="Valider"
                            buttonType="submit"
                            loading={loadingSubmit}
                        />  
                    </Form.Item>
                </Form>
            </div>
        </>
    );
}