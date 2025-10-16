import { Request, Response } from "express";
import { UserRolService } from "../services/userRol.service";

const userRolService = new UserRolService();

export class UserRolController {
    async getAllRolesPerUser(req: Request, res: Response) {
        try {
            const roles = await userRolService.getAllRolesPerUserService();
            res.status(200).json({ message: "Success", roles });
        } catch (error) {
            res.status(500).json({ message: 'Internal server error', error });
        }
    }

    async getRolByUserId(req: Request, res: Response) {
        try {
            const { userId } = req.params as {
                userId: string;
            };
            const result = await userRolService.getRolByUserIdService(userId);
            if (!result) {
                return res.status(404).json({ message: 'Roles not found for this user' });
            }
            res.status(200).json({ message: "success", roles: result });
        } catch (error) {
            res.status(500).json({ message: 'Internal server error', error });
        }
    }   

    async addRoleToUser(req: Request, res: Response) {
        try {
            const { userId, rolId } = req.body as {
                userId: string;
                rolId: string;
            };
            const result = await userRolService.addRoleToUserService(userId, rolId);
            if (!result) {
                return res.status(400).json({ message: 'Failed to add role to user' });
            }
            res.status(201).json({ message: 'Role added to user successfully', userRole: result });
        } catch (error) {
            res.status(500).json({ message: 'Internal server error', error });
        }
    }

    async removeRoleFromUser(req: Request, res: Response) {
        try {
            const { userId, rolId } = req.body as {
                userId: string;
                rolId: string;
            };
            const result = await userRolService.removeRoleFromUserService(userId, rolId);
            if (!result) {
                return res.status(400).json({ message: 'Failed to remove role from user' });
            }
            res.status(200).json({ message: 'Role removed from user successfully', userRole: result });
        } catch (error) {
            res.status(500).json({ message: 'Internal server error', error });
        }
    }

    async updateRolToUser(req: Request, res: Response) {
        try {
            const { userId, oldRolId, newRolId } = req.body as {
                userId: string;
                oldRolId: string;
                newRolId: string;
            };
            const result = await userRolService.updateRolToUserService(userId, oldRolId, newRolId);
            if (!result) {
                return res.status(400).json({ message: 'Failed to update role for user' });
            }
            res.status(200).json({ message: 'Role for user updated successfully', userRole: result });
        } catch (error) {
            res.status(500).json({ message: 'Internal server error', error });
        }
    }
}