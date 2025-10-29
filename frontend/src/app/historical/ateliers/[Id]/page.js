"use client";

import { useEffect, useState } from 'react';
import { format } from 'date-fns';
import { useRouter } from 'next/navigation';
import ChecklistForm from '@/components/checklist/ChecklistForm';
import { CustomDetailView } from '@/components/shared/CustomDetailView';
import { CustomErrorModal } from '@/components/shared/CustomErrorModal';
import { DownloadDetailPDFButton } from '@/components/shared/CustomGeneratePdf';
import CustomLink from '@/components/shared/CustomLink';
import { getAtelierById } from '@/modules/atelier/atelier.module';
import Loading from '@/components/shared/ComtomLoading';



/**
 * Ce composant permet d'afficher les détails pour un tour d'atelier 
 * Il utilise les hooks d'état pour stocker les informations ainsi que l'état actif de l'onglet et l'état de chargement.
 * @param {*} id  
 * @returns 
 */
export default function ResponseAtelierById({params: {Id}}){

    const [loading, setLoading] = useState(false);
    const router = useRouter();
    const [atelier, setAtelier] =  useState([]);


    // Récuperation des détails.
    useEffect(() => {
        setLoading(true);
        const fetchAtelier = async () => {
            try {
                const response = await getAtelierById(Id);
                setAtelier(response.data);
                setLoading(false);

            } catch (error) {
                CustomErrorModal({
                    content: `Lors de la récupération des détails d'un tour atelier`,
                    router: router,
                })
            }
        };
        fetchAtelier();
    }, [Id, router]);


    // Les données à afficher
    const detailsData = [
        { key: 'user', label: 'Créer par', value: atelier.user ? `${atelier.user.firstname} ${atelier.user.lastname}` : 'Non disponible' },
        { key: 'atelierDate', label: 'Date de création', value: atelier && atelier.createdAt ? format(new Date(atelier.createdAt), "dd/MM/yyyy 'à' HH:mm:ss") : 'Non disponible' },
        { key: 'description', label: 'Description', value: atelier.description },
    ];

    // Transformation des données de la checklist pour le tableau
    let tableData = [];
    if (atelier && atelier.atelierResponseItems) {
        tableData = atelier.atelierResponseItems.map((checklist, index) => ({
            ...checklist,
             key: checklist.id || `generatedKey-${index}`
        }));
    }   

    const columns = [
        {
          title: 'Points a vérifier',
          dataIndex: 'question',
          key: 'question',
          with:90
        },
        {
          title: 'OK/NOK',
          dataIndex: 'response',
          key: 'response',
          align: 'center',
          with:10,
          render: (response) => (response ? 'OK' : 'NOK'),
        },
    ];


    return loading ? <Loading /> : (
        <>
            <h1>Détails Tour atelier</h1>

            <CustomDetailView
                data={detailsData}
                title={
                    <div className="mt-5 flex items-center justify-between">
                        <CustomLink path="/historical/ateliers" />
                        <DownloadDetailPDFButton
                            data={detailsData}
                            title="Détails d'un tour atelier"
                            filename={`details_tour_atelier.pdf`}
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