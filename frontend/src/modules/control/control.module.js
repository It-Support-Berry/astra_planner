import { apiRequest } from '../api';


/**
 * Requête pour récupérer la liste des nouveaux controles confirmés
 * @returns 
 */
export async function getControls() {
    return await apiRequest('controls', 'GET');
}

/**
 * Requête pour récupérer les détails d'un contrôle qui sera utilisé 
 * pour la page de détail des anciens et la page de modification par ID
 * @param {*} id 
 * @returns 
 */
export async function getControlById(id) 
{
    return await apiRequest(`control/${id}`, 'GET');
}


/**
 * Requête pour récupérer la liste des défauts de contrôle
 * @returns 
 */
export async function getControlDefault() 
{
    return await apiRequest('control-default', 'GET');
}

/**
 * Requête pour engistrer un nouveau controle
 * @param {*} formulaire 
 * @returns 
 */
export async function controlCreate({ data }) 
{
    return await apiRequest('control/create', 'POST', data);
}

/**
 * Requête pour modifier un controle à partir de l'id
 * @param {id} id dans la base de données 
 * @param {data} formulaire
 * @returns 
 */
export async function controlUpdate(id, data) 
{
    return await apiRequest(`control/update/${id}`, 'PUT', data);
}


/**
 * Requête pour valider un controle à partir de l'id avec le role Chef d'équipe
 * @param {id} id dans la base de données 
 * @param {data} formulaire
 * @returns 
 */
export async function controlValidate(id, data) 
{   
    return await apiRequest(`control/validate/${id}`, 'PUT', data);
}


/**
 * Requête pour valider un controle à partir de l'id avec le role Chef d'équipe
 * @param {id} id dans la base de données 
 * @param {data} formulaire
 * @returns 
 */
export async function confirmControlValidate(id) 
{   
    return await apiRequest(`control/confirm/${id}`, 'PUT');
}


/**
 * Requête pour supprimer un controle à partir de l'id
 * @param {id} id dans la base de données 
 * @returns 
 */
export async function controlDelete(id) 
{   
    return await apiRequest(`control/delete/${id}`, 'DELETE');
}


/**
 * Requete pour récupérer la liste en appliquant un filtre pour obtenir un pdf dans l'historique
 * @returns $controls
 */
export async function getSearchControls({ data }) {
    return await apiRequest('search-control', 'POST', data);
}


/**
 * Requete pour récupérer la liste des controles selon le nombre de jours souhaité
 * @returns $control
 */
export async function findControlDataForPdfDownload({ data }) {
    return await apiRequest('filter-control-data', 'POST', data);
}