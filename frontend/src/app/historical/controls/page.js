"use client";

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { getControls, getSearchControls } from '@/modules/control/control.module';
import Loading from '@/components/shared/ComtomLoading';
import { CustomErrorModal } from '@/components/shared/CustomErrorModal';
import { CustomTable} from '@/components/shared/CustomTable';
import { format } from 'date-fns';
import CustomNotification from '@/components/shared/CustomNotification';
import { LoadingSpinner, useLoading } from '@/components/shared/CustomSubmitLoading';
import CustomFilterModal from '@/components/shared/CustomFilterModal';
import { DownloadPDFButton } from '@/components/shared/CustomGeneratePdf';

/**
 * Ce composant est responsable de l'affichage des anciens et nouveaux contrôles.
 * Il utilise les hooks d'état pour stocker les contrôles ainsi que l'état actif de l'onglet et l'état de chargement.
 */
export default function Controls () {

    // Les différents Hooks pour stocker les états utilisés dans le composant

    const [Controls, setControls] = useState([]);
    const [loading, setLoading] = useState(false);
    const router = useRouter();
    const {spinning, showLoader} = useLoading();


    // Fonction pour récupérer les différents contrôles
    useEffect(() => {
        setLoading(true);
        const fetchControl = async () => {
            try {

                const responseControl = await getControls();
                setControls(responseControl.data);
                setLoading(false);

            } catch (error) {
                // Affichage d'un modal d'erreur personnalisé en cas d'échec
                CustomErrorModal({
                    content: `Lors de la récupération de l'historique des contrôles`,
                    router: router,
                })
            }
        };
        fetchControl();
    }, [router]);


    // Définition des colonnes pour le tableau
    const columns = [
        {
            title: 'Machine',
            dataIndex: 'machine',
            width: 100,
            align: 'center',
            render: (machine) => {
                return machine.name;
            },
        },
        {
            title: 'Moule',
            dataIndex: 'mold',
            width: 100,
            align: 'center',
        },
        {
            title: 'Teinte',
            dataIndex: 'tint',
            width: 100,
            align: 'center',
        },
        {
            title: 'Article',
            dataIndex: 'article',
            width: 100,
            align: 'center',
        },
        {
            title: 'Équipe',
            dataIndex: 'team',
            width: 100,
            align: 'center',
            render: (team) => {
                return team.name;
            }
        },
        {
            title: 'Date de validation',
            dataIndex: 'updatedAt',
            width: 100,
            align: 'center',
            render: (updatedAt) => format(new Date(updatedAt), "dd/MM/yyyy 'à' HH:mm:ss")
        }
    ];


    // les données pour les nouveaux controles
    const controlData = Controls.map((control) => ({
        ...control,
        key: control.id
    }));


    // Gestion du clic sur une ligne dans le tableau
    const onRowClick = (id) => {
        router.push(`/historical/controls/${id}`);
    };
    

    // Appliquer le filtre
    const handleFormSubmit = async(values) => {
        try {
            const response = await showLoader(values, () => getSearchControls({ data: values }));
            setControls(response.data);
            CustomNotification({ type: 'success', message: 'Recherche', description: 'Vérifier le tableau' });
        } catch (error) {
            CustomErrorModal({
                content: `Lors de la récupération des Contrôles filtrés ...`,
                router: router,
            })
        }
    };


    // Les données pour télécharger le pdf
    const pdfTables = [
        {
            title: 'Historique des Contrôles',
            columns: columns,
            data: [...controlData]
        }
    ];


    return loading ? <Loading /> : (
        <>
            <h1>Historique des Contrôles</h1>

            <div className="flex items-center justify-between mb-4">
                <CustomFilterModal
                    onFormSubmit={(values) => handleFormSubmit(values)} 
                />
                <DownloadPDFButton
                    tables={pdfTables} 
                    filename="Historique_contrôles"
                />
            </div>
            
            <CustomTable 
                dataSource={controlData} 
                columns={columns} 
                onRowClick={(id) => onRowClick(id, 'new')} 
            />

            <LoadingSpinner
                spinning={spinning} 
            />
        </>
    );
}
