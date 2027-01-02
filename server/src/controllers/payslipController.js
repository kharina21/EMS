import Employee from '../modals/Employee.js';
import Payslip from '../modals/Payslip.js';

//Create payslip
//POST /api/payslips
export const createPayslip = async (req, res) => {
    try {
        const { employeeId, month, year, basicSalary, allowances, deductions } = req.body;
        if (!employeeId || !month || !year || !basicSalary) {
            return res.status(400).json({ message: 'Please provide all required fields' });
        }

        const netSalary = Number(basicSalary) + Number(allowances || 0) - Number(deductions || 0);
        const payslip = await Payslip.create({
            employeeId,
            month: Number(month),
            year: Number(year),
            basicSalary: Number(basicSalary),
            allowances: Number(allowances || 0),
            deductions: Number(deductions || 0),
            netSalary,
        });

        return res.status(201).json({ success: true, message: 'Payslip created successfully', data: payslip });
    } catch (error) {
        console.error('Error in createPayslip:', error);
        res.status(500).json({ message: 'Internal server error' });
    }
};

//Get all payslips
//GET /api/payslips
export const getPayslips = async (req, res) => {
    try {
        const session = req.session;
        const isAdmin = session.role === 'ADMIN';
        if (isAdmin) {
            const payslip = await Payslip.find().populate('employeeId').sort({ createdAt: -1 }).lean();
            const data = payslip.map((p) => {
                return {
                    ...p,
                    id: p._id.toString(),
                    employee: p.employeeId,
                    employeeId: p.employeeId?._id.toString(),
                };
            });

            return res.status(200).json({ success: true, data });
        } else {
            const employee = await Employee.findOne({ userId: session.userId });
            if (!employee) {
                return res.status(404).json({ error: 'Employee Not Found' });
            }

            const data = await Payslip.find({ employeeId: employee._id }).sort({ createdAt: -1 });
            return res.status(200).json({ success: true, data });
        }
    } catch (error) {
        console.error('Error in getPayslips:', error);
        res.status(500).json({ message: 'Internal server error' });
    }
};

//Get payslip by employee and month
//GET /api/payslips/:id
export const getPayslipById = async (req, res) => {
    try {
        const payslip = await Payslip.findById(req.params.id).populate('employeeId').lean();
        if (!payslip) {
            return res.status(404).json({ error: 'Payslip Not Found' });
        }

        const result = {
            ...payslip,
            id: payslip._id.toString(),
            employee: payslip.employeeId,
        };

        return res.status(200).json({ success: true, data: result });
    } catch (error) {
        console.error('Error in getPayslipById:', error);
        res.status(500).json({ message: 'Internal server error' });
    }
};
