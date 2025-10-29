"use client";

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { getLeakageById } from "@/modules/leakage/leakage.module";
import Loading from '@/components/shared/ComtomLoading';
import { CustomErrorModal } from '@/components/shared/CustomErrorModal';
import CustomLink from '@/components/shared/CustomLink';
import { DownloadDetailPDFButton } from '@/components/shared/CustomGeneratePdf';
import { format } from 'date-fns';
import { CustomDetailView } from '@/components/shared/CustomDetailView';
import ChecklistForm from '@/components/checklist/ChecklistForm';


/**
 * Ce composant affiche les détails d'une fuite à partir de son Id
 * Il utilise les hooks d'état pour stocker les informations ainsi que l'état actif de l'onglet et l'état de chargement.
 */

export default function LeakageById({params: {Id}}){

    // Les différents Hooks pour stocker les états utilisés dans le composant
    const router = useRouter();
    const [leakage, setLeakage] = useState([]);
    const [loading, setLoading] = useState(false);


    // Fonction pour récupérer les détails d'une fuite
    useEffect(() => {
        setLoading(true);
        const fetchPlan = async () => {
            try {
                
                const response = await getLeakageById(Id);
                setLeakage(response.data);
                setLoading(false);

            } catch (error) {
                CustomErrorModal({
                    content: `Lors de la récupération des informations détaillées d'une fuite ...`,
                    router: router,
                })
            }
        };
        fetchPlan();
    }, [Id, router]);


     // Tableau contenant les informations à afficher sur la page 
    const detailsData = [
        { key: 'machine', label: 'Machine', value: leakage.machine?.name },
        { key: 'team', label: 'Équipe', value: leakage.team?.name },
        { key: 'createdBy', label: 'Crée par', value: `${leakage.user?.firstname} ${leakage.user?.lastname}` },
        { key: 'creationDate', label: 'Date de création', value: leakage.createdAt ? format(new Date(leakage.createdAt), "dd/MM/yyyy 'à' HH:mm:ss") : 'Non disponible' },
        { key: 'updatedDate', label: 'Date de validation', value: leakage.updatedAt ? format(new Date(leakage.updatedAt), "dd/MM/yyyy 'à' HH:mm:ss") : 'Non disponible' },
    ];

    // Transformation des données de la checklist pour le tableau
    let tableData = [];
    if (leakage && leakage.leakageResponseItem) {
        tableData = leakage.leakageResponseItem.map((checklist, index) => ({
            ...checklist,
             key: checklist.id || `generatedKey-${index}`
        }));
    }   

    // colonne a afficher si on a une checklist
    const columns = [
        {
          title: 'Points à vérifier',
          dataIndex: 'question',
          key: 'question',
          with:80
        },
        {
          title: 'Visa',
          dataIndex: 'name',
          key: 'name',
          with:10,
          align: 'center'
        },
        {
          title: 'OK/NOK',
          dataIndex: 'response',
          key: 'response',
          with:10,
          align: 'center',
          render: (response) => (response ? 'OK' : 'NOK'),
        },
    ];

    return loading ? <Loading /> : (
        <>
            <h1>Détails d'une fuite</h1>
            <CustomDetailView
                data={detailsData}
                title={
                    <div className="mt-5 flex items-center justify-between">
                        <CustomLink path="/historical/leakages" />
                        <DownloadDetailPDFButton
                            data={detailsData}
                            title="Détails de la fuite"
                            filename={`details_fuite.pdf`}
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