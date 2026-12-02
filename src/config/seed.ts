import { prisma } from "config/client";
import { ACCOUNT_TYPE } from "config/constant";
import { hashPassword } from "services/admin/user.service";

const runSeedDB = async () => {
    const roleCount = await prisma.role.count();
    const userCount = await prisma.user.count();

    if (roleCount === 0) {
        await prisma.role.createMany({
            data: [
                {
                    name: "ADMIN",
                    description: "Admin thì full quyền"
                },
                {
                    name: "USER",
                    description: "User thông thường"
                }
            ]
        })

        if (userCount === 0) {
            const adminRole = await prisma.role.findFirst({
                where: {
                    name: "ADMIN"
                }
            })

            if (adminRole) {
                await prisma.user.createMany({
                    data: [
                        {
                            email: "baolmqpc09101@gmail.com",
                            password: await hashPassword('123456'),
                            fullname: "Admin Quốc Bảo",
                            address: "Admin Address",
                            phone: "0792846735",
                            account_type: ACCOUNT_TYPE.SYSTEM,
                            avatar: "/images/users/default.png",
                            role_id: +adminRole.id
                        },
                        {
                            email: "baolmq05@gmail.com",
                            password: await hashPassword('123456'),
                            fullname: "Quốc Bảo",
                            address: "Quốc Bảo Address",
                            phone: "0563598248",
                            account_type: ACCOUNT_TYPE.SYSTEM,
                            avatar: "/images/users/default.png",
                            role_id: +adminRole.id
                        },
                        {
                            email: "duy@gmail.com",
                            password: await hashPassword('123456'),
                            fullname: "Minh Duy",
                            address: "Minh Duy Address",
                            phone: "0939625549",
                            account_type: ACCOUNT_TYPE.SYSTEM,
                            avatar: "/images/users/default.png",
                            role_id: +adminRole.id
                        },
                    ]
                });
            }
        }
    }
    else {
        console.log("=== Already data ===");
    }
}

export default runSeedDB;