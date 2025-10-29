"use client";

import React,{ Suspense, useEffect, useState, useMemo } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { CustomErrorModal } from '@/components/shared/CustomErrorModal';
import { CustomTable } from '@/components/shared/CustomTable';
import { getSearchActionPlans } from '@/modules/actionPlan/actionPlan.module';
import { getSearchControls } from '@/modules/control/control.module';
import { getSearchDysfunction, getSearchDysfunctionTypeSecurity } from '@/modules/dysfunction/dysfunction.module';
import { getSearchLeakages } from '@/modules/leakage/leakage.module';
import { getSearchPlannings } from '@/modules/planning/planning.module';
import { getSearchAteliers } from '@/modules/atelier/atelier.module';
import Loading from '@/components/shared/ComtomLoading';
import { createColumns } from './createColumns';


/**
 * 
 * @returns Ce composant permet d'afficher la page qui liste le resultat de la recherche sur toutes les entités
 */
function ResearchContent() {
    const searchParams = useSearchParams();
    const values = useMemo(() => Object.fromEntries(searchParams.entries()), [searchParams]);
    const router = useRouter();
    const [Controls, setControls] = useState([]);
    const [plans, setPlans] = useState([]);
    const [dysfunctions, setDysfunctions] = useState([]);
    const [security, setSecurity] = useState([]);
    const [leakages, setLeakages] = useState([]);
    const [plannings, setPlannings] = useState([]);
    const [ateliers, setAteliers] = useState([]);
    const [loading, setLoading] = useState(false);

    // Appeler les fonctions de recherche directement dans useEffect
    useEffect(() => {
        const fetchData = async () => {
            setLoading(true);
            try {
                // Récupérer toutes les réponses simultanément
                const responses = await Promise.all([
                    getSearchControls({ data: values }),
                    getSearchActionPlans({ data: values }),
                    getSearchDysfunction({ data: values }),
                    getSearchLeakages({ data: values }),
                    getSearchDysfunctionTypeSecurity({ data: values }),
                    getSearchPlannings({ data: values }),
                    getSearchAteliers({ data: values })
                ]);
    
                // Destructuring des réponses
                const [
                    { data: controls },
                    { data: plans },
                    { data: dysfunctions },
                    { data: leakages },
                    { data: security },
                    { data: plannings },
                ] = responses;
    
                // Mettre à jour les états avec les réponses
                setControls(controls);
                setPlans(plans);
                setDysfunctions(dysfunctions);
                setLeakages(leakages);
                setSecurity(security);
                setPlannings(plannings);
                setAteliers(ateliers);
    
            } catch (error) {
                CustomErrorModal({
                    content: `Lors de la récupération des données filtrées ...`,
                    router: router,
                });
            } finally {
                setLoading(false);
            }
        };
    
        fetchData();
    }, [router, values, ateliers]);
    

    // Fonction utilitaire pour ajouter la clé `key` à chaque élément
    const mapData = (data, keyField = 'id') => 
        data?.map(item => ({ ...item, key: item[keyField] }))
    ;

    // Fonction utilitaire pour traiter les données
    const processData = (data, keyField = 'id') => mapData(data, keyField);

    // Centralisation des données traitées
    const dataSets = {
        controlData: processData(Controls),
        planData: processData(plans),
        dysfunctionData: processData(dysfunctions, 'id'),
        dataLeakage: processData(leakages, 'id'),
        securityData: processData(security, 'id'),
        planningsData: processData(plannings, 'id'),
        dataAtelier: processData(ateliers, 'id')
    };

    // Les routes de redirections vers les pages de détails
    const routes = {
        control: (id) => `/historical/controls/${id}`,
        dysfunction: (id) => `/historical/dysfunctions/${id}`,
        plan: (id) => `/historical/action-plans/${id}`,
        atelier: (id) => `/historical/ateliers/${id}`,
        leakage: (id) => `/historical/leakages/${id}`,
        security: (id) => `/historical/security/${id}`,
        planning: (id) => `/historical/plannings/${id}`
    };
    
    /**
     * Gère le clique en function de l'entité et de son id
     * @param {*} entity 
     * @param {*} id 
     */
    const onRowClick = (entity, id) => {
        const route = routes[entity];
        router.push(route(id));
    };

    // Déterminez si tous les ensembles de données sont vides
    const allDataEmpty = [dysfunctions, Controls, leakages, plans, plannings, security, ateliers].every(dataSet => dataSet.length === 0);

    return loading ? <Loading /> :(
        <>
            {!allDataEmpty ? (
                <>
                    {dysfunctions.length > 0  ? (
                        <>
                            <h2 className='mt-5 mb-10 text-center text-3xl font-bold'>Les Aléas</h2>
                            <CustomTable
                                dataSource={dataSets.dysfunctionData} 
                                columns={createColumns('dysfunction')} 
                                onRowClick={(id) => onRowClick('dysfunction', id)}
                            />
                        </>
                    ) : null}

                    {Controls.length > 0 ? (
                        <>
                            <h2 className='mt-5 mb-10 text-center text-3xl font-bold'>Les Contrôles</h2>
                            <CustomTable
                                dataSource={dataSets.controlData} 
                                columns={createColumns('control')} 
                                onRowClick={(id) => onRowClick('control', id)}
                            />
                        </>
                    ) : null}

                    {leakages.length > 0 ? (
                        <>
                            <h2 className='mt-5 mb-10 text-center text-3xl font-bold'>Les Fuites</h2>
                            <CustomTable 
                                dataSource={dataSets.dataLeakage} 
                                columns={createColumns('leakage')} 
                                onRowClick={(id) => onRowClick('leakage', id)}
                            />
                        </>
                    ) : null}
                    
                    {plans.length > 0 ? (
                        <>
                            <h2 className='mt-5 mb-10 text-center text-3xl font-bold'>Les Plans d'action</h2>
                            <CustomTable 
                                dataSource={dataSets.planData} 
                                columns={createColumns('plan')} 
                                onRowClick={(id) => onRowClick('plan', id)}
                            />
                        </>
                    ) : null}

                    {plannings.length > 0 ? (
                        <>
                            <h2 className='mt-5 mb-10 text-center text-3xl font-bold'>Les Planifications</h2>
                            <CustomTable
                                dataSource={dataSets.planningsData} 
                                columns={createColumns('planning')} 
                                onRowClick={(id) => onRowClick('planning', id)}
                            />
                        </>
                    ) : null}

                    {security.length > 0 ? (
                        <>
                            <h2 className='mt-5 mb-10 text-center text-3xl font-bold'>Les Sécurités</h2>
                            <CustomTable
                                dataSource={dataSets.securityData} 
                                columns={createColumns('security')} 
                                onRowClick={(id) => onRowClick('security', id)}
                            />
                        </>
                    ) : null}
                        
                    {ateliers.length > 0 ? (
                        <>
                            <h2 className='mt-5 mb-10 text-center text-3xl font-bold'>Les Tours ateliers</h2>
                            <CustomTable 
                                dataSource={dataSets.planData} 
                                columns={createColumns('atelier')} 
                                onRowClick={(id) => onRowClick('atelier', id)}
                            />
                        </>
                    ) : null} 
                </>
            ) : (
                <div className='mt-5 text-center text-xl'>
                    <h1>Aucun résultat trouvé pour : " {values?.search} "</h1>
                </div>
            )}
        </>
    );
}

// Composant principal enveloppé dans Suspense
export default function Research() {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <ResearchContent />
        </Suspense>
    );
}