import { Loader2, Plus, X } from 'lucide-react';
import React, { useState } from 'react';

const GeneratePayslipForm = ({ employees, onSuccess }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setTimeout(() => setLoading(false), 1000);
    };
    return (
        <div className=''>
            <button onClick={() => setIsOpen(true)} className='btn-primary flex items-center gap-2'>
                <Plus className='w-4 h-4' /> Generate Payslip
            </button>
            {isOpen && (
                <div
                    onClick={() => setIsOpen(false)}
                    className='fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50 p-4'
                >
                    <div
                        onClick={(e) => e.stopPropagation()}
                        className='card max-w-lg w-full p-6 animate-slide-up'
                    >
                        <div className='flex justify-between items-center mb-6'>
                            <h3 className='text-lg font-bold text-slate-900'>
                                Generate Monthly Payslip
                            </h3>
                            <button
                                onClick={() => setIsOpen(false)}
                                className='text-slate-400 hover:text-slate-600 p-1'
                            >
                                <X size={20} />
                            </button>
                        </div>
                        <form onSubmit={handleSubmit} className='space-y-4'>
                            {/* select employee */}
                            <div>
                                <label className='block text-sm font-medium text-slate-700 mb-2'>
                                    Employee
                                </label>
                                <select
                                    name='employeeId'
                                    className='w-full border rounded px-3 py-2'
                                >
                                    {employees.map((emp) => {
                                        return (
                                            <option
                                                key={emp.id || emp._id}
                                                value={emp.id || emp._id}
                                            >
                                                {emp.firstName} {emp.lastName} ({emp.position})
                                            </option>
                                        );
                                    })}
                                </select>
                            </div>

                            {/* select month & year */}
                            <div className='grid grid-cols-2 gap-4'>
                                <div>
                                    <label className='block text-sm font-medium text-slate-700 mb-2'>
                                        Month
                                    </label>
                                    <select name='month'>
                                        {Array.from({ length: 12 }, (_, i) => {
                                            const month = i + 1;
                                            return (
                                                <option key={month} value={month}>
                                                    {month}
                                                </option>
                                            );
                                        })}
                                    </select>
                                </div>
                                <div>
                                    <label className='block text-sm font-medium text-slate-700 mb-2'>
                                        Year
                                    </label>
                                    <input
                                        type='number'
                                        name='year'
                                        defaultValue={new Date().getFullYear()}
                                        step={1}
                                    />
                                </div>
                            </div>

                            {/* Basic salary */}
                            <div>
                                <label className='block text-sm font-medium text-slate-700 mb-2'>
                                    Basic Salary
                                </label>
                                <input
                                    type='number'
                                    name='basicSalary'
                                    required
                                    placeholder='5000'
                                    className=''
                                />
                            </div>

                            {/* Allowances & Deductions */}
                            <div className='grid grid-cols-2 gap-4'>
                                <div>
                                    <label className='block text-sm font-medium text-slate-700 mb-2'>
                                        Allowances
                                    </label>
                                    <input type='number' name='allowances' defaultValue='0' />
                                </div>

                                <div>
                                    <label className='block text-sm font-medium text-slate-700 mb-2'>
                                        Deductions
                                    </label>
                                    <input type='number' name='deductions' defaultValue='0' />
                                </div>
                            </div>

                            {/* Buttons */}
                            <div className='flex justify-end gap-3 pt-2'>
                                <button
                                    type='button'
                                    className='btn-secondary'
                                    onClick={() => setIsOpen(false)}
                                >
                                    Cancel
                                </button>
                                <button
                                    type='submit'
                                    className='btn-primary flex items-center'
                                    disabled={loading}
                                >
                                    {loading ? (
                                        <Loader2 className='animate-spin w-4 h-4' />
                                    ) : (
                                        'Generate'
                                    )}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default GeneratePayslipForm;
