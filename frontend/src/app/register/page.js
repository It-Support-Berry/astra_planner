"use client";

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link'
import { UserOutlined } from '@ant-design/icons';
import { Form, Input, Select , Modal } from 'antd';
import { register } from '@/modules/auth/auth.api';
import CustomSubmitButton from '@/components/shared/CustomSubmitButton';
import CustomNotification from "@/components/shared/CustomNotification";



/**
 * Composant principal
 * @returns 
 */
export default function Register() {

    const router = useRouter();
    const { Option } = Select;
    const [loading, setLoading] = useState(false);


    /**
     * Vérifie si le formulaire est correcte
     * @param {*} values 
     */
    const onFinish = (values) => {
        setLoading(true);
        handleSubmit(values);
    };

    /**
     * Afficher les erreurs si on des champs vides
     * @param {*} errorInfo 
     */
    const onFinishFailed = (errorInfo) => {
    console.log('Failed:', errorInfo);
    };

    /**
     * Modal pour afficher l'erreur
     */
    const errorModale = (message) => {
        Modal.error({
            title: 'Inscription',
            content: message,
            okButtonProps: { style: { backgroundColor: 'red' } },
            onOk: () => {
                window.location.reload();
            }
        });
    };
      

    /**
     * Méthode qui envoie le contenu du formulaire en back
     * @param {*} values 
     */
    const handleSubmit = async (values) => {
        try {
            await register({ data: values });
            router.push('/');
            CustomNotification({ type: 'success', message: 'Compte', description: 'Crée avec succès.' });
        } catch (error) {
            if (error.response.status === 409) {
                errorModale('Ce matricule est déjà utilisé, veuillez choir un autre');
            }
            else{
                errorModale('Erreur lors de la création du compte');
            }
        }
    };

    return (
        <>
            <div
                style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    minHeight: '100vh',
                }}
            >
                <Form
                    name="wrap"
                    onFinish={onFinish}
                    onFinishFailed={onFinishFailed}
                    autoComplete="off"
                    style={{
                        backgroundColor: 'white',
                        margin: '0 auto',
                        boxShadow: '0 0 10px rgba(0, 0, 0, 0.2)',
                        width: '700px',
                        height: '700px',
                        marginTop: '10px',
                        borderRadius: '2%',
                    }}
                    className="flex flex-col gap-4 p-8"
                    >
                    <h1 className="text-4xl font-bold mb-8 ml-28">Création de compte</h1>
                    <Form.Item
                        label="Matricule"
                        name="matricule"
                        rules={[
                            {
                            required: true,
                            message: 'Champ obligatoire',
                            },
                        ]}
                    >
                    <Input prefix={<UserOutlined className="site-form-item-icon" />} autoFocus/>
                    </Form.Item>

                    <Form.Item
                        label="Nom"
                        name="lastname"
                        rules={[
                            {
                            required: true,
                            message: 'Champ obligatoire',
                            },
                        ]}
                    >
                        <Input />
                    </Form.Item>

                    <Form.Item
                        label="Prénom"
                        name="firstname"
                        rules={[
                            {
                            required: true,
                            message: 'Champ obligatoire',
                            },
                        ]}
                    >
                        <Input autoComplete="given-name" />
                    </Form.Item>

                    <Form.Item name="roles" label="Rôle" rules={[
                        { required: true, message: 'Champ obligatoire' 
                        }]}
                    >
                        <Select
                            placeholder="Choississez un rôle "
                            allowClear
                        >
                            <Option value="ROLE_QUALITY">Qualité</Option>
                            <Option value="ROLE_LEADER">Chef d'équipe</Option>
                            <Option value="ROLE_MAINTENANCE">Maintenance Générale</Option>
                        </Select>
                    </Form.Item>

                    <Form.Item
                        label="Password"
                        name="password"
                        rules={[
                        {
                            required: true,
                            message: 'Champ obligatoire',
                        },
                        ]}
                    >
                        <Input.Password autoComplete="current-password" />
                    </Form.Item>
        
                    <Form.Item>
                        <CustomSubmitButton
                            buttonText="Valider"
                            buttonType="submit"
                            loading={loading}
                        />  
                    </Form.Item>

                    <hr></hr>

                    <Link href="/" className="text-center font-bold text-lg">
                        Déjà inscrit ? cliquer ici 
                    </Link>
                </Form>
            </div>
        </>
    )
}