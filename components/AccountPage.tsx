
import React, { useState, useEffect } from 'react';
import type { ToastData } from '../types';

interface AccountPageProps {
    user: {
        id: string;
        name: string;
        email: string;
        avatarUrl: string;
        memberSince: string;
    };
    onUpdateUser: (user: AccountPageProps['user']) => void;
    addToast: (message: string, type?: ToastData['type']) => void;
}

const InfoRow: React.FC<{ label: string; value: string; isEditing?: boolean; onChange?: (value: string) => void; name: 'name' | 'email' }> = ({ label, value, isEditing, onChange, name }) => (
    <div className="py-4 sm:grid sm:grid-cols-3 sm:gap-4 sm:items-center">
        <dt className="text-sm font-medium text-neutral-500 dark:text-neutral-400">{label}</dt>
        <dd className="mt-1 text-sm text-neutral-900 dark:text-neutral-100 sm:mt-0 sm:col-span-2">
            {isEditing ? (
                <input
                    type={name === 'email' ? 'email' : 'text'}
                    name={name}
                    value={value}
                    onChange={(e) => onChange?.(e.target.value)}
                    className="w-full p-2 bg-white dark:bg-neutral-700 border border-neutral-300 dark:border-neutral-600 rounded-lg focus:ring-2 focus:ring-primary"
                />
            ) : (
                value
            )}
        </dd>
    </div>
);

export const AccountPage: React.FC<AccountPageProps> = ({ user, onUpdateUser, addToast }) => {
    const [isEditing, setIsEditing] = useState(false);
    const [formData, setFormData] = useState(user);
    const [avatar, setAvatar] = useState(user.avatarUrl);

    useEffect(() => {
        setFormData(user);
        setAvatar(user.avatarUrl);
    }, [user]);

    const handleInputChange = (field: 'name' | 'email', value: string) => {
        setFormData(prev => ({ ...prev, [field]: value }));
    };

    const handleSaveChanges = () => {
        onUpdateUser(formData);
        setIsEditing(false);
    };

    const handleCancel = () => {
        setFormData(user);
        setIsEditing(false);
    }
    
    const handlePhotoChange = () => {
        // This is a simulation. In a real app, you'd open a file dialog.
        const newAvatarId = Math.random().toString(36).substring(7);
        const newAvatarUrl = `https://i.pravatar.cc/100?u=${newAvatarId}`;
        setAvatar(newAvatarUrl);
        setFormData(prev => ({ ...prev, avatarUrl: newAvatarUrl }));
        addToast('Photo updated! Click "Save Changes" to confirm.');
        if (!isEditing) setIsEditing(true);
    };

    return (
        <div className="space-y-6">
            <h1 className="text-2xl md:text-3xl font-bold text-neutral-900 dark:text-neutral-100">Account Information</h1>
            
            <div className="bg-white dark:bg-neutral-800 rounded-2xl shadow-sm">
                <div className="p-6 flex items-center gap-6 border-b border-neutral-200 dark:border-neutral-700">
                    <img src={avatar} alt="User Avatar" className="w-20 h-20 rounded-full"/>
                    <div>
                        <h2 className="text-xl font-bold text-neutral-900 dark:text-neutral-100">{formData.name}</h2>
                        <p className="text-neutral-500 dark:text-neutral-400">{formData.email}</p>
                        <button onClick={handlePhotoChange} className="mt-2 text-sm font-semibold text-primary hover:underline">Change Photo</button>
                    </div>
                </div>
                <div className="p-6">
                    <h3 className="text-lg font-bold text-neutral-900 dark:text-neutral-100 mb-2">Personal Details</h3>
                    <dl className="divide-y divide-neutral-200 dark:divide-neutral-700">
                        <InfoRow label="Full Name" name="name" value={formData.name} isEditing={isEditing} onChange={(val) => handleInputChange('name', val)} />
                        <InfoRow label="Email Address" name="email" value={formData.email} isEditing={isEditing} onChange={(val) => handleInputChange('email', val)} />
                        <InfoRow label="Member Since" name="name" value={new Date(user.memberSince).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })} />
                    </dl>
                </div>
                 <div className="p-6 bg-neutral-50 dark:bg-neutral-700/50 rounded-b-2xl text-right">
                    {isEditing ? (
                        <>
                            <button onClick={handleCancel} className="px-4 py-2 border border-neutral-300 dark:border-neutral-600 rounded-lg font-semibold text-sm text-neutral-700 dark:text-neutral-200 hover:bg-neutral-100 dark:hover:bg-neutral-600 transition-colors mr-2">
                                Cancel
                            </button>
                            <button onClick={handleSaveChanges} className="px-4 py-2 bg-primary text-white rounded-lg font-semibold hover:bg-primary/90 transition-colors text-sm">
                                Save Changes
                            </button>
                        </>
                    ) : (
                        <button onClick={() => setIsEditing(true)} className="px-4 py-2 border border-neutral-300 dark:border-neutral-600 rounded-lg font-semibold text-sm text-neutral-700 dark:text-neutral-200 hover:bg-neutral-100 dark:hover:bg-neutral-600 transition-colors">
                            Edit Profile
                        </button>
                    )}
                </div>
            </div>

            <div className="bg-white dark:bg-neutral-800 rounded-2xl shadow-sm p-6">
                 <h3 className="text-lg font-bold text-neutral-900 dark:text-neutral-100 mb-4">Security</h3>
                 <div className="flex justify-between items-center py-3 border-b border-neutral-200 dark:border-neutral-700">
                    <div>
                        <p className="font-medium text-neutral-800 dark:text-neutral-100">Password</p>
                        <p className="text-sm text-neutral-500 dark:text-neutral-400">Last changed on {new Date('2024-05-01').toLocaleDateString()}</p>
                    </div>
                    <button onClick={() => addToast('Security feature coming soon!')} className="text-sm font-semibold text-primary hover:underline">Change</button>
                 </div>
                 <div className="flex justify-between items-center py-3">
                    <div>
                        <p className="font-medium text-neutral-800 dark:text-neutral-100">Two-Factor Authentication</p>
                        <p className="text-sm text-neutral-500 dark:text-neutral-400">Keep your account extra secure.</p>
                    </div>
                     <button className="px-4 py-2 bg-green-100 text-green-700 rounded-lg font-semibold text-sm cursor-not-allowed">Enabled</button>
                 </div>
            </div>
        </div>
    );
};
