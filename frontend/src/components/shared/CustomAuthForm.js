/**
 * Formulaire utilisé pour la page de connexion et la page pour renitialiser le mot de passe
 */
import React, { useEffect, useState } from 'react';
import { Form, Input, Modal } from 'antd';
import Link from 'next/link';
import { UserOutlined } from "@ant-design/icons";
import CustomSubmitButton from './CustomSubmitButton';

export default function CustomAuthForm ({ title, buttonText, links, errorModal, handleSubmit }){

    const [loading, setLoading] = useState(false);


    // Affiche la modal d'erreur lorsqu'une erreur est fournie
    useEffect(() => {
        if (errorModal) {
            Modal.error({
                title: 'Erreur',
                content: errorModal,
                okButtonProps: { style: { backgroundColor: 'red' } },
                onOk: () => {
                    window.location.reload();
                }
            });
        }
    }, [errorModal]);


    /**
     * Quand le formulaire n'est pas rempli correctement
     * @param {*} errorInfo
     */
    const onFinishFailed = (errorInfo) => {
        console.log("Failed:", errorInfo);
    };

    /**
     * Quand le formulaire est soumis avec les valeurs
     * @param {*} values 
     */
    const onFinish = (values) => {
        setLoading(true);
        handleSubmit(values);
    };
    

    return(
        <div
            style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                minHeight: "100vh",
            }}
        >
            <Form
                name="auth-form"
                onFinish={onFinish}
                onFinishFailed={onFinishFailed}
                autoComplete="off"
                style={{
                    backgroundColor: "white",
                    margin: "0 auto",
                    boxShadow: "0 0 10px rgba(0, 0, 0, 0.2)",
                    width: "700px",
                    height: "550px",
                    marginTop: "10px",
                    borderRadius: "2%",
                }}
                className="flex flex-col gap-4 p-8"
            >
                <h1 className="text-4xl font-bold mb-8">{title}</h1>
                <Form.Item
                    label="Matricule"
                    name="matricule"
                    rules={[
                    {
                        required: true,
                        message: "Champ obligatoire",
                    }]}
                >
                    <Input 
                        prefix={<UserOutlined className="site-form-item-icon" />} 
                        autoComplete="off"
                        autoFocus
                    />
                </Form.Item>

                <Form.Item
                    label="Password"
                    name="password"
                    rules={[
                    {
                        required: true,
                        message: "Champ obligatoire",
                    },
                    ]}
                >
                    <Input.Password autoComplete="new-password"/>
                </Form.Item>

                <Form.Item >
                    <CustomSubmitButton
                    buttonText={buttonText}
                    buttonType="submit"
                    loading={loading}
                    />
                </Form.Item>

                <hr />

                <div className="flex justify-between">
                    {links.map((link, index) => (
                    <Link key={index} href={link.href} className="font-bold">
                        {link.text}
                    </Link>
                    ))}
                </div>
            </Form>
        </div>
        
    );
};