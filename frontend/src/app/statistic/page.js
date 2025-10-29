"use client";

import React, { useEffect, useState, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import Loading from '@/components/shared/ComtomLoading';
import { CustomErrorModal } from '@/components/shared/CustomErrorModal';
import CustomFilterModal from '@/components/shared/CustomFilterModal';
import CustomNotification from '@/components/shared/CustomNotification';
import { LoadingSpinner, useLoading } from '@/components/shared/CustomSubmitLoading';
import { getDysfunctions, getSearchDysfunction, getSearchDysfunctionInProgress } from '@/modules/dysfunction/dysfunction.module';
import { getDysfunctionsInProgress } from '@/modules/home/home.module';
import ChartDataLabels from 'chartjs-plugin-datalabels';
import { ArcElement, BarElement, CategoryScale, Chart as ChartJS, Legend, LinearScale, Tooltip } from 'chart.js';
import { Bar, Doughnut } from 'react-chartjs-2';


const COLORS = [
    'rgba(255, 99, 132, 0.9)', 
    'rgba(75, 192, 192, 1)',    
    'rgba(54, 162, 235, 1)',  
    'rgba(255, 206, 86, 1)',  
    'rgba(153, 102, 255, 1)', 
    'rgba(255, 159, 64, 1)',  
    'rgba(199, 199, 199, 1)',
    'rgba(255, 99, 71, 1)',  
    'rgba(144, 238, 144, 1)', 
    'rgba(173, 216, 230, 1)'
];

export default function Statistic() {
    const [loading, setLoading] = useState(false);
    const {spinning, showLoader} = useLoading();
    const router = useRouter();
    const [dysfunctionsInProgress, setDysfunctionsInProgress] = useState([]);
    const [dysfunctions, setDysfunctions] = useState([]); 

    ChartJS.register(ArcElement, BarElement, Tooltip, Legend, CategoryScale, LinearScale, ChartDataLabels);
    
    /*
     * Fonction pour obtenir les dates de début et de fin de la semaine en cours.
     * @returns {Object} - Un objet contenant les dates de début et de fin au format 'YYYY-MM-DD'.
    */
    const getCurrentWeekDates = () => {
        const now = new Date();
        const firstDay = now.getDate() - now.getDay() + (now.getDay() === 0 ? -6 : 1); 
        const lastDay = firstDay + 6;
    
        return {
            start: new Date(now.setDate(firstDay)).toISOString().split('T')[0], 
            end: new Date(now.setDate(lastDay)).toISOString().split('T')[0]
        };
    };

    
    /*
     * Filtre les données pour ne conserver que celles de la semaine en cours.
     * @param {Array} data - Les données à filtrer.
     * @param {string} dateField - Le nom du champ contenant la date dans chaque élément de données.
     * @returns {Array} - Les données filtrées pour la semaine en cours.
    */
    const filterDataForCurrentWeek = useCallback((data, dateField) => {
        const { start, end } = getCurrentWeekDates();
        return data.filter(item => {
            const itemDate = new Date(item[dateField]);
            return itemDate >= new Date(start) && itemDate <= new Date(end);
        });
    }, []);


    /*
     * Effet secondaire pour charger les données de dysfonctionnements et les filtrer pour la semaine en cours.
     * Ce code est exécuté lors du premier rendu du composant et à chaque fois que la route change.
    */
    useEffect(() => {
        const fetch = async () => {
            setLoading(true);
            try {
                const [dysfunctionsProgressResponse, dysfunctionsResponse] = await Promise.all([
                    getDysfunctionsInProgress(),
                    getDysfunctions()
                ]);
                
                // Filtre les données pour la semaine en cours.
                const filteredInProgress = filterDataForCurrentWeek(dysfunctionsProgressResponse.data, 'createdAt');
                const filteredDysfunctions = filterDataForCurrentWeek(dysfunctionsResponse.data, 'updatedAt');
    
                setDysfunctionsInProgress(filteredInProgress);
                setDysfunctions(filteredDysfunctions);
                setLoading(false);
            } catch (error) {
                CustomErrorModal({
                    content: `Lors de la récupération des données sur la page de statistique`,
                    router: router,
                });
            }
        };
        fetch();
    }, [router, filterDataForCurrentWeek]);


    /*
     * Gère la soumission du formulaire de filtre et effectue une recherche en utilisant les valeurs fournies.
     * @param {Object} values - Les valeurs du formulaire de filtre.
    */
    const handleFormSubmit = async(values) => {
        try {
            const [dysfunctionResponse, inProgressResponse] = await showLoader(values, () =>
                Promise.all([
                    getSearchDysfunction({ data: values }),
                    getSearchDysfunctionInProgress({ data: values })
                ])
            );

            // Traiter les réponses
            setDysfunctions(dysfunctionResponse.data);
            setDysfunctionsInProgress(inProgressResponse.data);

            CustomNotification({ type: 'success', message: 'Recherche', description: 'Vérifier les graphes' });
        } catch (error) {
            CustomErrorModal({
                content: `Lors de la récupération des Aléas filtrés ...`,
                router: router,
            })
        }
    };

    const inProgressCount = dysfunctionsInProgress.length;
    const validatedCount = dysfunctions.length;
    const total = inProgressCount + validatedCount;
    const inProgressPercentage = total ? (inProgressCount / total) * 100 : 0;
    const validatedPercentage = total ? (validatedCount / total) * 100 : 0;
    

    /**
     *  fonction utilitaire pour affichage des données pour les graphes de type bar
     * @param {*} label Le titre
     * @param {*} data les donneés a afficher
     * @returns 
     */
    function createBarChartData(labels, data, title){
        return{
            labels: labels,
        datasets: [
            {
                label: title,
                data: data,
                backgroundColor: labels.map((_, index) => {
                    const colors = COLORS;
                    return colors[index % colors.length];
                })
            },
        ],
        }
    }


    /**
     * Compte les occurrences d'une clé spécifique dans un tableau d'objets.
     * @param {Array} data - Le tableau de données à traiter.
     * @param {Function} getKey - Une fonction qui extrait la clé à compter.
     * @returns {Object} - Un objet contenant les comptages.
     */
    function countOccurrences(data, getKey) {
        return data.reduce((acc, item) => {
            const keys = getKey(item);
            const keyArray = Array.isArray(keys) ? keys : [keys];
            keyArray.forEach(key => {
                acc[key] = (acc[key] || 0) + 1;
            });
            return acc;
        }, {});
    }
    


    // Préparer les données pour le graphique Bar affichant le nombre de dysfonctionnements par machine.
    const machineCounts = countOccurrences(dysfunctionsInProgress, dysfunction => dysfunction.machine.map(m => m.name));
    const machineLabels = Object.keys(machineCounts);
    const machineData = Object.values(machineCounts);


    /*
     * Configure les données pour le graphique des machines avec les options
     * @returns {Object} - Les données à utiliser pour le graphique Bar.
    */
    const barChartDataMachines = createBarChartData(machineLabels, machineData, "Machines en cours d'utilisation");
    const barChartOptionsMachine = {
        responsive: true,
        plugins: {
            legend: {
                position: 'top',
            },
        },
        scales: {
            y: {
                beginAtZero: true,
                ticks: {
                    display: false,
                },
            },
        },
    };


    // Préparer les données pour le graphique Bar affichant les motifs en cours d'utilisation.
    const defaultCounts = countOccurrences(dysfunctionsInProgress, dysfunction => dysfunction.dysfunctionDefaults.name); 
    const defaultLabels = Object.keys(defaultCounts);
    const defaultData = Object.values(defaultCounts);


    /*
     * Configure les données pour le graphique des motifs avec les motifs 
     * @returns {Object} - Les données à utiliser pour le graphique Bar.
    */
    const barChartDataDefautls = createBarChartData(defaultLabels, defaultData, "Motis en cours d'utilisation");
    const barChartOptionsDefaults = {
        indexAxis: 'y',
        elements: {
            bar: {
                borderWidth: 1,
            },
        },
        responsive: true,
        scales: {
            x: {
                ticks: {
                    display: false,
                },
            },
        },
    };


    /*
     * Prépare les données pour le graphique Doughnut affichant la répartition des dysfonctionnements avec les option
     * @returns {Object} - Les données à utiliser pour le graphique Doughnut.
     */
    const doughnutChartData = createBarChartData(['Aléas en cours', 'Aléas Validés'], [inProgressPercentage, validatedPercentage], "Dysfunctions Statistics");
    const doughnutChartOptions = {
        responsive: true,
        plugins: {
            legend: {
                position: 'top',
            },
            tooltip: {
                callbacks: {
                    label: function(tooltipItem) {
                        return `${tooltipItem.label}: ${tooltipItem.raw.toFixed(2)}%`;
                    }
                }
            },
            datalabels: {
                formatter: (value, context) => {
                    const total = context.dataset.data.reduce((sum, currentValue) => sum + currentValue, 0);
                    const percentage = ((value / total) * 100).toFixed(2);
                    return `${percentage}%`;
                },
                color: '#fff',
                font: {
                    weight: 'bold',
                    size: 16,
                }
            }
        }
    };


    
    /*
     * Rendu du composant.
     * Affiche les graphiques de statistiques et le modal de filtre.
     */
    return loading ? <Loading /> : (
        <>
            <div className="flex justify-center items-center">
                <h1>Statistiques de la semaine en cours</h1>
                <div className=" mt-6 ml-10">
                    <CustomFilterModal
                        onFormSubmit={(values) => handleFormSubmit(values)} 
                    />
                </div>
            </div>
            
            <div className="flex justify-center items-center ">
                <div className="w-1/2 p-8">
                    <Bar 
                        data={barChartDataDefautls} 
                        options={barChartOptionsDefaults} 
                    />
                </div>
                <div className="w-1/2 p-8">
                    <Bar 
                        data={barChartDataMachines} 
                        options={barChartOptionsMachine} 
                    />
                </div>
            </div>

            <div className="flex justify-center items-center ">
                <div className="w-1/2 p-8">
                    <Doughnut
                        data={doughnutChartData} 
                        options={doughnutChartOptions} 
                    />
                </div>
            </div>

            <LoadingSpinner
                spinning={spinning} 
            />
        </>
    );
}
