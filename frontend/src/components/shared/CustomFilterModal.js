import { SearchOutlined } from '@ant-design/icons';
import { Button, DatePicker, Form, Input, Modal } from 'antd';
import locale from 'antd/es/date-picker/locale/fr_FR';
import { useState } from 'react';

export default function CustomFilterModal ({ onFormSubmit }){

    const [isModalVisible, setIsModalVisible] = useState(false);
    const [loadings, setLoadings] = useState(false);

    // Afficher la modale de filtre
    const showFilterModal = () => {
        setIsModalVisible(true);
    };

    // Fermer la modale de filtre
    const handleCancel = () => {
        setIsModalVisible(false);
        setLoadings(false);
    };

    const onFinish = (values) => {
        onFormSubmit(values);
        setIsModalVisible(false);
    };

    const handleReset = () => {
        window.location.reload();
    };

    return (
        <>
            <Button
                onClick={(e) => {
                    e.stopPropagation();
                    showFilterModal();
                }}
                loading={loadings}
                className="mb-2 flex items-center"
            >
                <SearchOutlined />Filtre
            </Button>

            <Modal
                title={<div className="text-center mb-8">Recherche par mot clé et intervalle de date</div>}
                open={isModalVisible}
                onCancel={handleCancel}
                footer={null}
            >
                <Form
                    name="wrap"
                    onFinish={onFinish}
                    autoComplete="off"
                >
                    <Form.Item
                        label="intitulé"
                        name="search"
                    >
                        <Input />
                    </Form.Item>

                    <Form.Item 
                        label="Date début" 
                        name="startDate"
                    >
                        <DatePicker
                            locale={locale}
                            placeholder='Sélectionner une date de début'
                            style={{ width: '100%' }}
                        />
                    </Form.Item>

                    <Form.Item 
                        label="Date Fin" 
                        name="endDate"
                    >
                        <DatePicker
                            locale={locale}
                            placeholder='Sélectionner une date de début'
                            style={{ width: '100%' }}
                        />
                    </Form.Item>

                    <Form.Item>
                        <div className="flex justify-end space-x-2">
                            <Button onClick={handleCancel}>
                                Annuler
                            </Button>
                            <Button htmlType="submit">
                                Appliquer le filtre
                            </Button>
                            <Button onClick={handleReset}>
                               Rénitialiser
                            </Button>
                        </div>
                    </Form.Item>
                </Form>
            </Modal>
        </>
    );
}
