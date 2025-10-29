import { apiRequest } from '../api';


/**
 * Réquête pour récupérer la liste utilisée pour effectuer un tour atelier
 * @returns 
 */
export async function getAteliersCheklists() 
{
    return await apiRequest('atelier-checklists', 'GET');
}



/**
 * Requête pour créer un nouveau tour d'atelier
 * @param {*} data 
 * @returns 
 */
export async function CreateAtelier({ data }) 
{
    return await apiRequest('atelier/create', 'POST', data);
}


/**
 * Réquête pour récupérer la liste des tours effectués (Nouveaux)
 * 
 * @returns 
 */
export async function getAteliers() 
{
    return await apiRequest('atelier', 'GET');
}


/**
 * Requête pour récupérer les détails d'un tour atelier
 * @param {*} id 
 * @returns 
 */
export async function getAtelierById(id) 
{
    return await apiRequest(`atelier/${id}`, 'GET');
}


/**
 * Requete pour récupérer la liste en appliquant un filtre
 * @param {*} data
 * @returns 
 */
export async function getSearchAteliers({ data }) 
{
    return await apiRequest('search-ateliers', 'POST', data);
}