import axios from 'axios';

// Base URL pour toutes les requêtes API, configurée via une variable d'environnement
const baseURL = process.env.NEXT_PUBLIC_BASE_URL;

// Routes exemptées de l'authentification
const publicRoutes = ['/', '/reset-password', '/register'];
let token;

// Vérifiez si nous sommes dans l'environnement du navigateur (pour accéder à `localStorage`)
if (typeof window !== 'undefined') {
    // Vérifier si nous sommes dans l'environnement du navigateur
    token = localStorage.getItem('app_token');

    // Synchroniser le token JWT entre les onglets
    window.addEventListener('storage', (event) => {
        if (event.key === 'app_token') {
            token = event.newValue;
        }
    });
}


/**
 * Crée une instance de requête axios avec les configurations spécifiques
 * @param {object} params - Paramètres pour la requête API
 * @param {string} params.path - Chemin de l'API (URL de l'endpoint)
 * @param {string} params.method - Méthode HTTP (GET, POST, PUT, DELETE)
 * @param {object} [params.params] - Paramètres de requête à ajouter à l'URL (pour GET)
 * @param {object} [params.headers] - En-têtes HTTP supplémentaires
 * @param {object} [params.data] - Corps de la requête (pour POST, PUT)
 * @returns {object} - Instance de requête configurée pour axios
 */
export function axiosApiInstance({ path, method, params, headers = {}, data }) {
    
    if (typeof window !== 'undefined') {
        // Mettre à jour dynamiquement le token avant chaque requête
        token = localStorage.getItem('app_token');
    }

    // Prépare les en-têtes HTTP pour la requête
    const apiHeaders = {
        'Content-Type': 'application/json',
        Accept: 'application/json',
        //Authorization: `Bearer ${token}`,
        ...(publicRoutes.includes(path) ? {} : { Authorization: token ? `Bearer ${token}` : undefined }),
        ...headers
    };  

    // Crée l'objet de configuration de la requête axios
    const requestInstance = {
        method,
        params,
        url: path,
        baseURL,
        headers: apiHeaders
    };

    if ((!token && !path) || !method) {
        return {};
    }

    // Retourne l'objet de configuration de la requête avec les données si elles existent
    if (data) {
        return {
            ...requestInstance,
            data
        };
    }

    return requestInstance;
}



/**
 * Fonction générique pour effectuer des requêtes API
 * @param {string} path - Chemin de l'API
 * @param {string} method - Méthode HTTP (GET, POST, PUT, DELETE)
 * @param {object} [data] - Données à envoyer avec la requête
 * @returns {Promise} - Résultat de la requête API
 */
export async function apiRequest(path, method, data = null) {
    const request = axiosApiInstance({
        path,
        method,
        ...(data && { data })
    });

    const response = await axios.request(request);
    return response.data;
}