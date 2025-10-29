import '../components.css';

import React from 'react';
import { Button } from 'antd';

export default function CustomSubmitButton({ onSubmit, buttonText, loading}){

    return(
        <div className='buttonForm'>
            <Button
                name='button'
                type="primary"
                htmlType="submit"
                onClick={onSubmit}
                loading={loading}
            >
                {buttonText}
            </Button>
        </div>
    );
}