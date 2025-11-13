
import React from 'react';
import { MOCK_PLATFORM_USERS } from '../../constants';
import type { PlatformUser } from '../../types';
import { MoreHorizontalIcon, TrashIcon } from '../icons/Icons';

const StatusBadge: React.FC<{ status: PlatformUser['status'] }> = ({ status }) => {
    const baseClasses = "px-2 py-1 text-xs font-semibold rounded-full";
    if (status === 'Active') return <span className={`${baseClasses} bg-green-500/20 text-green-300`}>Active</span>;
    if (status === 'Inactive') return <span className={`${baseClasses} bg-neutral-500/20 text-neutral-300`}>Inactive</span>;
    if (status === 'Suspended') return <span className={`${baseClasses} bg-red-500/20 text-red-300`}>Suspended</span>;
    return null;
}

export const UserManagementPage: React.FC = () => {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-white">User Management</h1>
       <div className="bg-neutral-800 rounded-xl shadow-lg overflow-hidden">
            <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                    <thead className="bg-neutral-700/50">
                        <tr>
                            <th className="p-4 font-semibold">User</th>
                            <th className="p-4 font-semibold">Status</th>
                            <th className="p-4 font-semibold text-right">Total Value (TVL)</th>
                            <th className="p-4 font-semibold">Last Login</th>
                            <th className="p-4 font-semibold text-center">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-neutral-700">
                        {MOCK_PLATFORM_USERS.map(user => (
                            <tr key={user.id} className="hover:bg-neutral-700/50">
                                <td className="p-4">
                                    <div className="flex items-center gap-3">
                                        <img src={user.avatarUrl} alt={user.name} className="w-10 h-10 rounded-full" />
                                        <div>
                                            <p className="font-bold text-white">{user.name}</p>
                                            <p className="text-neutral-400">{user.email}</p>
                                        </div>
                                    </div>
                                </td>
                                <td className="p-4"><StatusBadge status={user.status} /></td>
                                <td className="p-4 font-mono text-right text-white">${user.totalValue.toLocaleString()}</td>
                                <td className="p-4 text-neutral-300">{new Date(user.lastLogin).toLocaleString()}</td>
                                <td className="p-4 text-center">
                                    <div className="inline-flex rounded-lg border border-neutral-600">
                                        <button className="px-3 py-2 hover:bg-neutral-700 rounded-l-lg"><MoreHorizontalIcon className="w-5 h-5 text-neutral-400" /></button>
                                        <button className="px-3 py-2 hover:bg-neutral-700 border-l border-neutral-600 rounded-r-lg"><TrashIcon className="w-5 h-5 text-red-500" /></button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
       </div>
    </div>
  );
};