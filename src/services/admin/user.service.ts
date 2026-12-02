import { prisma } from "config/client";
import { ACCOUNT_TYPE } from "config/constant";
import bcrypt from 'bcrypt';

const hashPassword = async (plainText: string) => {
    const saltRounds = 10;

    const result = await bcrypt.hash(plainText, saltRounds);

    return result;
}

const handleGetUsers = async (): Promise<Array<Object>> => {
    try {
        const users = await prisma.user.findMany({
            include: {
                role: {
                    select: {
                        name: true
                    },
                }
            }
        });

        return users;
    } catch (err) {
        return [];
    }
}

const handleCreateUser = async (
    fullname: string,
    email: string,
    address: string,
    phone: string,
    password: string,
    avatar: string | null,
    role_id: number
) => {
    try {
        let passwordHash = await hashPassword(password);

        const result = await prisma.user.create({
            data: {
                fullname: fullname,
                email: email,
                password: passwordHash,
                address: address,
                phone: phone,
                account_type: ACCOUNT_TYPE.SYSTEM,
                avatar: avatar || null,
                role_id: +role_id
            }
        });

        return result;
    } catch (err) {
        return null;
    }
}

const handleUserDetail = async (id: string) => {
    try {
        const user = await prisma.user.findUnique({
            include: {
                role: true
            },
            where: {
                id: Number(id)
            }
        });

        return user;
    } catch (err) {
        return null;
    }
}

const handleUpdateUser = async (
    id: string,
    fullname: string,
    email: string,
    password: string,
    address: string,
    phone: string,
    // account_type: string,
    avatar: string | undefined,
    role_id: number
) => {
    try {
        const result = await prisma.user.update({
            where: { id: Number(id) },
            data: {
                fullname: fullname,
                email: email,
                password: password,
                address: address,
                phone: phone,
                account_type: ACCOUNT_TYPE.SYSTEM,
                role_id: +role_id,
                ...(avatar !== undefined && { avatar: avatar })
            },
        });

        return result;
    } catch (err) {
        return null;
    }
}

const handleDestroyUser = async (id: string) => {
    try {
        const result = await prisma.user.delete({
            where: {
                id: Number(id)
            }
        })

        return result;
    } catch (err) {
        return null;
    }
}

const getAllRoles = async () => {
    const roles = await prisma.role.findMany();

    return roles;
}

export { handleGetUsers, handleCreateUser, handleUserDetail, handleUpdateUser, handleDestroyUser, getAllRoles, hashPassword };