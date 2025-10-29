"use client";

import { CustomErrorModal } from '@/components/shared/CustomErrorModal';
import CustomLink from '@/components/shared/CustomLink';
import { getControlById } from "@/modules/control/control.module";
import Loading from '@/components/shared/ComtomLoading';
import { format } from 'date-fns';
import { useRouter, useSearchParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import { CustomDetailView } from '@/components/shared/CustomDetailView';
import { DownloadDetailPDFButton } from '@/components/shared/CustomGeneratePdf';


/**
 * Ce composant affiche les détails des contrôles
 * Il utilise les hooks d'état pour stocker les contrôles
 */
export default function ControlDetails ({params : {Id}}){

    
    const searchParams = useSearchParams();
    const router = useRouter();
    const [control, setControl] = useState([]);
    const [loading, setLoading] = useState(false);

    // Fonction pour récupérer les différents contrôles
    useEffect(() => {
        setLoading(true);
        const fetchControl = async () => {
            try {
                const responseControl = await getControlById(Id);
                setControl(responseControl.data);
                setLoading(false);
            } catch (error) {
                CustomErrorModal({
                    content: `Lors de la récupération des détaillées du contrôles`,
                    router: router,
                })
            }
        };
        fetchControl();
    }, [Id, router, searchParams]);



    // Tableau contenant les informations à afficher sur la page
    const detailsData = [
        { key: 'machine', label: 'Machine', value: control.machine?.name },
        { key: 'status', label: 'Statut', value: control.status },
        { key: 'team', label: 'Équipe', value: control.team?.name },
        { key: 'default', label: 'Défaut', value: control.defaults?.name },
        { key: 'mold', label: 'Moule', value: control.mold },
        { key: 'tint', label: 'Teinte', value: control.tint },
        { key: 'article', label: 'Article', value: control.article },
        { key: 'numberTurn', label: 'Tour', value: control.numberTurn },
        { key: 'controlledBy', label: 'Contrôlé par', value: control.userControl ? `${control.userControl.firstname} ${control.userControl.lastname}` : 'Non disponible' },
        { key: 'controlDate', label: 'Date de contrôle', value: control && control.createdAt ? format(new Date(control.createdAt), "dd/MM/yyyy 'à' HH:mm:ss") : 'Non disponible' },
        { key: 'validatedBy', label: 'Validé par', value: control.userResolve ? `${control.userResolve.firstname} ${control.userResolve.lastname}` : 'Non disponible' },
        { key: 'validationDate', label: 'Date de validation', value: control && control.updatedAt ? format(new Date(control.updatedAt), "dd/MM/yyyy 'à' HH:mm:ss") : 'Non disponible' },
        { key: 'controllerComment', label: 'Commentaire contrôleur', value: control.description },
        { key: 'validationComment', label: 'Commentaire Validation', value: control.descriptionResolve ? control.descriptionResolve : 'Aucune description'  }
    ];
    

    return loading ? <Loading /> : (
        <>
            <h1>Détails du controle</h1>
            <CustomDetailView
                data={detailsData}
                title={
                    <div className="mt-5 flex items-center justify-between">
                        <CustomLink path="/historical/controls" />
                        <DownloadDetailPDFButton
                            data={detailsData}
                            title="Détails d'un contrôle"
                            filename={`details_contrôle.pdf`}
                        />
                    </div>
                }
            />           
        </>
    );
}