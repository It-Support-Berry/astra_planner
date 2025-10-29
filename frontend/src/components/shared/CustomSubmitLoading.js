import React, { useState } from 'react';
import { Spin } from 'antd';

// Hook pour gérer l'état du chargement
export const useLoading = () => {
    const [spinning, setSpinning] = useState(false);
    const showLoader = async (values = null, handleFormSubmitCallback) => {
        setSpinning(true);
        try {
            const response = await handleFormSubmitCallback(values);
            return response;
        } finally {
            setSpinning(false);
        }
    };

    return { spinning, showLoader };
};

// Composant Spinner réutilisable
export const LoadingSpinner = ({ spinning,  }) => {
    return (
        <Spin 
            spinning={spinning} 
            fullscreen size="large"  
        />
    );
};
