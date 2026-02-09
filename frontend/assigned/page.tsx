"use client";
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import {
    Users,
    Calendar,
    ArrowRight,
    Search,
    BarChart3,
    X,
    CheckCircle2,
    Clock,
    AlertCircle,
    Flag
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface AssignedTask {
    id: number;
    title: string;
    projectId: number;
    project: string;
    assignee: string;
    assigneeRole: string;
    assigneeInitials: string;
    deadline: string;
    status: 'Done' | 'In Progress' | 'Pending';
    description: string;
    priority: 'High' | 'Medium' | 'Low' | 'Critical';
}

export default function AssignedTasksPage() {
    const [tasks, setTasks] = useState<AssignedTask[]>([]);
    const [selectedTask, setSelectedTask] = useState<AssignedTask | null>(null);
    const [searchTerm, setSearchTerm] = useState('');
    const [isEditing, setIsEditing] = useState(false);
    const [editableTask, setEditableTask] = useState<AssignedTask | null>(null);

    useEffect(() => {
        axios.get('http://localhost:8080/api/tasks')
            .then(async (res) => {
                const data: AssignedTask[] = await Promise.all(res.data.map(async (task: any) => {
                    let projectName = task.projectId ? await getProjectName(task.projectId) : '';
                    return {
                        id: task.id,
                        title: task.title,
                        projectId: task.projectId,
                        project: projectName,
                        assignee: ' ',
                        assigneeRole: ' ',
                        assigneeInitials: ' ',
                        deadline: task.dueDate
                            ? new Date(task.dueDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
                            : '',
                        status: mapTaskStatus(task.status),
                        description: task.description || '',
                        priority: mapTaskPriority(task.priority)
                    };
                }));
                setTasks(data);
            })
            .catch(err => console.error(err));
    }, []);

    const getProjectName = async (projectId: number) => {
        try {
            const res = await axios.get(`http://localhost:8080/api/projects`);
            const project = res.data.find((p: any) => p.id === projectId);
            return project ? project.name : '';
        } catch (err) {
            console.error(err);
            return '';
        }
    };

    const mapTaskStatus = (status: string) => {
        switch (status) {
            case 'DONE': return 'Done';
            case 'IN_PROGRESS': return 'In Progress';
            case 'TODO': return 'Pending';
            default: return 'Pending';
        }
    };

    const mapTaskPriority = (priority: string) => {
        switch (priority) {
            case 'CRITICAL': return 'Critical';
            case 'HIGH': return 'High';
            case 'MEDIUM': return 'Medium';
            case 'LOW': return 'Low';
            default: return 'Medium';
        }
    };

    const filteredTasks = tasks.filter(task => {
        const searchLower = searchTerm.toLowerCase();
        return (
            task.title.toLowerCase().includes(searchLower) ||
            task.project.toLowerCase().includes(searchLower) ||
            task.assignee.toLowerCase().includes(searchLower)
        );
    });

    const handleRemindAssignee = () => {
        if (!selectedTask) return;
        alert('Reminder sent to assignee!');
    };

    const handleEditOrSave = async () => {
        if (!isEditing) {
            setIsEditing(true);
            return;
        }
        if (!editableTask) return;

        try {
            await axios.put(
                `http://localhost:8080/api/tasks/${editableTask.id}/status`,
                {
                    status:
                        editableTask.status === 'Done'
                            ? 'DONE'
                            : editableTask.status === 'In Progress'
                            ? 'IN_PROGRESS'
                            : 'TODO'
                }
            );

            await axios.put(
                `http://localhost:8080/api/tasks/${editableTask.id}`,
                {
                    title: editableTask.title,
                    description: editableTask.description,
                    priority: editableTask.priority.toUpperCase(),
                    dueDate: editableTask.deadline
                        ? new Date(editableTask.deadline).toISOString()
                        : null
                }
            );

            setTasks(prev =>
                prev.map(t => (t.id === editableTask.id ? editableTask : t))
            );
            setSelectedTask(null);
            setIsEditing(false);
        } catch (err) {
            console.error(err);
            alert('Failed to update task');
        }
    };

    return (
        <div className="p-8 text-white min-h-screen">
            <h1 className="text-3xl font-black mb-8">
                Tasks <span className="text-blue-400">Assigned By Me</span>
            </h1>

            <AnimatePresence>
                {selectedTask && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm"
                            onClick={() => setSelectedTask(null)}
                        />

                        <motion.div
                            initial={{ scale: 0.95, opacity: 0, y: 20 }}
                            animate={{ scale: 1, opacity: 1, y: 0 }}
                            exit={{ scale: 0.95, opacity: 0, y: 20 }}
                            className="relative w-full max-w-2xl bg-slate-900 border border-slate-800 rounded-[2rem] shadow-2xl overflow-hidden flex flex-col"
                        >
                            <div className="p-8 border-b border-slate-800 bg-slate-900/50 backdrop-blur-sm flex justify-between items-start">
                                <div>
                                    <div className="flex items-center gap-3 mb-2">
                                        <span className={`px-3 py-1 rounded-full text-xs font-bold border ${
                                            selectedTask.status === 'Done'
                                                ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
                                                : selectedTask.status === 'In Progress'
                                                ? 'bg-blue-500/10 text-blue-400 border-blue-500/20'
                                                : 'bg-amber-500/10 text-amber-400 border-amber-500/20'
                                        }`}>
                                            {selectedTask.status}
                                        </span>

                                        {/* UPDATED PRIORITY*/}
                                        {isEditing ? (
                                            <select
                                                value={editableTask?.priority || 'Medium'}
                                                onChange={e =>
                                                    setEditableTask(prev =>
                                                        prev ? { ...prev, priority: e.target.value as any } : prev
                                                    )
                                                }
                                                className="flex items-center gap-1 text-xs font-bold px-2 py-1 rounded border
                                                    bg-slate-800 text-slate-400 border-slate-700"
                                            >
                                                <option value="Low">Low</option>
                                                <option value="Medium">Medium</option>
                                                <option value="High">High</option>
                                                <option value="Critical">Critical</option>
                                            </select>
                                        ) : (
                                            <span className={`flex items-center gap-1 text-xs font-bold px-2 py-1 rounded border ${
                                                selectedTask.priority === 'High' || selectedTask.priority === 'Critical'
                                                    ? 'bg-rose-500/10 text-rose-400 border-rose-500/20'
                                                    : 'bg-slate-800 text-slate-400 border-slate-700'
                                            }`}>
                                                <Flag size={10} /> {selectedTask.priority}
                                            </span>
                                        )}
                                    </div>

                                    <input
                                        disabled={!isEditing}
                                        className={`text-2xl font-black text-white leading-tight mb-1 bg-transparent border-b
                                            ${isEditing ? 'border-blue-500' : 'border-slate-700'}
                                            disabled:opacity-70`}
                                        value={editableTask?.title || ''}
                                        onChange={e =>
                                            setEditableTask(prev =>
                                                prev ? { ...prev, title: e.target.value } : prev
                                            )
                                        }
                                    />

                                    <p className="text-slate-400 text-sm">
                                        Project:{' '}
                                        <span className="text-slate-200 font-medium">
                                            {selectedTask.project}
                                        </span>
                                    </p>
                                </div>

                                <button
                                    onClick={() => setSelectedTask(null)}
                                    className="p-2 bg-slate-800 hover:bg-slate-700 rounded-full transition-colors text-slate-400 hover:text-white"
                                >
                                    <X size={18} />
                                </button>
                            </div>

                            <div className="p-8 space-y-6">
                                <div>
                                    <h3 className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-2">
                                        Description
                                    </h3>
                                    <textarea
                                        disabled={!isEditing}
                                        className="text-slate-300 bg-slate-800/30 p-4 rounded-xl border border-slate-800/50 w-full min-h-[100px] resize-none disabled:opacity-70"
                                        value={editableTask?.description || ''}
                                        onChange={e =>
                                            setEditableTask(prev =>
                                                prev ? { ...prev, description: e.target.value } : prev
                                            )
                                        }
                                    />
                                </div>
                                <div>
                                    <h3 className="text-sm font-bold text-slate-500 uppercase mb-2">
                                        Assignee
                                    </h3>
                                    <div className="flex items-center gap-3 p-4 bg-slate-800/30 rounded-xl border border-slate-800/50">
                                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-indigo-500 flex items-center justify-center text-sm font-bold border border-white/10 shrink-0">
                                            {selectedTask.assigneeInitials}
                                        </div>
                                        <div className="flex flex-col">
                                            <span className="text-slate-200 font-medium leading-tight">
                                                {selectedTask.assignee}
                                            </span>
                                            <span className="text-xs text-slate-500">
                                                {selectedTask.assigneeRole}
                                            </span>
                                        </div>
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <div className="p-4 bg-slate-800/30 rounded-xl border border-slate-800/50">
                                        <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">
                                            Deadline
                                        </h3>
                                        <input
                                            type="date"
                                            disabled={!isEditing}
                                            className="text-white font-medium bg-slate-800/50 p-1 rounded disabled:opacity-70"
                                            value={
                                                editableTask?.deadline
                                                    ? new Date(editableTask.deadline).toISOString().slice(0, 10)
                                                    : ''
                                            }
                                            min={new Date().toISOString().slice(0, 10)}
                                            onChange={e =>
                                                setEditableTask(prev =>
                                                    prev ? { ...prev, deadline: e.target.value } : prev
                                                )
                                            }
                                        />
                                    </div>
                                </div>
                            </div>

                            <div className="p-6 border-t border-slate-800 bg-slate-900/50 flex justify-end gap-3 rounded-b-[2rem]">
                                <button
                                    onClick={handleRemindAssignee}
                                    className="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-sm font-bold transition-colors"
                                >
                                    Remind Assignee
                                </button>
                                <button
                                    onClick={handleEditOrSave}
                                    className="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-sm font-bold transition-colors"
                                >
                                    {isEditing ? 'Save Task' : 'Edit Task'}
                                </button>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>

            <div className="bg-slate-900/50 border border-slate-800 rounded-3xl overflow-hidden backdrop-blur-md">
                <div className="p-6 border-b border-slate-800 flex justify-between items-center">
                    <h2 className="font-bold text-lg flex items-center gap-2">
                        <BarChart3 className="text-blue-400" size={20} /> Delegation Overview
                    </h2>
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={16} />
                        <input
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="bg-slate-950 border-slate-800 rounded-lg py-2 pl-9 pr-4 text-sm w-64 focus:border-blue-500 focus:outline-none transition-colors text-slate-300"
                            placeholder="Search tasks..."
                        />
                    </div>
                </div>

                <div className="divide-y divide-slate-800/50">
                    {filteredTasks.length > 0 ? (
                        filteredTasks.map((task) => (
                            <div
                                key={task.id}
                                onClick={() => {
                                    setSelectedTask(task);
                                    setEditableTask({ ...task });
                                    setIsEditing(false);
                                }}
                                className="p-5 hover:bg-slate-800/40 transition-colors flex items-center justify-between group cursor-pointer"
                            >
                                <div className="flex items-center gap-4 w-1/3">
                                    <div>
                                        <h3 className="font-bold text-slate-200 group-hover:text-blue-200 transition-colors">
                                            {task.title}
                                        </h3>
                                        <p className="text-xs text-slate-500 mt-1">
                                            Project: {task.project}
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-center gap-3 w-1/4">
                                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-500 to-indigo-500 flex items-center justify-center text-xs font-bold border border-white/10 shrink-0">
                                        {task.assigneeInitials}
                                    </div>
                                    <div>
                                        <span className="block text-sm font-medium text-slate-300">
                                            {task.assignee}
                                        </span>
                                        <span className="text-xs text-slate-500">
                                            {task.assigneeRole}
                                        </span>
                                    </div>
                                </div>

                                <div className="text-left w-1/6">
                                    <span className="block text-xs text-slate-500 uppercase font-bold tracking-wider">
                                        Deadline
                                    </span>
                                    <div className="flex items-center gap-1.5 text-sm font-medium text-slate-300">
                                        <Calendar size={14} /> {task.deadline}
                                    </div>
                                </div>

                                <div className="text-center w-24">
                                    <span className={`px-3 py-1 rounded-full text-xs font-bold border ${
                                        task.status === 'Done'
                                            ? 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20'
                                            : task.status === 'In Progress'
                                            ? 'bg-blue-500/10 text-blue-500 border-blue-500/20'
                                            : 'bg-amber-500/10 text-amber-500 border-amber-500/20'
                                    }`}>
                                        {task.status}
                                    </span>
                                </div>

                                <button className="p-2 hover:bg-slate-700 rounded-lg text-slate-500 hover:text-white transition-colors">
                                    <ArrowRight size={18} />
                                </button>
                            </div>
                        ))
                    ) : (
                        <div className="p-12 text-center text-slate-500">
                            No tasks found matching "{searchTerm}"
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

























