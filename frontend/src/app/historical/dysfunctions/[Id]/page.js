"use client";

import React, { useState, useEffect } from 'react';
import { getDysfunctionById } from '@/modules/dysfunction/dysfunction.module';
import { CustomErrorModal } from '@/components/shared/CustomErrorModal';
import Loading from '@/components/shared/ComtomLoading';
import { useSearchParams, useRouter } from 'next/navigation'
import CustomLink from '@/components/shared/CustomLink';
import { format } from 'date-fns';
import { DownloadDetailPDFButton } from '@/components/shared/CustomGeneratePdf';
import { CustomDetailView } from '@/components/shared/CustomDetailView';




/**
 * Ce composant affiche les détails d'un dysfonctionnement (Alas) à partir de son id
 * Il utilise les hooks d'état pour stocker les dysfonctionnements ainsi que l'état de chargement.
 */
export default function Dysfunction({params : {Id}}){

    const searchParams = useSearchParams();
    const router = useRouter();
    const [dysfunction, setDysfunction] = useState([]);
    const [loading, setLoading] = useState(false);

    // Fonction pour récupérer les détails d'un aléa
    useEffect(() => {
        setLoading(true);
        const fetchDysfunction = async () => {
            try {

                const response = await getDysfunctionById(Id);
                setDysfunction(response.data);
                setLoading(false);

            } catch (error) {
                CustomErrorModal({
                    content: `Lors de la récupération des informations détaillées`,
                    router: router,
                })
            }
        };
        fetchDysfunction();
    }, [Id, router, searchParams]);



    // Tableau contenant les informations à afficher sur la page
    const detailsData = [
        { key: 'machine', label: 'Machine(s)', value: dysfunction.machine?.map(m => m.name).join(', ')},
        { key: 'dysfunctionDefault', label: 'Motif', value: dysfunction.dysfunctionDefaults?.name},
        { key: 'team', label: 'Équipe', value: dysfunction.team?.name },
        { key: 'createdBy', label: 'Crée par', value: `${dysfunction.user?.firstname} ${dysfunction.user?.lastname}` },
        { key: 'creationDate', label: 'Date de création', value: dysfunction.createdAt ? format(new Date(dysfunction.createdAt), "dd/MM/yyyy 'à' HH:mm:ss") : 'Non disponible' },
        { key: 'validatedBy', label: 'Validé par', value: `${dysfunction.userResolve?.firstname} ${dysfunction.userResolve?.lastname}` },
        { key: 'validationDate', label: 'Date de validation', value: dysfunction.updatedAt ? format(new Date(dysfunction.updatedAt), "dd/MM/yyyy 'à' HH:mm:ss") : 'Non disponible' },
        { key: 'default', label: 'Défaut', value: dysfunction.defaults },
        { key: 'solution', label: 'Solution', value: dysfunction.solution || 'Non disponible' },
    ];


    return loading ? <Loading /> : (
        <>
            <h1> Détails Aléa</h1>

            <CustomDetailView
                data={detailsData}
                title={
                    <div className="mt-5 flex items-center justify-between">
                        <CustomLink path="/historical/dysfunctions" />
                        <DownloadDetailPDFButton
                            data={detailsData}
                            title="Détails d'un aléa"
                            filename={`details_aleas.pdf`}
                        />
                    </div>
                }
            />
        </>
    );
}