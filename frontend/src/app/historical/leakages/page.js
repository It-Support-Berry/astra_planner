"use client";

import React, { useEffect, useState } from 'react';
import { getLeakages, getSearchLeakages } from '@/modules/leakage/leakage.module';
import { useRouter } from 'next/navigation';
import Loading from '@/components/shared/ComtomLoading';
import { CustomErrorModal } from '@/components/shared/CustomErrorModal';
import { CustomTable } from '@/components/shared/CustomTable';
import { format } from 'date-fns';
import CustomNotification from '@/components/shared/CustomNotification';
import { LoadingSpinner, useLoading } from '@/components/shared/CustomSubmitLoading';
import CustomFilterModal from '@/components/shared/CustomFilterModal';
import { DownloadPDFButton } from '@/components/shared/CustomGeneratePdf';
import { RenderTextArea } from '@/components/shared/CustomTable';


/**
 * Ce composant est responsable de l'affichage des fuites dan sl'historique
 * Il utilise les hooks d'état pour stocker les contrôles ainsi que l'état actif de l'onglet et l'état de chargement.
 */
export default function Leakage(){

    // Les différents Hooks pour stocker les états utilisés dans le composant
    const [leakages, setLeakages] = useState([]);
    const [loading, setLoading] = useState(false);
    const router = useRouter();
    const {spinning, showLoader} = useLoading();

    // Fonction pour récupérer les différents contrôles
    useEffect(() => {
        setLoading(true);
        const fetchControl = async () => {
            try {
                const responseLeakage = await getLeakages();
                setLeakages(responseLeakage.data);

                setLoading(false);
            } catch (error) {
                // Affichage d'un modal d'erreur personnalisé en cas d'échec
                CustomErrorModal({
                    content: `Lors de la récupération de l'historique des fuites`,
                    router: router,
                })
            }
        };
        fetchControl();
    }, [router]);

    // Les colonnes a afficher dans le tableau
    const columns = [
        {
            title:'Machine',
            dataIndex: 'machine',
            width: 50,
            align: 'center',
            render: (machine) => {
                return machine.name;
            },
        },
        {
            title: 'Équipe',
            dataIndex: 'team',
            width: 50,
            align: 'center',
            render: (team) => {
                return team.name;
            },
        },   
        {
            title:'Description',
            dataIndex: 'description',
            width: 130,
            align: 'center',
            render: (description) => {
                if (!description || description.trim() === '') {
                    return <div>Aucune description</div>;
                } else {
                    return (
                        <RenderTextArea 
                            name='description'
                            value={description} 
                            maxHeight='100px'
                            readOnly
                        />
                    );
                }
            }
        },
        {
            title:'Date de validation',
            dataIndex: 'updatedAt',
            width: 50,
            align: 'center',
            render: (updatedAt) => format(new Date(updatedAt), "dd/MM/yyyy 'à' HH:mm:ss")
        }
    ];

    // les données a affichées dans le tableau
    const dataSource = leakages.map((leakage) => ({ ...leakage, key: leakage.id }));

    // Gestion du clic sur une ligne dans le tableau
    const onRowClick = (id) => {
        router.push(`/historical/leakages/${id}`);
    };

    // Les données pour télécharger le pdf
    const pdfTables = [
        {
            title: 'Historique des fuites',
            columns: columns,
            data: leakages
        }
    ];

    // Appliquer le filtre
    const handleFormSubmit = async(values) => {
        try {
            const response = await showLoader(values, () => getSearchLeakages({ data: values }));
            setLeakages(response.data);
            
            CustomNotification({ type: 'success', message: 'Recherche', description: 'Vérifier le tableau' });
        } catch (error) {
            CustomErrorModal({
                content: `Lors de la récupération des fuites filtrées ...`,
                router: router,
            })
        }
    };

    return loading ? <Loading /> :(
        <>
            <h1> Historique des fuites </h1>

            <div className="flex items-center justify-between mb-4">
                <CustomFilterModal
                    onFormSubmit={(values) => handleFormSubmit(values)} 
                />
                <DownloadPDFButton 
                    tables={pdfTables} 
                    filename="Historique_fuite"
                />
            </div>
        
            <CustomTable 
                dataSource={dataSource} 
                columns={columns} 
                onRowClick={onRowClick}
            />

            <LoadingSpinner
                spinning={spinning} 
            />

        </>
    );
}