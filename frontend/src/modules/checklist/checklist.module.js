import { apiRequest } from '../api';

/**
 * Méthode pour récupérer les différentes checklist en fonction de la url donnée
 * @param {*} apiUrl 
 * @returns 
 */
export async function getChecklist(apiUrl) {
    
    return await apiRequest(apiUrl, 'GET');
}



/**
 * Requête pour engistrer une checklist
 * @param {*} formulaire 
 * @returns 
 */
export async function createPlanningChecklist({ data }) 
{
    return await apiRequest('planning-response/create', 'POST', data);
}


/**
 * Requête pour engistrer les modifications d'une checklist en cours
 * @param {*} formulaire 
 * @returns 
 */
export async function updatePlanningChecklist({ data }) 
{
    return await apiRequest('planning-response/update', 'PUT', data);
}


/**
 * Requête pour confirmer la validation d'une checklist
 * @param {*} data 
 * @returns 
 */
export async function confirmPlanningChecklist({ data }) 
{
    return await apiRequest('planning-response/confirm', 'PUT', data);
}



/**
 * Requête pour engistrer une planification oubliée
 * @param {*} formulaire 
 * @returns 
 */
export async function planningMissedCreate({ data }) 
{
    return await apiRequest('planning-response/create', 'post', data);
}