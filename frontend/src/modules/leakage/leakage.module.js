import { apiRequest } from '../api';

/**
 * Requête pour récupérer la liste des fuites coonfirmées
 * @returns 
 */
export async function getLeakages() {
    return await apiRequest('leakage-confirm', 'GET');
}

/**
 * Requête pour récupérer les détails à partir de l'id
 * @param {id} id dans la base de données 
 * @returns 
 */
export async function getLeakageById(id) 
{   
    return await apiRequest(`leakage/${id}`, 'GET');
}



/**
 * Requête pour récupérer la checklist a afficher pour le traitement de fuite
 * @returns 
 */
export async function getLeakageChecklist() {
    return await apiRequest('leakage-checklist', 'GET');
}


/**
 * Requête pour d"clarer unefuite
 * @returns 
 */
export async function leakageCreate({ data }) {
    return await apiRequest('leakage/create', 'POST', data);
}

/**
 * méthode pour mettre a jour les informations d'une fuite
 * @param data 
 * @returns 
 */
export async function leakageUpdate({data}) 
{   
    return await apiRequest('leakage/update', 'PUT', data);
}


/**
 * Requete pour récupérer la liste en appliquant un filtre pour obtenir un pdf dans l'historique
 * @returns $leakage
 */
export async function getSearchLeakages({ data }) {
    return await apiRequest('search-leakage', 'POST', data);
}

/**
 * Requête pour supprimer à partir de l'id
 * @param {id} id dans la base de données 
 * @returns 
 */
export async function leakageDelete(id) 
{   
    return await apiRequest(`leakage/delete/${id}`, 'DELETE');
}