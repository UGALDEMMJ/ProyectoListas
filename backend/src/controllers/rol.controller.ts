import { Request, Response } from "express";
import { RolService } from "../services/rol.service";

const rolService = new RolService();

export class RolController {
    async getAllRoles(req: Request, res: Response) {
        try {
            const roles = await rolService.getAllRolesService();
            res.status(200).json({ message: "Success", roles });
        } catch (error) {
            res.status(500).json({ message: 'Internal server error', error });
        }
    }

    async getRolById(req: Request, res: Response) {
        try {
            const { rolId } = req.params as {
                rolId: string;
            };
            const result = await rolService.getRolByIdService(rolId);
            if (!result) {
                return res.status(404).json({ message: 'Role not found' });
            }
            res.status(200).json({ message: "success", role: result });
        } catch (error) {
            res.status(500).json({ message: 'Internal server error', error });
        }
    }

    async getRolByName(req: Request, res: Response) {
        try {
            const { name } = req.params as {
                name: string;
            };
            const result = await rolService.getRolByNameService(name);
            if (!result) {
                return res.status(404).json({ message: 'Role not found' });
            }
            res.status(200).json({ message: "success", role: result });
        } catch (error) {
            res.status(500).json({ message: 'Internal server error', error });
        }
    }

    async createRol(req: Request, res: Response) {
        try {
            const { name, permissions } = req.body as {
                name: string;
                permissions: string[];
            };
            const result = await rolService.createRolService(name, permissions);
            if (!result) {
                return res.status(400).json({ message: 'Failed to create role' });
            }
            res.status(201).json({ message: 'Role created successfully', role: result });
        } catch (error) {
            res.status(500).json({ message: 'Internal server error', error });
        }
    }

    async deleteRol(req: Request, res: Response) {
        try {
            const { rolId } = req.params as {
                rolId: string;
            };
            const result = await rolService.deleteRolByIdService(rolId);
            if (!result) {
                return res.status(400).json({ message: 'Failed to delete role' });
            }
            res.status(200).json({ message: 'Role deleted successfully' });
        }   catch (error) {
            res.status(500).json({ message: 'Internal server error', error });
        }
    }
}