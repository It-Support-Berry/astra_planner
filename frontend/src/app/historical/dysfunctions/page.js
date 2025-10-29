"use client";

import React, { useEffect, useState } from 'react';
import { getDysfunctions, getSearchDysfunction } from '@/modules/dysfunction/dysfunction.module';
import { useRouter } from 'next/navigation';
import Loading from '@/components/shared/ComtomLoading';
import { CustomErrorModal } from '@/components/shared/CustomErrorModal';
import { CustomTable } from '@/components/shared/CustomTable';
import { format } from 'date-fns';
import CustomFilterModal from '@/components/shared/CustomFilterModal';
import CustomNotification from '@/components/shared/CustomNotification';
import { LoadingSpinner, useLoading } from '@/components/shared/CustomSubmitLoading';
import { DownloadPDFButton } from '@/components/shared/CustomGeneratePdf';
import { RenderTextArea } from '@/components/shared/CustomTable';



/**
 * Ce composant est responsable de l'affichage de l'historique des dysfonctionnement (Alas)
 * Il utilise les hooks d'état pour stocker les dysfonctionnements ainsi que l'état de chargement.
 */
export default function Dysfunction(){

    // Les différents Hooks pour stocker les états utilisés dans le composant
    const [dysfunctions, setDysfunctions] = useState([]);
    const [loading, setLoading] = useState(false);
    const router = useRouter();
    const {spinning, showLoader} = useLoading();

    // Fonction pour récupérer les différents dysfonctionnements
    useEffect(() => {
        setLoading(true);
        const fetchDysfunction = async () => {
            try {

                const responseDysfunction = await getDysfunctions();
                setDysfunctions(responseDysfunction.data);
                setLoading(false);

            } catch (error) {
                CustomErrorModal({
                    content: `Lors de la récupération de l'historique des Aléas`,
                    router: router,
                })
            }
        };
        fetchDysfunction();
    }, [router]);

    // Définition des colonnes pour le tableau
    const columns = [
        {
            title: "Machine",
            dataIndex: 'machine',
            width: 100,
            align: 'center',
            render: (machine) => {
                const machineNames = machine.map(m => m.name).join(', ');
                return (
                    <RenderTextArea
                        name='machine'
                        value={machineNames}
                        maxHeight='40px'
                        readOnly
                    />
                );
            },
        },
        {
            title:'Motifs',
            dataIndex: 'dysfunctionDefaults',
            width: 100,
            align: 'center',
            render: (dysfunctionDefaults) => {
                return dysfunctionDefaults.name;
            }
        },
        {
            title: "Défaut",
            dataIndex: 'defaults',
            align: 'center',
            width: 250,
            render: (defaults) => 
            <RenderTextArea 
                name='defaults'
                value={defaults} 
                maxHeight='100px'
                readOnly
            />
        },
        {
            title: "Solution",
            dataIndex: 'solution',
            align: 'center',
            align: 'center',
            width: 250,
            render: (solution) => 
            <RenderTextArea 
                name='solution'
                value={solution} 
                maxHeight='100px'
                readOnly
            />
        },
        {
            title: "Equipe",
            dataIndex: 'team',
            align: 'center',
            width: 70,
            render: (team) => {
                return team.name;
            }
        },
        {
            title: "Date de validation",
            dataIndex: 'updatedAt',
            width: 100,
            align: 'center',
            render: (updatedAt) => format(new Date(updatedAt), "dd/MM/yyyy 'à' HH:mm:ss")
        }
    ];


    // les données pour les nouveaux dysfonctionnements
    const dysfunctionData = dysfunctions.map((dysfunction) => ({
        ...dysfunction,
        key: dysfunction.id
    }));

    // Redirection lors du clique
    const onRowClick = (id) => {
        router.push(`/historical/dysfunctions/${id}`);
    };


    // Appliquer le filtre
    const handleFormSubmit = async(values) => {
        try {
            const response = await showLoader(values, () => getSearchDysfunction({ data: values }));
            setDysfunctions(response.data);
            CustomNotification({ type: 'success', message: 'Recherche', description: 'Vérifier le tableau' });
        } catch (error) {
            CustomErrorModal({
                content: `Lors de la récupération des Aléas filtrés ...`,
                router: router,
            })
        }
    };


    // Les données pour télécharger le pdf
    const pdfTables = [
        {
            title: 'Historique des Aléas',
            columns: columns,
            data: [...dysfunctions],
        }
    ];

    return loading ? <Loading /> : (
        <>
            <h1>Historique des Aléas</h1>
            
            <div className="flex items-center justify-between mb-4">
                <CustomFilterModal
                    onFormSubmit={(values) => handleFormSubmit(values)} 
                />
                <DownloadPDFButton
                    tables={pdfTables} 
                    filename="Historique_alés"
                />
            </div>
            

            <CustomTable 
                dataSource={dysfunctionData} 
                columns={columns} 
                onRowClick={(id) => onRowClick(id)} 
            />

            <LoadingSpinner
                spinning={spinning} 
            />
        </>
    );
}