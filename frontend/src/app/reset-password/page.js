"use client";

import React, { useState } from "react";
import { useRouter } from 'next/navigation';
import CustomAuthForm from "@/components/shared/CustomAuthForm";
import { resetPassword } from "@/modules/auth/auth.api";
import CustomNotification from "@/components/shared/CustomNotification";


export default function ResetPasswordPage(){

    const router = useRouter();
    const [errorModal, setErrorModal] = useState('');
    const currentYear = new Date().getFullYear();


    /**
     * Traitement du formulaire pour la modificatio du mot de passe
     * @param {*} values 
     */
    const handleSubmit = async (values) => {
        try {
            await resetPassword({ data: values });
            CustomNotification({ type: 'success', message: 'Mot de passe', description: 'Modifié avec succès.' });
            router.push('/');
        }catch (error) {
            if (error.response.status === 404) {
                setErrorModal('Matricule incorrect');
            }
            else{
                setErrorModal('Erreur lors de la modification du mot de passe');
            }
        }
    };


    return(
        <>
            <CustomAuthForm
                title="Réinitialisation du mot de passe"
                buttonText="Réinitialiser"
                links={[
                  { href: "/", text: "Retour à la connexion" },
                  { href: "/register", text: "Pas encore inscrit ? ici" }
                ]}
                errorModal={errorModal}
                handleSubmit={handleSubmit}
            />
            <div className="text-center mt-[-20px] text-xs text-gray-500">
                Développé par Lansana KEITA ©{currentYear}
            </div>
        </>
    )
}