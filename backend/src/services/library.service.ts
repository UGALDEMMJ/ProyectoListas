import { Library } from "../database/Schemas/Library";

export class LibraryService {

    getLibraryByIdService = async (libraryId: string) => {
        return await Library.findById(libraryId).populate("Titles");
    }

    getLibraryByUserIdService = async (userId: string) => {
        return await Library.findOne({ Owner: userId }).populate("Titles");
    }

    createLibraryService = async (userId: string, name?: string) => {
        const newLibrary = new Library({
            Name: name,
            Owner: userId,
            Titles: []
        });
        return await newLibrary.save();
    }

    updateLibraryByIdService = async (libraryId: string, name: string) => {
        return await Library.findByIdAndUpdate(libraryId, { Name: name }, { new: true });
    }

    deleteLibraryByIdService = async (libraryId: string) => {
        return await Library.findByIdAndDelete(libraryId);
    }

}