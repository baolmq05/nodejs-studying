import { Request, Response } from "express"
import { getAllRoles, handleCreateUser, handleDestroyUser, handleGetUsers, handleUpdateUser, handleUserDetail } from "services/admin/user.service";
import fs from 'fs';

const getUserList = async (req: Request, res: Response): Promise<void> => {
    const users = await handleGetUsers();

    res.render('admin/users/list', {
        title: "User Page",
        layout: "layouts/admin",
        users: users
    });
}

const getUserCreate = async (req: Request, res: Response) => {
    const roles = await getAllRoles();

    res.render('admin/users/create', {
        title: "User Page",
        layout: "layouts/admin",
        roles: roles
    });
}

const getUserEdit = async (req: Request, res: Response) => {
    const id = String(req.params.id);

    const user = await handleUserDetail(id);

    const roles = await getAllRoles();

    res.render('admin/users/edit', {
        title: "User Page",
        layout: "layouts/admin",
        roles: roles,
        user: user
    });
}

const storeUser = async (req: Request, res: Response) => {
    // Split data
    const { fullname, email, address, phone, password, role_id } = req.body;
    let avatar: string | null = null;

    if (req.file) {
        let path = req.file.path;
        avatar = "/" + path.replace(/^public[\\]/, "").replace(/\\/g, "/");
    }

    // Service
    await handleCreateUser(fullname, email, address, phone, password, avatar, role_id);

    res.redirect('/admin/users');
}

const updateUser = async (req: Request, res: Response) => {
    // Split data
    const { id, oldAvatar, fullname, email, address, phone, password, role_id } = req.body;
    let avatar = undefined;

    if (req.file) {
        let path = req.file.path;
        avatar = "/" + path.replace(/^public[\\]/, "").replace(/\\/g, "/");
    }

    // Service
    await handleUpdateUser(id, fullname, email, password, address, phone, avatar, role_id);

    // Delete Old Avatar
    if (req.file) {
        await deleteImage(oldAvatar);
    }

    res.redirect('/admin/users');
}

const destroyUser = async (req: Request, res: Response) => {
    const id = req.body.id;
    const avatarLink = req.body.avatar;

    // Service
    await handleDestroyUser(id);

    // Delete Image
    await deleteImage(avatarLink);

    res.redirect('/admin/users');
}

const deleteImage = async (avatarLink: string) => {
    if (avatarLink !== null) {
        const fullPath = "public" + avatarLink;

        try {
            fs.unlinkSync(fullPath);
        } catch (err) {
            console.error(err);
        }
    }
}

export { getUserList, getUserCreate, getUserEdit, storeUser, updateUser, destroyUser }