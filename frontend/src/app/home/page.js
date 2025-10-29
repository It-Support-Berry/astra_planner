"use client";

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import ControlList from '@/components/home/controls/ControlList';
import DysfunctionList from '@/components/home/dysfunctions/DysfunctionList';
import LeakageList from '@/components/home/leakages/LeakageList';
import PlanningList from '@/components/home/plannings/PlanningList';
import PlanningsToConfirmList from '@/components/home/plannings/PlanningToConfirmList';
import { CustomErrorModal } from '@/components/shared/CustomErrorModal';
import { getControlsInProgress, getDysfunctionsInProgress, getLeakageInProgress, getPlanningsInProgress, getPlanningsToConfirm } from '@/modules/home/home.module';
import Loading from '@/components/shared/ComtomLoading';
import { CaretDownOutlined, CaretUpOutlined } from '@ant-design/icons';



/**
 * Composant qui affiche les tableaux sur la page d'accueil
 * Il utilise les hooks d'état pour stocker les informations ainsi que l'état actif de l'onglet et l'état de chargement.
 */
export default function Home (){

    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const [controlsInProgress, setControlsInProgress] = useState([]);
    const [dysfunctionsInProgress, setDysfunctionsInProgress] = useState([]);
    const [planningsInProgress, setPlanningsInProgress] = useState([]);
    const [leakagesInProgress, setLeakagesInProgress] = useState([]);
    const [planningsToConfirm, setPlanningsToConfirm] = useState([]);
    

    // Fonction pour récupérer les différentes données à afficher
    useEffect(() => {
        const fetchHome = async () => {
            setLoading(true);
            try {
                const[
                    controlsInProgressResponse, 
                    dysfunctionsProgressResponse, 
                    planningsInProgressResponse, 
                    planningsToConfirmResponse,
                    leakagesInProgressResponse
                ] = await Promise.all(
                    [
                        getControlsInProgress(),
                        getDysfunctionsInProgress(),
                        getPlanningsInProgress(), 
                        getPlanningsToConfirm(),
                        getLeakageInProgress()
                    ]
                );
    
                setControlsInProgress(controlsInProgressResponse.data);
                setDysfunctionsInProgress(dysfunctionsProgressResponse.data);
                setPlanningsInProgress(planningsInProgressResponse.data);
                setPlanningsToConfirm(planningsToConfirmResponse.data);
                setLeakagesInProgress(leakagesInProgressResponse.data);
                setLoading(false);
                
            } catch (error) {
                CustomErrorModal({
                    content: `Lors de la récupération des données sur la page d'accueil`,
                    router: router,
                })
            }
        };  
        fetchHome();
    }, [router]);


    return loading ? <Loading /> : (
        <>
            {controlsInProgress.length > 0 && (
                <div>
                    <h1 id="top">Problèmes Qualité </h1>
                    <a href='#plannings'><CaretDownOutlined className="text-xl"/></a>
                    <ControlList controlsInProgress={controlsInProgress} />
                </div>
            )}
            {planningsInProgress.length > 0 && (
                <div>
                    <h1 id='plannings'>Interventions Planifiées</h1>
                    <a href='#dysfunctions'><CaretDownOutlined className="text-xl"/></a>
                    <PlanningList planningsInProgress={planningsInProgress} />
                </div>
            )}
            {dysfunctionsInProgress.length > 0 && (
                <div>
                    <h1 id='dysfunctions' >Aléas - Sécurité en cours</h1>
                    <a href='#planningsToConfirm'><CaretDownOutlined className="text-xl" /></a>
                    <DysfunctionList dysfunctionsInProgress={dysfunctionsInProgress} />
                </div>
            )}
            {planningsToConfirm.length > 0 && (
                <div>
                    <h1 id='planningsToConfirm' >Checklists à Valider</h1>
                    <a href='#leakages'><CaretDownOutlined className="text-xl" /></a>
                    <PlanningsToConfirmList planningsToConfirm={planningsToConfirm} />
                </div>
            )}
            {leakagesInProgress.length > 0 && (
                <div>
                    <h1 id='leakages' >Liste des fuites </h1>
                    <LeakageList leakagesInProgress={leakagesInProgress} />
                    <a href='#top'><CaretUpOutlined className="text-xl"  /></a>
                </div>
            )}
        </>
    );
}