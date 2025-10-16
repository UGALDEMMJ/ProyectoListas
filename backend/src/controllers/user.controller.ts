import { Request, Response } from "express";
import { UserService } from "../services/user.service";

const userService = new UserService();

export class UserController {
    async getAllUsers(req: Request, res: Response) {
        try {
            const users = await userService.getAllUsersService();
            res.status(200).json({ message: "Success", users });
        } catch (error) {
            res.status(500).json({ message: 'Internal server error', error });
        }
    }

    async getUserById(req: Request, res: Response) {
        try {
            const { userId } = req.params as {
                userId: string;
            };
            const result = await userService.getUserByIdService(userId);
            if (!result) {
                return res.status(404).json({ message: 'User not found' });
            }
            res.status(200).json({ message: "success", user: result });
        } catch (error) {
            res.status(500).json({ message: 'Internal server error', error });
        }
    }

    async getUserByEmail(req: Request, res: Response) {
        try {
            const { email } = req.params as {
                email: string;
            };
            const result = await userService.getUserByEmailService(email);
            if (!result) {
                return res.status(404).json({ message: 'User not found' });
            }
            res.status(200).json({ message: "success", user: result });
        } catch (error) {
            res.status(500).json({ message: 'Internal server error', error });
        }
    }

    async createUser(req: Request, res: Response) {
        try {
            const { email, password, name } = req.body as {
                email: string;
                password: string;
                name: string;
            };
            const result = await userService.createUserService(email, password, name);
            if (!result) {
                return res.status(400).json({ message: 'Failed to create user' });
            }
            res.status(201).json({ message: 'User created successfully', user: result });
        } catch (error) {
            res.status(500).json({ message: 'Internal server error', error });
        }
    }

    async updateUser(req: Request, res: Response) {
        try {
            const { userId } = req.params as {
                userId: string;
            };
            const { email, password, name } = req.body as {
                email?: string;
                password?: string;
                name?: string;
            };
            const result = await userService.updateUserService(userId, email, password, name);
            if (!result) {
                return res.status(400).json({ message: 'Failed to update user' });
            }
            res.status(200).json({ message: 'User updated successfully', user: result });
        } catch (error) {
            res.status(500).json({ message: 'Internal server error', error });
        }
    }   

    async deleteUser(req: Request, res: Response) {
        try {
            const { userId } = req.params as {
                userId: string;
            };
            const result = await userService.deleteUserService(userId);
            if (!result) {
                return res.status(400).json({ message: 'Failed to delete user' });
            }
            res.status(200).json({ message: 'User deleted successfully' });
        } catch (error) {
            res.status(500).json({ message: 'Internal server error', error });
        }
    }

}