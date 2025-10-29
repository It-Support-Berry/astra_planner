import { Form, Input, Select } from 'antd';

// Ce composant permet de d'afficher les champs en commun de la création du plan d'action, d'un aléa et la validation d'un aléa
export default function ActionPlanAndDysfunctionForm({ machines, teams }) {

    // Hook pour gérer les différents états dans le composant 
    const {Option } = Select;
    const {TextArea } = Input;

    return (
        <>
            <Form.Item 
                name="machine" 
                label="Machine" 
                rules={[{ required: true, message: 'Champ obligatoire' }]}
            >
                <Select 
                    mode="tags"
                    placeholder="Sélectionner une machine"
                    showSearch
                    filterOption={(input, option) =>
                        option.children.toLowerCase().indexOf(input.toLowerCase()) >= 0
                    }
                >
                    {machines.map((machine) => (
                        <Option key={machine.id} value={machine.id.toString()}>
                            {machine.name}
                        </Option>
                    ))}
                </Select>
            </Form.Item>

            <Form.Item 
                name="team" 
                label="Equipe" rules={[
                { required: true, message: 'Champ obligatoire' }]}
            >
                <Select placeholder="Sélectionner une équipe ">
                    {teams.map((team) => (
                        <Option key={team.id} value={team.id}>
                            {team.name}
                        </Option>
                    ))}
                </Select>
            </Form.Item>

            <Form.Item 
                label="Défaut" 
                name="defaults"
                rules={[
                    {
                        required: true,
                        message: 'Champ obligatoire',
                    },
                    {
                        min: 5,
                        message: 'Minimum 5 caractères!',
                    },
                ]}
            >
                <TextArea
                    rows={6} 
                    showCount
                    maxLength={250}
                />
            </Form.Item>

            <Form.Item 
                label="Solution" 
                name="solution"
            >
                <TextArea 
                    rows={6} 
                    showCount
                    maxLength={250}
                />
            </Form.Item>
        </>
    );
}