import userModel from '../models/userModel.js';

const uploadProductPermission = async (userId) => {
    const user = await userModel.findById(userId);

    return user?.role === 'ADMIN';
};

export default uploadProductPermission;
