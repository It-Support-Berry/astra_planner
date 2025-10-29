import React, { useEffect, useState, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import Loading from '@/components/shared/ComtomLoading';
import { getChecklist } from '@/modules/checklist/checklist.module';
import { CustomErrorModal } from '@/components/shared/CustomErrorModal';
import { getPlanningById } from '@/modules/planning/planning.module';
import { useSearchParams } from 'next/navigation';
import { Form, Input, Radio } from 'antd';
import ChecklistForm from '@/components/checklist/ChecklistForm';
import CustomSubmitButton from '../shared/CustomSubmitButton';


/**
 * Composant utiliser pour la création et validation d'une checklist
 * @returns 
 */
export default function PlanningChecklist({ onSubmit, Id }){

    const router = useRouter();
    const [selectedStatuses, setSelectedStatuses] = useState({});
    const searchParams = useSearchParams();
    const [loading, setLoading] = useState(false);
    const [planning, setPlanning] = useState([]);
    const [checklists, setChecklist] = useState([]);
    const [pageTitle, setPageTitle] = useState('');
    const [title, setTitle] = useState('');
    const labelNumber = title === 'moule' ? 'N° Moule' : 'N° Article';
    const [loadingSubmit, setLoadingSubmit] = useState(false);
    

    // Récupérer la checklist pour les changement de couleur 
    const fetchChecklistColorChange = async () => {
        return await getChecklist('checklist-color-change');
    };


    // Récupérer la checklist pour les AS04
    const fetchChecklistAS04 = async () => {
        return await getChecklist('checklist-AS04');
    };


     // Récupérer la checklist pour les AS07
    const fetchChecklistAS07 = async () => {
        return await getChecklist('checklist-AS07');
    };

    // Récupérer la checklist pour les AS21
    const fetchChecklistAS21 = async () => {
        return await getChecklist('checklist-AS21');
    };

    // Récupérer la checklist pour les AS21
    const fetchChecklistMouldAssembly = async () => {
        return await getChecklist('checklist-mould-assembly');
    };


    // Pour récupérer le titre de la page
    const typeHandlers = useCallback(() => ({
        'Changement_couleur_AS04': {
            pageTitle: 'Démarrage-Assemblage AS04',
            checklistFetcher: fetchChecklistAS04,
        },
        'Changement_couleur_AS07': {
            pageTitle: 'Démarrage-Assemblage AS07',
            checklistFetcher: fetchChecklistAS07,
        },
        'Changement_couleur_AS21': {
            pageTitle: 'Démarrage-Assemblage AS21',
            checklistFetcher: fetchChecklistAS21,
        },
        'Changement de Couleur': {
            pageTitle: 'Chgt d\'OF et couleur / chgt d\'Of et de version ',
            checklistFetcher: fetchChecklistColorChange,
        },
        'Changement de Moule   5 Moulées avec le moule obligatoire': {
            pageTitle: 'Montage de Moule',
            title: 'moule',
            checklistFetcher: fetchChecklistMouldAssembly,
        }
    }), []);
    
    

    // Faire les requetes pour récupérer la planification et la checklist
    useEffect(() => {
        const fetchChecklist = async () => {
            setLoading(true);
            try {
                const type = searchParams.get('type');
                const planningData = await getPlanningById(Id);
                setPlanning(planningData.data);
        
                const handlers = typeHandlers(); 
                const handler = handlers[type];
                if (!handler) throw new Error(`Type ${type} not handled`);
        
                setPageTitle(handler.pageTitle);
                setTitle(handler.title);
                const response = await handler.checklistFetcher();
                setChecklist(response.data);
        
                setLoading(false);
        
            } catch (error) {
                CustomErrorModal({
                    content: `Lors de la récupération pour la création d'une checklist`,
                    router: router,
                });
            }
        };
        
        fetchChecklist();
    }, [Id, router, searchParams, typeHandlers]);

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
                    <Radio value="OK" name> OK </Radio>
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
            const answeredQuestion = planning.planningResponseItem?.find(item => item.question === checklist.description);

            // Si le statut est 'OK' ou 'NOK', le cocher par défaut
            if (answeredQuestion) {
                initialSelectedStatuses[checklist.id] = answeredQuestion.response;
            } 
        });
        
        // Mettre à jour l'état sélectionné
        setSelectedStatuses(initialSelectedStatuses);
    }, [checklists, planning]);


    // Les données a afficher dans le tableau 
    const dataSource = checklists.map((checklist) => ({ ...checklist, key: checklist.id }));

    /**
     * Quand les champs sont remplis
     * @param {*} dataForm contenu du formulaire
    */
    const onFinish = (dataForm) => 
    {
        setLoadingSubmit(true);
        const isFinish = Object.keys(selectedStatuses).length === dataSource.length;
        const values = {
            ...dataForm,
            ...selectedStatuses,
            isFinish,
            planningId: Id
        };
        onSubmit(values);
    };
    
    return loading ? <Loading /> : (
        <>
            <h1 className='ml-32'> {pageTitle}</h1>
          
            <Form
                name="wrap"
                colon={false}
                onFinish={onFinish}
                initialValues={{
                    numberOf: planning?.numberOf,
                    number:planning?.number,
                    cycle:planning?.cycle
                }}
            >
                <Form.Item
                    className='grid mx-auto max-w-screen-md'
                    label="N° OF"
                    name="numberOf"
                    rules={[{required: true , message: 'Champ obligatoire'}]}
                >
                    <Input readOnly/>
                </Form.Item>

                <Form.Item
                    className='grid mx-auto max-w-screen-md'
                    label={labelNumber}
                    name="number"
                    rules={[{required: true , message: 'Champ obligatoire'}]}
                >
                    <Input />
                </Form.Item>

                <Form.Item
                    className='grid mx-auto max-w-screen-md'
                    label="Temps de Cycle"
                    name="cycle"
                    rules={[{ required: title === 'moule', message: 'Champ obligatoire' }]}
                    style={{ display: title === 'moule' ? 'block' : 'none' }}
                >
                    <Input type="number" min={1} step="any"/>
                </Form.Item>

                <ChecklistForm 
                    dataSource={dataSource}
                    columns={columns}
                />
               
                <Form.Item>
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