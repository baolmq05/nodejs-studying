// import { Request, Response } from "express"
// import { handleCreateUser, handleDestroyUser, handleGetUsers, handleUpdateUser, handleUserDetail } from "services/admin/user.service";

// const renderUserList = async (req: Request, res: Response): Promise<void> => {
//     const userList = await handleGetUsers();

//     return res.render('index', { userList: userList });
// }

// const renderUserCreate = (req: Request, res: Response): void => {
//     return res.render('create-user');
// }

// const storeUser = async (req: Request, res: Response): Promise<void> => {
//     const { fullname, email, password, address, phone, account_type, avatar } = req.body;

//     // Service Layer
//     const result = await handleCreateUser(fullname, email, password, address, phone, account_type, avatar);

//     if (result) {
//         return res.redirect('/');
//     }

//     return res.redirect('/create-user');
// }

// const renderUserDetail = async (req: Request<{ id: string }>, res: Response) => {
//     const { id } = req.params;

//     // Service Layer
//     const result = await handleUserDetail(id);

//     return res.render('edit-user', { user: result });
// }

// const updateUser = async (req: Request<{ id: string }>, res: Response) => {
//     const { id, fullname, email, password, address, phone, account_type, avatar } = req.body;

//     // Service Layer
//     const result = await handleUpdateUser(id, fullname, email, password, address, phone, account_type, avatar);

//     if (result) {
//         return res.redirect('/');
//     }

//     return res.redirect('/');
// }

// const destroyUser = async (req: Request, res: Response) => {
//     const id = req.params.id as string;

//     // Service Layer
//     const result = await handleDestroyUser(id);

//     if (result) {
//         return res.redirect('/');
//     } else {
//         console.log(result);
//         return res.redirect('/');
//     }
// }

// export { renderUserList, renderUserCreate, storeUser, renderUserDetail, updateUser, destroyUser }