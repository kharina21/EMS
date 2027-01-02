import Employee from '../models/Employee.js';
import bcrypt from 'bcrypt';
import User from '../models/User.js';

//Get employees
//GET /api/employees
export const getEmployees = async (req, res) => {
    try {
        const { department } = req.query;
        const where = {};
        if (department) where.department = department;
        const employees = await Employee.find(where).sort({ createdAt: -1 }).populate('userId', 'email role').lean();

        const result = employees.map((e) => {
            return {
                ...e,
                id: e._id.toString(),
                user: e.userId ? { email: e.userId.email, role: e.userId.role } : null,
            };
        });

        return res.status(200).json({ success: true, employees: result });
    } catch (error) {
        console.error('Error fetching employees:', error);
        return res.status(500).json({ error: 'Failed to fetch employees' });
    }
};

//Create employees
//POST /api/employees
export const createEmployee = async (req, res) => {
    try {
        const {
            firstName,
            lastName,
            email,
            phone,
            position,
            department,
            basicSalary,
            allowances,
            deductions,
            joinDate,
            password,
            role,
            bio,
        } = req.body;

        if (!email || !password || !firstName || !lastName)
            return res.status(400).json({ error: 'Missing required fields' });

        const existingUser = await User.findOne({ email });
        if (existingUser) return res.status(400).json({ error: 'Email already exists' });

        const hashedPassword = await bcrypt.hash(password, 10);
        const user = await User.create({ email, password: hashedPassword, role: role || 'EMPLOYEE' });

        const employee = await Employee.create({
            userId: user._id,
            firstName,
            lastName,
            email,
            phone,
            position,
            department: department || 'Engineering',
            basicSalary: Number(basicSalary) || 0,
            allowances: Number(allowances) || 0,
            deductions: Number(deductions) || 0,
            joinDate: new Date(joinDate),
            bio: bio || '',
        });

        return res.status(201).json({ success: true, employee });
    } catch (error) {
        console.error('Error creating employee:', error);
        return res.status(500).json({ error: 'Failed to create employee' });
    }
};

//Update employees
//PUT /api/employees/:id
export const updateEmployee = async (req, res) => {
    try {
        const id = req.params.id;
        const {
            firstName,
            lastName,
            phone,
            email,
            joinDate,
            position,
            department,
            basicSalary,
            allowances,
            password,
            role,
            deductions,
            bio,
            employmentStatus,
        } = req.body;

        const employee = await Employee.findById(id);
        if (!employee) return res.status(404).json({ error: 'Employee not found' });

        const updateEmployee = await Employee.findByIdAndUpdate(
            id,
            {
                firstName,
                lastName,
                phone,
                email,
                position,
                department: department || 'Engineering',
                basicSalary: Number(basicSalary) || 0,
                allowances: Number(allowances) || 0,
                deductions: Number(deductions) || 0,
                joinDate: new Date(joinDate),
                employmentStatus: employmentStatus || 'ACTIVE',
                bio: bio || '',
            },
            { new: true },
        );

        const userUpdate = { email };
        if (role) userUpdate.role = role;
        if (password) userUpdate.password = await bcrypt.hash(password, 10);

        await User.findByIdAndUpdate(employee.userId, userUpdate);

        return res.status(200).json({ success: true, employee: updateEmployee });
    } catch (error) {
        console.error('Error updating employee:', error);
        return res.status(500).json({ error: 'Failed to update employee' });
    }
};

//Delete employees
//DELETE /api/employees/:id
export const deleteEmployee = async (req, res) => {
    try {
        const id = req.params.id;

        const emp = await Employee.findById(id);
        if (!emp) return res.status(404).json({ error: 'Employee not found' });

        emp.isDeleted = true;
        emp.employmentStatus = 'INACTIVE';
        await emp.save();

        return res.status(200).json({ success: true, message: 'Employee deleted successfully' });
    } catch (error) {
        console.error('Error deleting employee:', error);
        return res.status(500).json({ error: 'Failed to delete employee' });
    }
};
