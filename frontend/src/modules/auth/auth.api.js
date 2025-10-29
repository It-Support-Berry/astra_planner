import { apiRequest } from '../api';


/**
 * Méthode pour la créationd de compte
 * @param {*} data 
 * @returns 
 */
export async function register({ data }) {
    return await apiRequest('register', 'POST', data);
}

/**
 * Méthode pour la connexion
 * @param {*} data 
 * @returns 
 */
export async function login({ data }) {
    const response = await apiRequest('login', 'POST', data);
    localStorage.setItem('app_token', response.token);
    return response.data;
}

/**
 * Modifier le mot de passe d'un utilisateur
 * @param {*}  
 * @returns 
 */
export async function resetPassword({ data }) {
    
    return await apiRequest('reset-password', 'PUT', data);
}