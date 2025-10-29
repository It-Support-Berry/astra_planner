import ReportPdf from '@/components/shared/CustomReportPdf';
import userRolesModule from '@/utils/user/user';
import {
    ClearOutlined,
    ClockCircleOutlined,
    DashboardOutlined,
    FilePdfOutlined,
    HomeOutlined,
    HourglassOutlined,
    LineChartOutlined,
    LogoutOutlined,
    WarningOutlined
} from '@ant-design/icons';
import { Menu } from 'antd';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useCallback, useEffect, useMemo, useState } from 'react';




export default function MenuList() {
    const router = useRouter();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [roles, setRoles] = useState({
        isAdmin: false,
    });

    /**
     * Récuperation du role de l'utilisateur connecté pour définir les boutons 
     */
    useEffect(() => {
        setRoles({
            isAdmin: userRolesModule.isAdmin(),
        });
        
    }, []);


    /**
     * Gestion du bouton pour la déconnexion et la rédirection vers la page de connexion
     */
    const handleLogout = useCallback(() => {
        localStorage.removeItem('app_token');
        router.push('/');
    }, [router]);

    /**
     * Gestion de la redirection vers la page création d'un aléa ou sécurité 
     * @param string qui défini le type de l'action a appliquer entre aléa et sécurité
     */
    const handleMenuClick = useCallback((type) => {
        router.push(`/dysfunction/create?type=${type}`);
    }, [router]);


    /**
     * Menu de sidebar qui contient les boutons en fonction du rôle de l'utilisateur connecté
     */
    const menuItems = useMemo(() => {
        return [
            {
                key: 'home',
                label: <Link href="/home">Accueil</Link>,
                icon: <HomeOutlined />
            },
            ...(roles.isAdmin ? [
                {
                    key: 'admin',
                    label: 'Administration',
                    icon: <DashboardOutlined />,
                    onClick: () => window.open('http://127.0.0.1:8000/api/admin', '_blank')
                }
            ] : []),
            {
                key: 'dysfunctionCreate',
                label: 'Aléa',
                icon: <WarningOutlined />,
                onClick: () => handleMenuClick('dysfunction')
            },
            // ...(roles.isAdmin || roles.isLeader ? [
            //     {
            //         key: 'checklistCreate',
            //         label: <Link href="/planning/missed">Checklist</Link>,
            //         icon: <OrderedListOutlined />
            //     }
            // ] : []),
            // ...(roles.isAdmin || roles.isQuality ? [
            //     {
            //         key: 'controlCreate',
            //         label: <Link href="/control/create">Contrôle</Link>,
            //         icon: <ControlOutlined />
            //     }
            // ] : []),
            {
                key: 'leakageCreate',
                label: <Link href="/leakage/create">Fuite</Link>,
                icon: <HourglassOutlined />
            },
            {
                key: 'historical',
                label: 'Historique',
                icon: <ClockCircleOutlined />,
                children: [
                    { key: 'dysfunctions', label: <Link href="/historical/dysfunctions">Aléas</Link> },
                    // { key: 'planningsMissed', label: <Link href="/historical/plannings/missed">Checklists</Link> },
                    // { key: 'controls', label: <Link href="/historical/controls">Contrôles</Link> },
                    { key: 'listLeage', label: <Link href="/historical/leakages">Fuites</Link> },
                    // { key: 'plannings', label: <Link href="/historical/plannings">Planifications</Link> },
                    // { key: 'plans', label: <Link href="/historical/action-plans">Plans d'action</Link> },
                    // { key: 'security', label: <Link href="/historical/security">Sécurités</Link> },
                    { key: 'atelier', label: <Link href="/historical/ateliers">Tours ateliers</Link> }
                ]
            },
            {
                key: 'pdf',
                label: 'Résumé PDF',
                icon: <FilePdfOutlined />,
                onClick: () => setIsModalOpen(true)
            },
            // ...(roles.isAdmin || roles.isLeader ? [
            //     {
            //         key: 'planCreate',
            //         label: <Link href="/action-plan/create">Plan d'action</Link>,
            //         icon: <FileDoneOutlined />
            //     }
            // ] : []),
            // ...(roles.isAdmin ? [
            //     {
            //         key: 'planning',
            //         label: <Link href="/planning/create">Planification</Link>,
            //         icon: <CalendarOutlined />
            //     }
            // ] : []),
            // {
            //     key: 'securityCreate',
            //     label: 'Sécurité',
            //     icon: <SecurityScanOutlined />,
            //     onClick: () => handleMenuClick('security')
            // },
            {
                key: 'atelierCreate',
                label: <Link href="/atelier/create">Tour atelier</Link>,
                icon: <ClearOutlined />
            },
            {
                key: 'statistic',
                label: <Link href="/statistic">statistique</Link>,
                icon: <LineChartOutlined />
            },
            {
                key: 'deconnexion',
                label: 'Déconnexion',
                icon: <LogoutOutlined />,
                onClick: handleLogout
            }
        ];
    }, [roles, handleLogout, handleMenuClick]);

    return (
        <>
            <Menu 
                theme="dark" 
                className="menu-bar" 
                mode="inline" 
                items={menuItems} 
            />
            <ReportPdf 
                isModalOpen={isModalOpen} 
                handleCancel={() => setIsModalOpen(false)} 
            />
        </>
    );
};
