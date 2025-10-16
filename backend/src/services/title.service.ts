import { Title } from '../database/Schemas/Title';
import { Types } from 'mongoose';

export class TitleService {

    getTitleByIdService = async (id: string) => {
        return await Title.findById(id);
    }

    getAllTitlesService = async () => {
        return await Title.find();
    }

    createTitleService = async (name: string, type: string, genre: string[], description: string, year: string, image: string, rating: string, comments: string[]) => {
        const title = new Title({ Name: name, Description: description, Image: image, Type: type, Genre: genre, Year: year, Rating: rating, Comments: comments });
        return await title.save();
    }

    updateTitleService = async (id: string, name?: string, type?: string, description?: string, year?: string, image?: string, rating?: string) => {
        return await Title.findByIdAndUpdate(id, { Name: name, Description: description, Image: image, Type: type, Year: year, Rating: rating }, { new: true });
    }


    addCommentToTitleService = async (titleId: string, commentId: string) => {
        const title = await Title.findById(titleId);
        if (!title) {
            throw new Error('Title not found');
        }

        title.Comments.push(new Types.ObjectId(commentId));
        return await title.save();
    }

    removeCommentFromTitleService = async (titleId: string, commentId: string) => {
        const title = await Title.findById(titleId);
        if (!title) {
            throw new Error('Title not found');
        }
        title.Comments.remove(commentId);
        return await title.save();
    }

    deleteTitleService = async (id: string) => {
        return await Title.findByIdAndDelete(id);
    }

}
