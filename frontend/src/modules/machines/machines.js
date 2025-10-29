import { apiRequest } from '../api';

/**
 * Requete pour récupérer la liste des machines
 * @returns 
 */
export async function getMachines() 
{
    return await apiRequest('machines', 'GET');
}