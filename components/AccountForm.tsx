import React, { useState } from 'react';

interface AccountFormProps {
    onAddAccount: (name: string) => void;
}

const AccountForm: React.FC<AccountFormProps> = ({ onAddAccount }) => {
    const [name, setName] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!name.trim()) {
            alert('Tên tài khoản không được để trống.');
            return;
        }
        onAddAccount(name);
        setName('');
    };

    return (
        <form onSubmit={handleSubmit} className="flex gap-2 mt-4">
            <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Tên Tài Khoản Mới"
                className="flex-grow px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
                required
            />
            <button
                type="submit"
                className="px-4 py-2 bg-indigo-600 text-white rounded-lg font-semibold hover:bg-indigo-700 transition-colors duration-300 shadow"
            >
                Thêm
            </button>
        </form>
    );
};

export default AccountForm;