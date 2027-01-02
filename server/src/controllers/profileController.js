import Employee from '../models/Employee.js';

//get profile
//GET /api/profile
export const getProfile = async (req, res) => {
    try {
        const session = req.session;
        const employee = await Employee.findOne({ userId: session.userId });

        if (!employee) {
            //Authenticated user is not employee - return admin profile
            return res.status(200).json({
                firstName: 'Admin',
                lastName: '',
                email: session.email,
            });
        }

        return res.status(200).json(employee);
    } catch (error) {
        console.error('Error getting profile:', error);
        return res.status(500).json({ error: 'Failed to retrieve profile' });
    }
};

//update profile
//PUT /api/profile
export const updateProfile = async (req, res) => {
    try {
        const session = req.session;
        const emp = await Employee.findOne({ userId: session.userId });
        if (!emp) return res.status(404).json({ error: 'Employee not found' });

        if (emp.isDeleted) return res.status(403).json({ error: 'You do not have permission to update your profile' });

        const empUpdate = await Employee.findByIdAndUpdate(emp._id, { bio: req.body.bio }, { new: true });

        if (!empUpdate) return res.status(404).json({ error: 'Employee not found' });

        return res.status(200).json(empUpdate);
    } catch (error) {
        console.error('Error updating profile:', error);
        return res.status(500).json({ error: 'Failed to update profile' });
    }
};
