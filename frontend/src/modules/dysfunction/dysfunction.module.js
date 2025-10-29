import { apiRequest } from '../api';



/**
 * Requette pour réqupérer la liste des aléas
 * @returns 
 */
export async function getDysfunctionDefaults() {
    return await apiRequest('dysfunction-defaults', 'GET');
}


/**
 * Requette pour réqupérer la liste des aléas
 * @returns 
 */
export async function getDysfunctions() {
    return await apiRequest('dysfunctions', 'GET');
}

/**
 * Requete pour récupérer un aléa
 * @param {*} id 
 * @returns 
 */
export async function getDysfunctionById(id) {
    return await apiRequest(`dysfunction/details/${id}`, 'GET');
}


/**
 * Requette pour réqupérer la liste des aléas
 * @returns 
 */
export async function getDysfunctionsTypeSecurity() {
    return await apiRequest('dysfunctions-type-security', 'GET');
}



/**
 * Requête pour engistrer un nouveau aléa
 * @param {*} formulaire 
 * @returns 
 */
export async function dysfunctionCreate({ data }) 
{
    return await apiRequest('dysfunction/create', 'POST', data);
}



/**
 * Requête pour modifier ou valider un aléa à partir de l'id
 * @param {id} id dans la base de données 
 * @param {data} formulaire
 * @returns 
 */
export async function updateOrValidateDysfunction(id, data) 
{
    return await apiRequest(`dysfunction/update-validate/${id}`, 'PUT', data);
}


/**
 * Requête pour modifier ou valider un aléa à partir de l'id
 * @param {id} id dans la base de données 
 * @returns 
 */
export async function dysfunctionDelete (id) 
{
    return await apiRequest(`dysfunction/delete/${id}`, 'DELETE');
}


/**
 * Requete pour récupérer la liste des dysfonctionnements en appliquant un filtre
 * @returns $dysfunction
 */
export async function getSearchDysfunction({ data }) {
    return await apiRequest('search-dysfunction', 'POST', data);
}


/**
 * Requete pour récupérer la liste en appliquant un filtre par mot clé ou par intervalle de date
 * @returns $dysfunction 
 */
export async function getSearchDysfunctionTypeSecurity({ data }) {
    return await apiRequest('search-dysfunction-type-security', 'POST', data);
}

/**
 * Requete pour récupérer la liste en appliquant un filtre par mot clé ou par intervalle de date pour les aléas en cours
 * @returns $dysfunction 
 */
export async function getSearchDysfunctionInProgress({ data }) {
    return await apiRequest('search-dysfunction-in-progress', 'POST', data);
}

/**
 * Requete pour récupérer la liste en appliquant un filtre par mot clé ou par intervalle de date
 * @returns $dysfunction
 */
export async function findDysfunctionDataForPdfDownload({ data }) {
    return await apiRequest('filter-dysfunction-data', 'POST', data);
}