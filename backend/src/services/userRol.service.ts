import { UserRol } from "../database/Schemas/UserRol";

export class UserRolService {

    getAllRolesPerUserService = async () => {
        return await UserRol.find().populate('UserId').populate('RolId');
    }

    getRolByUserIdService = async (userId: string) => {
        return await UserRol.find({ UserId: userId }).populate('RolId');
    }

    addRoleToUserService = async (userId: string, roleId: string) => {
        const userRole = new UserRol({ UserId: userId, RolId: roleId });
        return await userRole.save();
    }

    removeRoleFromUserService = async (userId: string, roleId: string) => {
        return await UserRol.findOneAndDelete({ UserId: userId, RolId: roleId });
    }

    updateRolToUserService = async (userId: string, oldRoleId: string, newRoleId: string) => {
        return await UserRol.findOneAndUpdate(
            { UserId: userId, RolId: oldRoleId },
            { RolId: newRoleId },
            { new: true }
        );
    }
}