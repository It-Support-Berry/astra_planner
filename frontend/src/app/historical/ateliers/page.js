"use client";

import React, { useEffect, useState } from 'react';
import { format } from 'date-fns';
import { useRouter } from 'next/navigation';
import { CustomErrorModal } from '@/components/shared/CustomErrorModal';
import CustomFilterModal from '@/components/shared/CustomFilterModal';
import { DownloadPDFButton } from '@/components/shared/CustomGeneratePdf';
import CustomNotification from '@/components/shared/CustomNotification';
import { LoadingSpinner, useLoading } from '@/components/shared/CustomSubmitLoading';
import { CustomTable } from '@/components/shared/CustomTable';
import { getAteliers, getSearchAteliers } from '@/modules/atelier/atelier.module';
import Loading from '@/components/shared/ComtomLoading';
import { RenderTextArea } from '@/components/shared/CustomTable';



/**
 * Ce composant affiche l'historique des tours effectués par les chef d'équipes dans l'atelier
 * Il utilise les hooks d'état pour stocker les informations ainsi que l'état actif de l'onglet et l'état de chargement.
 */
export default function Atelier(){

    const [ateliers, setAteliers] = useState([]);
    const [loading, setLoading] = useState(false);
    const router = useRouter();
    const {spinning, showLoader} = useLoading();


    // Récuper les listes.
    useEffect(() => {
        setLoading(true);
        const fetchAtelier = async () => {
            try {

                const dataAtelier = await getAteliers();
                setAteliers(dataAtelier.data);
                setLoading(false);

            } catch (error) {
                CustomErrorModal({
                    content: `Lors de la récupération de tours atelier`,
                    router: router,
                })
            }
        };
        fetchAtelier();
    }, [router]);

    // Les colonnes pour les tours taliers
    const columns = [
        {
            title: 'Opérateur',
            dataIndex: 'user',
            width: 80,
            align: 'center',
            render: (user) => (
                <div>
                    {user?.firstname && user?.lastname ? `${user.firstname} ${user.lastname}` : ''}
                </div>
            )
        },
        {
            title: 'Description',
            dataIndex: 'description',
            width: 140,
            align: 'center',
            render: (description) => (
                !description?.trim() ? 
                <div>Aucune description</div> : 
                <RenderTextArea 
                    name='description'
                    value={description}
                    maxHeight='100px'
                    readOnly
                />
            )
        },
        {
            title: 'Date de création',
            dataIndex: 'createdAt',
            width: 80,
            align: 'center',
            render: (createdAt) => format(new Date(createdAt), "dd/MM/yyyy 'à' HH:mm:ss")
        }
    ];


    // les données pour les nouveaux tours
    const dataAtelier = ateliers.map((atelier) => ({
        ...atelier,
        key: atelier.id
    }));


    const onRowClick = (id) => {
        router.push(`/historical/ateliers/${id}`);
    };


    // Appliquer le filtre
    const handleFormSubmit = async (values) => {
        try {

            const response = await showLoader(values, () => getSearchAteliers({ data: values }));
            setAteliers(response.data);
            CustomNotification({ type: 'success', message: 'Recherche', description: 'Vérifier le tableau' });

        } catch (error) {
            CustomErrorModal({
                content: `Lors de la récupération des ateliers filtrés ...`,
                router: router,
            });
        }
    };
    

    // Les données pour télécharger le pdf
    const pdfTables = [
        {
            title: 'Historique tours atelier',
            columns: columns,
            data: [...ateliers]
        }
    ];


    return loading ? <Loading /> : (
        <>
            <h1>Historique Tours ateliers</h1>

            <div className="flex items-center justify-between mb-4">
                <CustomFilterModal
                    onFormSubmit={(values) => handleFormSubmit(values)} 
                />
                <DownloadPDFButton
                    tables={pdfTables} 
                    filename="Historique_tours_atelier"
                />
            </div>
            
            <CustomTable 
                dataSource={dataAtelier} 
                columns={columns} 
                onRowClick={(id) => onRowClick(id)} />

            <LoadingSpinner
                spinning={spinning} 
            />
        </>
    );
}