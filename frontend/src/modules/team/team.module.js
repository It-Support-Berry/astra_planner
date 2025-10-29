import axios from 'axios';
import * as api from '../api';
import { apiRequest } from '../api';

/**
 * Requete pour récupérer les équipes
 * @returns 
 */
export async function getTeams() 
{
    return await apiRequest('teams', 'GET');
}