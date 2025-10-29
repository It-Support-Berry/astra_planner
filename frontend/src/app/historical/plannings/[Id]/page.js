"use client";

import React, { useState, useEffect } from 'react';
import Loading from '@/components/shared/ComtomLoading';
import { useRouter } from 'next/navigation'
import { format } from 'date-fns';
import { getPlanningById } from '@/modules/planning/planning.module';
import { CustomErrorModal } from '@/components/shared/CustomErrorModal';
import ChecklistForm from '@/components/checklist/ChecklistForm';
import CustomLink from '@/components/shared/CustomLink';
import { CustomDetailView } from '@/components/shared/CustomDetailView';
import { DownloadDetailPDFButton } from '@/components/shared/CustomGeneratePdf';

// Composant pour afficher les détails d'une planification spécifique à partir de son Id
export default function PlanningDetails( { params : {Id}} ){
    

    const router = useRouter();
    const [planning, setPlanning] = useState({});
    const [loading, setLoading] = useState(false);


    // Fonction pour récupérer les détails de la planification par ID
    useEffect(() => {
        setLoading(true);
        const fetch = async () => {
            try {
                const response = await getPlanningById(Id);
                setPlanning(response.data)
                setLoading(false);
            } catch (error) {
                // Affichage d'un modal d'erreur personnalisé en cas d'échec
                CustomErrorModal({
                    content: `Lors de la récupération des détails de la planification`,
                    router: router,
                })
            }
        };
        fetch();
    }, [Id, router]);

    // Fonction utilitaire pour formater les dates ou renvoyer une valeur par défaut
    const formatOrDefault = (value, formatStr, defaultValue = 'Non spécifié') =>
        value ? format(new Date(value), formatStr) : defaultValue;

    // Déstructuration des propriétés de l'objet planning pour un accès plus facile
    const {
        planningPurpose,
        team,
        date,
        userPlanning,
        descriptionPlanning,
        userValidator,
        updatedAt,
        numberOf,
        planningResponse,
        validationDescription,
    } = planning || {};


    // Liste des données de la planification à afficher dans la carte
    const dataPlanning = [
        // { key: "machine", label: 'Machine(s) ', value: machineNames },
        { key: 'machine', label: 'Machine(s)', value: planning.machine?.map(m => m.name).join(', ')},
        { key: "purpose", label: 'Motif', value: planningPurpose?.description || 'Non spécifié' },
        { key: "equipe", label: 'Équipe ', value: team?.name || 'Non spécifié' },
        { key: "date", label: 'Pour le ', value: formatOrDefault(date, "dd/MM/yyyy") },
        { key: "userPlanning", label: 'Planifié par ', value: `${userPlanning?.firstname} ${userPlanning?.lastname}` || 'Non spécifié' },
        { key: "description", label: 'Commentaire Responsable', value: descriptionPlanning || 'Non spécifié' },
        { key: "userValidator", label: 'Validé par ', value: `${userValidator?.firstname} ${userValidator?.lastname}` || 'Non spécifié' },
        { key: "updatedAt", label: 'Date de validation', value: formatOrDefault(updatedAt, "dd/MM/yyyy 'à' HH:mm:ss") },
    ];

    // Fonction utilitaire pour ajouter des données à afficher si elles existent
    const addIfExists = (key, label, value) => {
        if (value) {
            dataPlanning.push({ key, label, value });
        }
    };

    // Ajout conditionnel des données supplémentaires
    addIfExists("numberOf", 'Numéro OF', numberOf);
    addIfExists("number", 'Numéro Article', planningResponse?.number);
    addIfExists("cycle", 'Temps de cycle', planningResponse?.cycle !== 1 ? planningResponse?.cycle : null);
    addIfExists("validationDescription", 'Commentaire Valideur', validationDescription);
    addIfExists("moule", 'Numéro Moule', planningResponse?.number);

    // Transformation des données de la checklist pour le tableau
    let tableData = [];
    if (planning && planning.planningResponseItem) {
        tableData = planning.planningResponseItem.map((checklist, index) => ({
            ...checklist,
             key: checklist.id || `generatedKey-${index}`
        }));
    }  


    const columns = [
        {
            title: 'Question',
            dataIndex: 'question',
            key: 'question',
            with:80
        },
        {
            title: 'Visa',
            dataIndex: 'name',
            key: 'name',
            align:'center',
            with:10
        },
        {
            title: 'OK/NOK',
            dataIndex: 'response',
            key: 'response',
            align:'center',
            with:10,
            render: (response) => (response ? 'OK' : 'NOK'),
        },
    ];

    // Rendu conditionnel basé sur l'état de chargement
    return loading ? <Loading /> : (
        <>
            <h1>Détails de la planification</h1>
            <CustomDetailView
                data={dataPlanning}
                title={
                    <div className="mt-5 flex items-center justify-between">
                        <CustomLink path="/historical/plannings" />
                        <DownloadDetailPDFButton
                            data={dataPlanning}
                            title="Détails de la planification"
                            filename={`details_planification.pdf`}
                            tableData={tableData} 
                        />
                    </div>
                }
            />


            {planning.planningResponseItem?.length > 0 && (
                <>
                    <h1>Détails de la Checklist</h1>
                    <ChecklistForm
                        dataSource={tableData}
                        columns={columns}
                    />
                </>
            )}
        </>
    );
}