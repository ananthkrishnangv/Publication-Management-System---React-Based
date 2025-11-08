
import { User } from '../types';

let mockUsers: User[] = [
    { id: 'admin01', name: 'ICT Admin', email: 'admin@serc.res.in', role: 'Admin', status: 'Active' },
    { id: 'author01', name: 'Dr. R. Kumar', email: 'kumar.r@serc.res.in', role: 'Author', status: 'Active' },
    { id: 'author02', name: 'Dr. A. Sharma', email: 'sharma.a@serc.res.in', role: 'Author', status: 'Active' },
    { id: 'author03', name: 'Dr. C. Reddy', email: 'reddy.c@serc.res.in', role: 'Author', status: 'Inactive' },
    { id: 'author04', name: 'Dr. E. Singh', email: 'singh.e@serc.res.in', role: 'Author', status: 'Active' },
    { id: 'author05', name: 'Dr. G. Iyer', email: 'iyer.g@serc.res.in', role: 'Author', status: 'Active' },
    { id: 'author06', name: 'Dr. H. Verma', email: 'verma.h@serc.res.in', role: 'Author', status: 'Active' },
];

export const getUsers = async (): Promise<User[]> => {
    return new Promise(resolve => setTimeout(() => resolve([...mockUsers]), 500));
};

export const addUser = async (user: Omit<User, 'id'>): Promise<User> => {
    return new Promise(resolve => {
        setTimeout(() => {
            const newUser: User = {
                ...user,
                id: `user${Math.floor(Math.random() * 1000)}`,
            };
            mockUsers.push(newUser);
            resolve(newUser);
        }, 500);
    });
};

export const updateUser = async (id: string, updates: Partial<User>): Promise<User> => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const index = mockUsers.findIndex(u => u.id === id);
            if (index !== -1) {
                mockUsers[index] = { ...mockUsers[index], ...updates };
                resolve(mockUsers[index]);
            } else {
                reject(new Error('User not found'));
            }
        }, 500);
    });
};