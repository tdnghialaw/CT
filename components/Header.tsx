import React from 'react';

const Header: React.FC = () => {
    return (
        <header className="bg-white shadow-md">
            <div className="container mx-auto px-4 py-6 md:px-8">
                <h1 className="text-3xl font-bold text-gray-800 tracking-tight">
                    Quản Lý Chi Tiêu <span className="text-indigo-600">Gia Đình</span>
                </h1>
                <p className="text-gray-500 mt-1">Bảng điều khiển tài chính cá nhân của bạn</p>
            </div>
        </header>
    );
};

export default Header;