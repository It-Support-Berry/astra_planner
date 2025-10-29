"use client";

import React, { useEffect, useState, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import { getPlanningById } from '@/modules/planning/planning.module';
import Loading from '@/components/shared/ComtomLoading';
import { CustomErrorModal } from '@/components/shared/CustomErrorModal';
import { format } from 'date-fns';
import ChecklistForm from '@/components/checklist/ChecklistForm';
import CustomLink from '@/components/shared/CustomLink';
import { CustomDetailView } from '@/components/shared/CustomDetailView';
import { DownloadDetailPDFButton } from '@/components/shared/CustomGeneratePdf';


// Composant pour afficher les détails d'une planification oubliée
export default function PlanningMissedDetails( { params : {Id}} ){

    const router = useRouter();
    const [planning, setPlanning] = useState({});
    const [loading, setLoading] = useState(false);

    // Utilisation de useEffect pour récupérer les détails de la planification par ID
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
                    content: `Lors de la récupération des détails de la planification oubliée`,
                    router: router,
                })
            }
        };
        fetch();
    }, [Id, router]);

    const machineNames = useMemo(() => 
        planning.machine?.map(machine => machine.name).join(', ') || 'Non spécifié', 
        [planning.machine]
    );

    // Préparation des données de la planification à afficher
    const dataPlanning = useMemo(() => [
        { key: 'machine', label: 'Machine(s)', value: planning.machine?.map(m => m.name).join(', ')},
        { key: "purpose", label: 'Motif', value: planning.planningPurpose?.description },
        { key: "equipe", label: 'Équipe ', value: planning.team?.name },
        { key: "numberOf", label: 'Numéro OF', value: planning.numberOf },
        { key: "number", label: 'Numéro Article', value: planning.number },
        { key: "userPlanning", label: 'Créé par ', value: `${planning.userPlanning?.firstname} ${planning.userPlanning?.lastname}`},
        { key: "description", label: 'Motif de création', value: planning.descriptionPlanning},
        { key: "userValidator", label: 'Validé par ', value: `${planning.userValidator?.firstname} ${planning.userValidator?.lastname}` || 'Non spécifié' },
        { key: "updatedAt", label: 'Date de validation', value: planning.updatedAt ? format(new Date(planning.updatedAt), "dd/MM/yyyy") : 'Non spécifié' },
        { key: "validationDescription", label: 'Commentaire Valideur', value: planning.validationDescription || 'Non spécifié' }
    ], [planning]);


    // Définition des colonnes pour le tableau de checklist
    const columns = [
        {
            title: 'Points à vérifier',
            dataIndex: 'question',
        },
        {
            title: 'Visa',
            dataIndex: 'name',
            align: 'center',
        },
        {
            title: 'OK/NOK',
            dataIndex: 'response',
            align: 'center',
        },
    ];

    // Transformation des données de la checklist pour le tableau
    const tableData = useMemo(() => 
        planning.planningResponseItem?.map((checklist, index) => ({
            ...checklist,
            key: checklist.id || `generatedKey-${index}`
        })), 
        [planning.planningResponseItem]
    );

    // Rendu conditionnel basé sur l'état de chargement
    return loading ? <Loading /> : (
        <>
            <h1>Détails de la planification</h1>
            <CustomDetailView 
                data={dataPlanning}
                title={
                    <div className="mt-5 flex items-center justify-between">
                        <CustomLink path="/historical/plannings/missed" />
                        <DownloadDetailPDFButton
                            data={dataPlanning}
                            title="Détails de la planification"
                            filename={`details_planification.pdf`}
                            tableData={tableData} 
                        />
                    </div>
                }
            />
            <h1>Détails de la Checklist</h1>
            <ChecklistForm
                dataSource={tableData}
                columns={columns}
            />
        </>
    );
}