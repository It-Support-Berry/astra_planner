/*
* Cette fonction récupère les rôles de l'utilisateur à partir du token stocké dans le localStorage.
* Le token est décodé pour extraire les rôles, s'ils existent.
* Si le token est valide et peut être décodé, les rôles extraits sont renvoyés.
* Sinon, une liste vide est renvoyée.
*/
const getUserRoles = () => {
    // Vérifie si le code s'exécute côté client (dans le navigateur)
    const token = typeof window !== 'undefined' ? localStorage.getItem('app_token') : null;
    let roles = [];

    // Si un token est présent, tente de décoder les rôles
    if (token) {
        try {
            const decodedToken = JSON.parse(atob(token.split('.')[1]));
            roles = decodedToken.roles || [];
        } catch (error) {
            console.error("Erreur lors du décodage du token :", error);
        }
    }

    return roles;
};


/*
* Cette fonction vérifie si l'utilisateur possède un rôle spécifique.
* Elle utilise la fonction getUserRoles pour obtenir les rôles de l'utilisateur.
* Elle vérifie ensuite si le rôle donné est inclus dans la liste des rôles.
* 
* @param {string} roleToCheck - Le rôle à vérifier.
* @returns {boolean} - Retourne true si l'utilisateur a le rôle, sinon false.
*/
const hasRole = (roleToCheck) => {
    const roles = getUserRoles();
    return roles.includes(roleToCheck);
};

const isAdmin = () => hasRole('ROLE_ADMIN');
const isQuality = () => hasRole('ROLE_QUALITY');
const isLeader = () => hasRole('ROLE_LEADER');
const isMaintenance = () => hasRole('ROLE_MAINTENANCE');


/*
* Module exporté qui regroupe toutes les fonctions liées aux rôles utilisateur.
* Il permet d'accéder facilement à la gestion des rôles dans toute l'application.
*/
const userRolesModule = {
    getUserRoles,
    isAdmin,
    isQuality,
    isLeader,
    isMaintenance,

};

export default userRolesModule;
