import axios from 'axios';
import * as api from '../api';
import { apiRequest } from '../api';

/**
 * Requete pour récupérer la liste des plans d'action
 * @returns 
 */
export async function getActionPlan() 
{
    return await apiRequest('action-plans', 'GET');
}

/**
 * Requette pour récupérer un détail de plan d'action
 * @param {id} int
 * @returns 
 */
export async function getActionPlanById(id) 
{
    return await apiRequest(`action-plan/${id}`, 'GET');
}



/**
 * Requête pour engistrer un nouveau plan d'action
 * @param {*} formulaire 
 * @returns 
 */
export async function getActionPlanCreate({ data }) 
{
    return await apiRequest('action-plan-create', 'POST', data);
}

/**
 * Requete pour récupérer la liste en appliquant un filtre
 * @returns $plan d'action
 */
export async function getSearchActionPlans({ data }) {
    return await apiRequest('search-action-plan', 'POST', data);
}