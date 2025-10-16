import { Rol } from "../database/Schemas/Rol";

export class RolService {
    
    getAllRolesService = async () => {
        return await Rol.find();
    }

    getRolByIdService = async (id: string) => {
        return await Rol.findById(id);
    }

    getRolByNameService = async (name: string) => {
        return await Rol.findOne({ Name: name });
    }

    createRolService = async (name: string, permissions: string[]) => {
        const newRol = new Rol({ Name: name, Permissions: permissions });
        return await newRol.save();
    }

    deleteRolByIdService = async (id: string) => {
        return await Rol.findByIdAndDelete(id);
    }
}