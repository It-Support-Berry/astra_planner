"use client";


import React, { useState } from "react";
import { useRouter } from 'next/navigation';
import { login } from "@/modules/auth/auth.api";
import CustomAuthForm from "@/components/shared/CustomAuthForm";




/**
 * Page pour effectuer la connexion
 * @returns Méthode principale
 */
export default function Login() {

  const router = useRouter();
  const [errorModal, setErrorModal] = useState('');

  /**
   * Méthode qui s'occupe du traitement vers le back
   * @param {*} values
   */
  const handleSubmit = async (values) => {
    try {
      await login({ data: values });
      router.push('/home');
    } catch (error) {
      if (error.response.status === 401) {
        setErrorModal('Matricule ou mot de passe incorrect');
      }
      else{
        setErrorModal('Erreur lors de la connexion');
      }
    }
  };

  return (
    <>
      <CustomAuthForm 
        title="Connexion"
        buttonText="Valider"
        links={[
          { href: "/register", text: "Pas encore inscrit ? ici" },
          { href: "/reset-password", text: "Mot de passe oublié ? ici" }
        ]}
        errorModal={errorModal}
        handleSubmit={handleSubmit}
      />
    </>
  );
}
