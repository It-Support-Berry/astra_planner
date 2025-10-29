import { apiRequest } from '../api';


/**
 * Requete pour récupérer la liste des planinfication validées
 * @returns $planning
 */
export async function getPlanningConfirm() {
    return await apiRequest('planning-confirm', 'GET');
}


/**
 * Requete pour récupérer une ancienne planification
 * @param {*} id 
 * @returns 
 */
export async function getPlanningById(id) {
    return await apiRequest(`planning/${id}`, 'GET');
}


/**
 * Requete pour récupérer la liste des planinfication oubliées
 * @returns $planning
 */
export async function getPlanningMissed() {
    return await apiRequest('planning-missed', 'GET');
}


/**
 * Requete pour récupérer la liste des motif de la planification
 * @returns 
 */
export async function getPlanningPurpose() {
    return await apiRequest('planning-purpose', 'GET');
}


/**
 * Requête pour engistrer une planification 
 * @param {*} formulaire 
 * @returns 
 */
export async function planningCreate({ data }) 
{   
    return await apiRequest('planning/create', 'POST', data);
}




/**
 * Requête pour modifier une planification à partir de l'id
 * @param {id} id
 * @param {data} formulaire
 * @returns 
 */
export async function planningUpdate(id, data) 
{
    return await apiRequest(`planning/update/${id}`, 'PUT', data);
}


/**
 * Requête pour valider une planification sans checklist à partir de l'id
 * @param {id} id
 * @param {data} formulaire
 * @returns 
 */
export async function planningValidate(id, data) 
{
    return await apiRequest(`planning/validate/${id}`, 'PUT', data);
}


/**
 * Requête pour supprimer une planification à partir de l'id
 * @param {id} id 
 * @returns 
 */
export async function planningDelete(id) 
{   
    return await apiRequest(`planning/delete/${id}`, 'DELETE');
}

/**
 * Requete pour récupérer la liste en appliquant un filtre
 * @returns $planning
 */
export async function getSearchPlannings({ data }) {
    return await apiRequest('search-planning', 'POST', data);
}


/**
 * Requete pour récupérer la liste en appliquant un filtre
 * @returns $planning
 */
export async function getSearchPlanningsMissed({ data }) {
    return await apiRequest('search-planning-missed', 'POST', data);
}