import * as api from '../api';


/**
 * Requête pour récupérer la liste des contrôles en cours d'utilisation
 * @returns 
 */
export async function getControlsInProgress() {
    return await api.apiRequest('/controls-in-progess', 'GET');
}



/**
 * Requête pour récupérer la liste des aléas en cours d'utilisation
 * @returns 
 */
export async function getDysfunctionsInProgress() {
    return await api.apiRequest('/dysfunctions-in-progess', 'GET');
}



/**
 * Requête pour récupérer la liste des planification en cours d'utilisation
 * @returns 
 */
export async function getPlanningsInProgress() {
    return await api.apiRequest('/plannings-in-progress', 'GET');
}

/**
 * Requête pour récupérer la liste des planification en cours d'utilisation
 * @returns 
 */
export async function getPlanningsToConfirm() {
    return await api.apiRequest('/planning-to-confirm', 'GET');
}


/**
 * Requête pour récupérer la liste des fuites en cours d'utilisation
 * @returns 
 */
export async function getLeakageInProgress() {
    return await api.apiRequest('/leakage-in-progess', 'GET');
}