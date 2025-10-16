import { User } from '../database/Schemas/User';
import { verifyToken, generateToken } from '../helpers/jwtGenerator';
import { hashPassword } from '../helpers/passwordHash';
import { SessionService } from './session.service';
import { UserRolService } from './userRol.service';

const serviceSession = new SessionService();
const userRolService = new UserRolService();

export class UserService {

    getUserByIdService = async (id: string) => {
        return await User.findOne({ _id: id });
    }

    getUserByEmailService = async (email: string) => {
        return await User.findOne({ Email: email })
    }

    getAllUsersService = async () => {
        return await User.find();
    }

    createUserService = async (name: string, email: string, password: string) => {
        try {
            const hashedPassword = await hashPassword(password);
            const user = new User({ Name: name, Email: email, Password: hashedPassword });
            const result = await user.save();
            if (!result) {
                throw new Error('User creation failed');
            }
            const signUpToken = generateToken({ id: result.id as string });
            const sigUpSession = await serviceSession.createSessionService(result.id as string, '', signUpToken);
            if (!sigUpSession) {
                throw new Error('Session creation failed');
            }
            const verificationLink = `http://localhost:3000/api/users/verify/${signUpToken}`;
            return { user: result, token: signUpToken, session: sigUpSession, verificationLink };
            
        } catch (error) {
            throw new Error(`Error creating user: ${error}`);
        }
    }   

    updateUserStateService = async (id: string, isActive: boolean) => {
        try {
            return await User.findByIdAndUpdate(id, { isActive }, { new: true });
        } catch (error) {
            throw new Error(`Error updating user state: ${error}`);
        }
    }

    updateUserService = async (id: string, name?: string, email?: string, password?: string, userPicture?: string) => {
        try {
            const updateData: any = {};
            if (name) updateData.Name = name;
            if (email) updateData.Email = email;
            if (password) updateData.Password = password;
            if (userPicture) updateData.UserPicture = userPicture;

            return await User.findByIdAndUpdate(id, updateData, { new: true });
        } catch (error) {
            throw new Error(`Error updating user: ${error}`);
        }
    }

    deleteUserService = async (id: string) => {
        return await User.findByIdAndDelete(id);
    }

    verifyUserService = async (token: string) =>{
        try {
            const userData = verifyToken(token);
            if (!userData) {
                throw new Error('Invalid token');
            }
            const userId = userData.id;
            await this.updateUserStateService(userId, true);
            await userRolService.addRoleToUserService(userId, process.env.USER_ROLE as string);
        } catch (error) {
            throw new Error(`Error verifying user: ${error}`);
        }
    }
}