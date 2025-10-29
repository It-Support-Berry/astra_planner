import { findControlDataForPdfDownload } from '@/modules/control/control.module';
import { findDysfunctionDataForPdfDownload } from '@/modules/dysfunction/dysfunction.module';
import { Button, Form, Input, Modal } from 'antd';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { CustomErrorModal } from './CustomErrorModal';
import { GeneratePDFFilter } from './CustomGeneratePdf';

// Les colonnes communes : 
const commonColumns = {
    machine: { title: 'Machine', dataIndex: 'machine' },
    team: { title: 'Équipe', dataIndex: 'team' },
    createdAt: { title: 'Date de création', dataIndex: 'createdAt' },
    updatedAt: { title: 'Date de validation', dataIndex: 'updatedAt' },
    defaults: { title: 'Défaut', dataIndex: 'defaults' },
    solution: { title: 'Solution', dataIndex: 'solution' },
    dysfunctionDefaults: { title: 'Motif', dataIndex: 'dysfunctionDefaults'},
    article: { title: 'Article', dataIndex: 'article' },
    description: { title: 'Description', dataIndex: 'description' },
    mold: { title: 'Moule', dataIndex: 'mold' },
    tint: { title: 'Teinte', dataIndex: 'tint' }
};



// Colonne pour les aléas qui sont su la page d'accuei (En cours)
const columnsDysfunctionInProgress = [
    commonColumns.machine,
    commonColumns.dysfunctionDefaults,
    commonColumns.defaults,
    commonColumns.createdAt,
    commonColumns.team
];

// Colonne pour les aléas qui sont sur la page d'accuei (En cours)
const columnsDysfunctionValidated = [
    commonColumns.machine,
    commonColumns.dysfunctionDefaults,
    commonColumns.defaults,
    commonColumns.solution,
    commonColumns.updatedAt,
    commonColumns.team
];

//Colonnes pour les controles en cours d'utilisation
const columnsControlInProgress = [
    commonColumns.machine,
    commonColumns.article,
    commonColumns.defaults,
    commonColumns.description,
    commonColumns.team,
    commonColumns.createdAt
];

//Colonnes pour les controles en cours d'utilisation
const columnsControlValidated = [
    commonColumns.machine,
    commonColumns.mold,
    commonColumns.tint,
    commonColumns.article,
    commonColumns.team,
    commonColumns.updatedAt
];

// Le tableau qui contient les données à afficher sur le pdf téléchargé
const prepareTables = (dysfunctionData, controlData, numberOfDays) => {
    return [
        {
            title: `Les aléas en cours ${numberOfDays} jour(s)`,
            columns: columnsDysfunctionInProgress,
            data: dysfunctionData.dysfunctionInProgress
        },
        {
            title: `Les aléas validés sur ${numberOfDays} jour(s)`,
            columns: columnsDysfunctionValidated,
            data: dysfunctionData.dysfunctionValidated
        },
        {
            title: `Les contrôles en cours ${numberOfDays} jour(s)`,
            columns: columnsControlInProgress,
            data: controlData.controlInProgress
        },
        {
            title: `Les contrôles validés sur ${numberOfDays} jour(s)`,
            columns: columnsControlValidated,
            data: controlData.controlValidated
        },
    ];
};


export default function ReportPdf ({ isModalOpen, handleCancel }){

    const [formValues, setFormValues] = useState(null);
    const [loading, setLoading] = useState(false);
    const router = useRouter();


    // récupérer la liste des machines et des équipes
    useEffect(() => {
        if (formValues !== null) {
            const fetch = async () => {
                try {
                    setLoading(true);
                    const [responseDysfonction, responseControl] = await Promise.all([
                        findDysfunctionDataForPdfDownload({ data: formValues }),
                        findControlDataForPdfDownload({ data: formValues })
                    ]);

                    const pdfTables = prepareTables(responseDysfonction,responseControl, formValues.numberOfDays);
                    GeneratePDFFilter(pdfTables, 'interventions.pdf', 'filter');

                    setLoading(false);
                    handleCancel();
                    window.location.reload();

                } catch (error) {
                    CustomErrorModal({
                        content: `Lors du téléchargement des données`,
                        router: router,
                    });
                }
            };
            fetch();
        }
    }, [formValues, router, handleCancel]);


    const onFinish = (values) => {
        setFormValues(values);
    };

    
    return (
        <Modal 
            title={<div className="mt-4 mb-8">Obtenir le pdf des intervantions selon le nombre de jour</div>}
            open={isModalOpen}
            onCancel={handleCancel}
            footer={null}
        >
            <Form
                onFinish={onFinish}
                autoComplete="off"
            >
                <Form.Item
                    label="Nombre de jour"
                    name="numberOfDays"
                    rules={[{ required: true, message: 'Champ obligatoire' }]}
                >
                    <Input
                        className='ml-1'
                        type='number' 
                        min={1} max={5} 
                    />
                </Form.Item>

                <p className="font-bold mb-5"> Par exemple 1 correspond a 24H et le max est 5 jours</p>

                <Form.Item>
                    <div className="flex justify-end space-x-2">
                        <Button onClick={handleCancel}>
                            Annuler
                        </Button>

                        <Button htmlType="submit" loading={loading}>
                            valider
                        </Button>
                    </div>
                </Form.Item>
            </Form>
        </Modal>
    );
};