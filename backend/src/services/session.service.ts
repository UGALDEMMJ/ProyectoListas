import { Session } from "../database/Schemas/Session";

export class SessionService{

    getSessionByIdService = async (id: string) => {
        return await Session.findById(id);
    }

    getSessionSignUpTokenService = async (signUpToken: string) => {
        return await Session.findOne({ SignUpToken: signUpToken });
    }

    getSessionTokenService = async (token: string) => {
        return await Session.findOne({ Token: token });
    }

    createSessionService = async (userId: string, token: string, signUpToken?: string) => {
        const newSession = new Session({ User: userId, Token: token, SignUpToken: signUpToken });
        return await newSession.save();
    }

    updateSessionService = async (id: string, token: string) => {
        return await Session.findByIdAndUpdate(id, { Token: token }, { new: true });
    }

    deleteSessionByIdService = async (id: number) => {
        return await Session.findByIdAndDelete(id);
    }

}