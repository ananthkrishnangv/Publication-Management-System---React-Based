
import React, { useState, useEffect } from 'react';
import { useTranslation } from '../hooks/useTranslation';
import { getUsers, addUser, updateUser } from '../services/userService';
import { User } from '../types';
import TableSkeleton from '../components/common/TableSkeleton';
import Button from '../components/common/Button';
import Modal from '../components/common/Modal';
import Input from '../components/common/Input';
import Select from '../components/common/Select';
import { useNotification } from '../hooks/useNotification';
import Card from '../components/common/Card';

const UserManagementPage: React.FC = () => {
  const { t } = useTranslation();
  const showNotification = useNotification();
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingUser, setEditingUser] = useState<User | null>(null);

  const fetchUsers = async () => {
    setLoading(true);
    try {
      const usersData = await getUsers();
      setUsers(usersData);
    } catch (error) {
      console.error("Failed to fetch users", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleOpenModal = (user: User | null = null) => {
    setEditingUser(user);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingUser(null);
  };

  const handleSaveUser = async (user: Omit<User, 'id'> | User) => {
    try {
      if ('id' in user) {
        await updateUser(user.id, user);
        showNotification(t('userUpdatedSuccess'), 'success');
      } else {
        await addUser(user);
        showNotification(t('userCreatedSuccess'), 'success');
      }
      fetchUsers();
      handleCloseModal();
    } catch (error) {
      showNotification('Failed to save user.', 'error');
    }
  };

  return (
    <div className="container mx-auto">
      <div className="flex flex-col sm:flex-row justify-between sm:items-center mb-6 gap-4">
        <h1 className="text-2xl md:text-3xl font-bold text-gray-800">{t('userManagement')}</h1>
        <Button onClick={() => handleOpenModal()}>{t('addUser')}</Button>
      </div>
      
      <Card className="p-0">
         <div className="p-6">
            {loading ? (
            <TableSkeleton cols={5} />
            ) : (
            <UserList users={users} onEdit={handleOpenModal} />
            )}
         </div>
      </Card>
      
      <UserForm 
        isOpen={isModalOpen} 
        onClose={handleCloseModal} 
        onSave={handleSaveUser}
        user={editingUser}
      />
    </div>
  );
};

const UserList: React.FC<{ users: User[], onEdit: (user: User) => void }> = ({ users, onEdit }) => {
    const { t } = useTranslation();
    return (
        <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                    <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">{t('name')}</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">{t('email')}</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">{t('role')}</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">{t('status')}</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">{t('actions')}</th>
                    </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                    {users.map(user => (
                        <tr key={user.id}>
                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{user.name}</td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{user.email}</td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{user.role}</td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm">
                                <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${user.status === 'Active' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                                    {user.status}
                                </span>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                                <button onClick={() => onEdit(user)} className="text-brand-600 hover:text-brand-900 font-semibold">{t('edit')}</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

interface UserFormProps {
    isOpen: boolean;
    onClose: () => void;
    onSave: (user: Omit<User, 'id'> | User) => void;
    user: User | null;
}

const UserForm: React.FC<UserFormProps> = ({ isOpen, onClose, onSave, user }) => {
    const { t } = useTranslation();
    const showNotification = useNotification();
    const [formData, setFormData] = useState<Omit<User, 'id'>>({ name: '', email: '', role: 'Author', status: 'Active' });
    
    useEffect(() => {
        if (user) {
            setFormData(user);
        } else {
            setFormData({ name: '', email: '', role: 'Author', status: 'Active' });
        }
    }, [user, isOpen]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSave(user ? { ...formData, id: user.id } : formData);
    };

    const handleChangePassword = () => {
        if (user) {
            // In a real app, this would open another modal or navigate to a password reset page.
            // For this mock, we'll just show a notification.
            showNotification(`Password reset instructions sent to ${user.email}`, 'info');
        }
    };

    return (
        <Modal 
            isOpen={isOpen} 
            onClose={onClose} 
            title={user ? t('editUser') : t('createUser')}
            footer={
                <div className="flex justify-end space-x-2">
                    <Button type="button" variant="secondary" onClick={onClose}>{t('cancel')}</Button>
                    <Button type="submit" form="user-form">{user ? t('saveChanges') : t('createUser')}</Button>
                </div>
            }
        >
            <form id="user-form" onSubmit={handleSubmit} className="space-y-4">
                <Input label={t('name')} id="name" name="name" value={formData.name} onChange={handleChange} required />
                <Input label={t('email')} id="email" name="email" type="email" value={formData.email} onChange={handleChange} required />
                <Select label={t('role')} id="role" name="role" value={formData.role} onChange={handleChange}>
                    <option value="Author">Author</option>
                    <option value="Admin">Admin</option>
                </Select>
                 <Select label={t('status')} id="status" name="status" value={formData.status} onChange={handleChange}>
                    <option value="Active">Active</option>
                    <option value="Inactive">Inactive</option>
                </Select>
                {user && (
                    <div className="pt-4 border-t">
                        <Button type="button" variant="ghost" onClick={handleChangePassword}>
                            {t('changePassword')}
                        </Button>
                    </div>
                )}
            </form>
        </Modal>
    );
};


export default UserManagementPage;