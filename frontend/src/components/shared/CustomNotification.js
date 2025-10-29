import React from 'react';
import { notification } from 'antd';

export default function CustomNotification ({ type, message, description }) {
    notification[type]({
        message,
        description,
    });

    return null;
};