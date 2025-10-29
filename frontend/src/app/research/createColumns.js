import React from 'react';
import { Input } from 'antd'; 
import { format } from 'date-fns';
const { TextArea } = Input;

const CustomColumns = ({ name, value }) => (
    <TextArea
        name={name}
        className='text-center'
        value={value}
        readOnly
        autoSize={{ minRows: 1, maxRows: 4 }}
        style={{ overflowY: 'auto', maxHeight: '50px' }}
    />
);

const commonColumns = {
    machine: {
        title: 'Machine',
        dataIndex: 'machine',
        width: 100,
        align: 'center',
        render: (machine) => {
            let machineNames;
            if (Array.isArray(machine)) {
                machineNames = machine.map(m => m.name).join(', ');
            } else {
                machineNames = machine.name;
            }
            return <CustomColumns name='machine' value={machineNames} />;
        },
    },
    defaults: {
        title: 'Défaut',
        dataIndex: 'defaults',
        align: 'center',
        width: 250,
        render: (defaults) => <CustomColumns name='defaults' value={defaults} />,
    },
    solution: {
        title: 'Solution',
        dataIndex: 'solution',
        align: 'center',
        width: 250,
        render: (solution) => <CustomColumns name='solution' value={solution} />,
    },
    team: {
        title: 'Équipe',
        dataIndex: 'team',
        width: 70,
        align: 'center',
        render: (team) => team.name,
    },
    updatedAt: {
        title: 'Date de validation',
        dataIndex: 'updatedAt',
        width: 100,
        align: 'center',
        render: (updatedAt) => format(new Date(updatedAt), "dd/MM/yyyy 'à' HH:mm:ss"),
    },
    createdAt: {
        title: 'Date de validation',
        dataIndex: 'createdAt',
        width: 100,
        align: 'center',
        render: (createdAt) => format(new Date(createdAt), "dd/MM/yyyy 'à' HH:mm:ss"),
    }
};

const columnConfigurations = {
    control: [
        commonColumns.machine,
        { title: 'Moule', dataIndex: 'mold', width: 100, align: 'center' },
        { title: 'Teinte', dataIndex: 'tint', width: 100, align: 'center' },
        { title: 'Article', dataIndex: 'article', width: 100, align: 'center' },
        commonColumns.team,
        commonColumns.updatedAt
    ],
    plan: [
        commonColumns.machine,
        commonColumns.defaults,
        commonColumns.solution,
        commonColumns.team,
        commonColumns.createdAt
    ],
    dysfunction: [
        commonColumns.machine,
        commonColumns.defaults,
        commonColumns.solution,
        commonColumns.team,
        commonColumns.updatedAt
    ],
    atelier: [
        {
            title: 'Opérateur',
            dataIndex: 'user',
            width: 80,
            align: 'center',
            render: (user) => (user ? `${user.firstname} ${user.lastname}` : ''),
        },
        {
            title: 'Description',
            dataIndex: 'description',
            width: 140,
            align: 'center',
            render: (description) => (!description || description.trim() === '' ? <div>Aucune description</div> : <CustomColumns name='description' value={description} />)
        },
        commonColumns.createdAt
    ],
    leakage: [
        commonColumns.machine,
        commonColumns.team,
        {
            title: 'Description',
            dataIndex: 'description',
            width: 130,
            align: 'center',
            render: (description) => (!description || description.trim() === '' ? <div>Aucune description</div> : <CustomColumns name='description' value={description} />)
        },
        commonColumns.updatedAt
    ],
    planning: [
        commonColumns.machine,
        {
            title: 'Motif',
            dataIndex: 'planningPurpose',
            width: 100,
            align: 'center',
            render: (planningPurpose) => (typeof planningPurpose === 'object' ? planningPurpose.description : planningPurpose),
        },
        commonColumns.team,
        {
            title: 'Opérateur',
            dataIndex: 'userValidator',
            width: 100,
            align: 'center',
            render: (userValidator) => (userValidator ? `${userValidator.firstname} ${userValidator.lastname}` : ''),
        },
        commonColumns.updatedAt
    ],
    security: [
        {
            title: 'Opérateur',
            dataIndex: 'user',
            align: 'center',
            width: 100,
            render: (user) => (user ? `${user.firstname} ${user.lastname}` : ''),
        },
        commonColumns.solution,
        commonColumns.createdAt
    ]
};

export const createColumns = (type) => columnConfigurations[type] || [];
