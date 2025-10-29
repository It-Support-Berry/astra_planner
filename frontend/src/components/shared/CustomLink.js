import { LeftCircleOutlined } from '@ant-design/icons';
import Link from 'next/link';
import '../components.css';

export default function CustomLink({ path }) {
    return (
        <Link 
            href={path} 
            className='text-lg flex items-center'
        >
            <LeftCircleOutlined className="text-2xl" />
            <span className="ml-2">Retour</span>
        </Link>
    );
}
