"use client";

import { useRouter } from 'next/navigation';
import { MenuFoldOutlined, MenuUnfoldOutlined, SearchOutlined } from '@ant-design/icons';
import { Button, Layout, Input, message } from 'antd';
import PropTypes from 'prop-types';
import { useState } from 'react';
import MenuList from './MenuList';
import Logo from './logo';
import './sidebar.css';

const { Header, Sider, Content } = Layout;
Sidebar.propTypes = {
    children: PropTypes.node
};

export default function Sidebar({ children }) {

    const router = useRouter();
    const [collapsed, setCollapsed] = useState(false);
    const { Search } = Input;
    const [messageApi, contextHolder] = message.useMessage();

    // Effectuer une recherche quand l'input n'est pas vide 
    const onFinish = (data) => {
        // Afficher un message d'erreur si le champs vide
        if (!data) {
            messageApi.open({
                type: 'error',
                content: 'Aucune donnée fournie pour la recherche.',
            });
        }
        else{
            const values = { search: data };
            const params = new URLSearchParams(values).toString();
            if (window.location.pathname === '/research') {
                // Forcer le rechargement de la page si déjà sur /research
                window.location.href = `/research?${params}`;
            } else {
                router.push(`/research?${params}`);
            }
        }
    };

    return (
        <>
            <Layout>
                <Sider collapsed={collapsed} collapsible className="sidebar" trigger={null}>
                    <Logo />
                    <MenuList />
                </Sider>
                <Layout >
                    <Header className="header">
                        <div className="flex items-center justify-between mt-3">
                            <Button
                                name='button'
                                type="text"
                                onClick={() => setCollapsed(!collapsed)}
                                icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
                            />
                            <Search 
                                name='search'
                                placeholder="Rechercher un mot" 
                                size="large"
                                onSearch={onFinish} 
                                enterButton={<Button className="custom-search-button"><SearchOutlined /></Button>}
                                className="w-72"
                            />
                        </div>
                    </Header>
                    <Content className="content">{children}</Content>
                </Layout>
            </Layout>
            {contextHolder}
        </>
    );
}