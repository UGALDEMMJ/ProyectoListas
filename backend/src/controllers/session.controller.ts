import { Request, Response } from "express";
import { SessionService } from "../services/session.service";

const sessionService = new SessionService();

export class SessionController {
    async getSessionById(req: Request, res: Response) {
        try {
            const { sessionId } = req.params as {
                sessionId: string;
            };
            const result = await sessionService.getSessionByIdService(sessionId);
            if (!result) {
                return res.status(404).json({ message: 'Session not found' });
            }
            res.status(200).json({ message: "success", session: result });
        } catch (error) {
            res.status(500).json({ message: 'Internal server error', error });
        }
    }

    async getSessionBySignUpToken(req: Request, res: Response) {
        try {
            const { signUpToken } = req.params as {
                signUpToken: string;
            };
            const result = await sessionService.getSessionSignUpTokenService(signUpToken);
            if (!result) {
                return res.status(404).json({ message: 'Session not found' });
            }
            res.status(200).json({ message: "success", session: result });
        } catch (error) {
            res.status(500).json({ message: 'Internal server error', error });
        }
    }

    async getSessionByToken(req: Request, res: Response) {
        try {
            const { token } = req.params as {
                token: string;
            };
            const result = await sessionService.getSessionTokenService(token);
            if (!result) {
                return res.status(404).json({ message: 'Session not found' });
            }
            res.status(200).json({ message: "success", session: result });
        } catch (error) {
            res.status(500).json({ message: 'Internal server error', error });
        }
    }

    async createSession(req: Request, res: Response) {
        try {
            const { userId, token, signUpToken } = req.body as {
                userId: string;
                token: string;
                signUpToken?: string;
            };
            const result = await sessionService.createSessionService(userId, token, signUpToken
            );
            if (!result) {
                return res.status(400).json({ message: 'Failed to create session' });
            }
            res.status(201).json({ message: 'Session created successfully', session: result });
        } catch (error) {
            res.status(500).json({ message: 'Internal server error', error });
        }
    }

    async deleteSession(req: Request, res: Response) {
        try {
            const { sessionId } = req.params as {
                sessionId: string;
            };
            const result = await sessionService.deleteSessionByIdService(parseInt(sessionId));
            if (!result) {
                return res.status(400).json({ message: 'Failed to delete session' });
            }
            res.status(200).json({ message: 'Session deleted successfully' });
        } catch (error) {
            res.status(500).json({ message: 'Internal server error', error });
        }
    }
}