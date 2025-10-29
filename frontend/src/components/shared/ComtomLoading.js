import React from 'react';
import { Spin } from 'antd';


export default function Loading(){
    return (
        <div className='spin'>
            <Spin size="large" tip="Chargement en cours...">
                <div className="contentSpin" />
            </Spin>
        </div>
    );
}