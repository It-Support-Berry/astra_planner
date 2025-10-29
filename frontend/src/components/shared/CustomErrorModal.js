import { Modal } from 'antd';

export function CustomErrorModal({ content, router  }) {
    return Modal.error({
        title: 'Erreur',
        content: content,
        okButtonProps: { style: { backgroundColor: 'red' } },
        okText: 'Accueil',
        onOk: () => router.push('/home'),
        closable: true,
    });
}
