import { Request, Response } from "express";
import { TitleService } from "../services/title.service";

const titleService = new TitleService();

export class TitleController {
    async getTitleById(req: Request, res: Response) {
        try {
            const { titleId } = req.params as {
                titleId: string;
            };
            const result = await titleService.getTitleByIdService(titleId);
            if (!result) {
                return res.status(404).json({ message: 'Title not found' });
            }
            res.status(200).json({ message: "success", title: result });
        } catch (error) {
            res.status(500).json({ message: 'Internal server error', error });
        }
    }

    async getAllTitles(req: Request, res: Response) {
        try {
            const result = await titleService.getAllTitlesService();
            if (!result) {
                return res.status(404).json({ message: 'No titles found' });
            }
            res.status(200).json({ message: "success", titles: result });
        } catch (error) {
            res.status(500).json({ message: 'Internal server error', error });
        }
    }

    async createTitle(req: Request, res: Response) {
        try {
            const { name, type, genre, description, year, image, rating, comments } = req.body as {
                name: string;
                type: string;
                genre: string[];
                description: string;
                year: string;
                image: string;
                rating: string;
                comments: string[]
            };
            const result = await titleService.createTitleService(name, type, genre, description, year, image, rating, comments);
            if (!result) {
                return res.status(400).json({ message: 'Failed to create title' });
            }
            res.status(201).json({ message: 'Title created successfully', title: result });
        } catch (error) {
            res.status(500).json({ message: 'Internal server error', error });
        }
    }

    async updateTitle(req: Request, res: Response) {
        try {
            const { titleId } = req.params as {
                titleId: string;
            };
            const { id, name, type, description, year, image, rating } = req.body as {
                id: number;
                name: string;
                type: string;
                description?: string;
                year: string;
                image: string;
                rating: string
            };
            const result = await titleService.updateTitleService(titleId, name, type, description, year, image, rating);
            if (!result) {
                return res.status(400).json({ message: 'Failed to update title' });
            }
            res.status(200).json({ message: 'Title updated successfully', title: result });
        } catch (error) {
            res.status(500).json({ message: 'Internal server error', error });
        }
    }

    async deleteTitle(req: Request, res: Response) {
        try {
            const { titleId } = req.params as {
                titleId: string;
            };
            const result = await titleService.deleteTitleService(titleId);
            if (!result) {
                return res.status(400).json({ message: 'Failed to delete title' });
            }
            res.status(200).json({ message: 'Title deleted successfully' });
        } catch (error) {
            res.status(500).json({ message: 'Internal server error', error });
        }
    }
}