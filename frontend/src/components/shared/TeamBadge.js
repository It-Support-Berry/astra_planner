import React from 'react';

export default function TeamBadge({ team }) {
    const teamClasses = {
        Matin: 'bg-yellow-500 text-white',
        Soir: 'bg-orange-500 text-white',
        Nuit: 'bg-blue-500 text-white',
        'Week-end': 'bg-green-500 text-white'
    };

    const classes = teamClasses[team.name] || 'bg-gray-500 text-white';

    return (
        <div className={`px-2 py-1 rounded ${classes}`}>
            {team.name}
        </div>
    );
}
