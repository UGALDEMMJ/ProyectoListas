import { Request, Response } from "express";
import { LibraryService } from "../services/library.service";

const libraryService = new LibraryService();

export class LibraryController {
    async getLibraryByLibraryId(req: Request, res: Response) {
        try {
            const { libraryId } = req.params as {
                libraryId: string;
            };
            const result = await libraryService.getLibraryByIdService(libraryId);
            if (!result) {
                return res.status(404).json({ message: 'Library not found' });
            }
            res.status(200).json({ message: "success", library: result });
        } catch (error) {
            res.status(500).json({ message: 'Internal server error', error });
        }
    }

    async getLibraryByUserId(req: Request, res: Response) {
        try {
            const { userId } = req.params as {
                userId: string;
            };
            const result = await libraryService.getLibraryByUserIdService(userId);
            if (!result) {
                return res.status(404).json({ message: 'Library not found for this user' });
            }
            res.status(200).json({ message: "success", library: result });
        } catch (error) {
            res.status(500).json({ message: 'Internal server error', error });
        }
    }

    async createLibrary(req: Request, res: Response) {
        try {
            const { userId, name } = req.body as {
                userId: string;
                name?: string;
            };
            const result = await libraryService.createLibraryService(userId, name);
            if (!result) {
                return res.status(400).json({ message: 'Failed to create library' });
            }
            res.status(201).json({ message: 'Library created successfully', library: result });
        } catch (error) {
            res.status(500).json({ message: 'Internal server error', error });
        }
    }

    async updateLibrary(req: Request, res: Response) {
        try {
            const { libraryId } = req.params as {
                libraryId: string;
            };
            const { name } = req.body as {
                name: string;
            };
            const result = await libraryService.updateLibraryByIdService(libraryId, name);
            if (!result) {
                return res.status(400).json({ message: 'Failed to update library' });
            }
            res.status(200).json({ message: 'Library updated successfully', library: result });
        } catch (error) {
            res.status(500).json({ message: 'Internal server error', error });
        }
    }

    async deleteLibrary(req: Request, res: Response) {
        try {
            const { libraryId } = req.params as {
                libraryId: string;
            };
            const result = await libraryService.deleteLibraryByIdService(libraryId);
            if (!result) {
                return res.status(400).json({ message: 'Failed to delete library' });
            }
            res.status(200).json({ message: 'Library deleted successfully' });
        } catch (error) {
            res.status(500).json({ message: 'Internal server error', error });
        }
    }
}