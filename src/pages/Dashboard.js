import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getAllTasks, createTask, updateTask, deleteTask } from '../services/api';
import TaskCard from '../components/TaskCard';
import TaskModal from '../components/TaskModal';
import '../styles/Dashboard.css';

function Dashboard() {
    const [userName, setUserName] = useState('');
    const [userId, setUserId] = useState(null);
    const [tasks, setTasks] = useState([]);
    const [filteredTasks, setFilteredTasks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingTask, setEditingTask] = useState(null);
    const [filterStatus, setFilterStatus] = useState('ALL');
    const navigate = useNavigate();

    useEffect(() => {
        // Check if user is logged in
        const token = localStorage.getItem('token');
        const name = localStorage.getItem('userName');
        const id = localStorage.getItem('userId');

        if (!token) {
            navigate('/login');
        } else {
            setUserName(name);
            setUserId(id);
            fetchTasks(id);
        }
    }, [navigate]);

    useEffect(() => {
        // Filter tasks based on status
        if (filterStatus === 'ALL') {
            setFilteredTasks(tasks);
        } else {
            setFilteredTasks(tasks.filter(task => task.status === filterStatus));
        }
    }, [filterStatus, tasks]);

    const fetchTasks = async (id) => {
        try {
            setLoading(true);
            console.log('Fetching tasks for userId:', id); // ADD THIS
            const response = await getAllTasks(id);
            console.log('Response:', response.data); // ADD THIS
            if (response.data.success) {
                console.log('Tasks:', response.data.tasks); // ADD THIS
                setTasks(response.data.tasks);
            }
        } catch (error) {
            console.error('Error fetching tasks:', error);
            alert('Failed to fetch tasks');
        } finally {
            setLoading(false);
        }
    };

    const handleCreateTask = async (taskData) => {
        try {
            const response = await createTask(userId, taskData);
            if (response.data.success) {
                fetchTasks(userId);
                alert('Task created successfully!');
            }
        } catch (error) {
            console.error('Error creating task:', error);
            alert('Failed to create task');
        }
    };

    const handleUpdateTask = async (taskData) => {
        try {
            const response = await updateTask(editingTask.id, taskData);
            if (response.data.success) {
                fetchTasks(userId);
                setEditingTask(null);
                alert('Task updated successfully!');
            }
        } catch (error) {
            console.error('Error updating task:', error);
            alert('Failed to update task');
        }
    };

    const handleDeleteTask = async (taskId) => {
        if (window.confirm('Are you sure you want to delete this task?')) {
            try {
                const response = await deleteTask(taskId);
                if (response.data.success) {
                    fetchTasks(userId);
                    alert('Task deleted successfully!');
                }
            } catch (error) {
                console.error('Error deleting task:', error);
                alert('Failed to delete task');
            }
        }
    };

    const handleLogout = () => {
        localStorage.clear();
        navigate('/login');
    };

    const openCreateModal = () => {
        setEditingTask(null);
        setIsModalOpen(true);
    };

    const openEditModal = (task) => {
        setEditingTask(task);
        setIsModalOpen(true);
    };

    const handleModalSave = (taskData) => {
        if (editingTask) {
            handleUpdateTask(taskData);
        } else {
            handleCreateTask(taskData);
        }
    };

    const getTaskStats = () => {
        return {
            total: tasks.length,
            todo: tasks.filter(t => t.status === 'TODO').length,
            inProgress: tasks.filter(t => t.status === 'IN_PROGRESS').length,
            done: tasks.filter(t => t.status === 'DONE').length,
        };
    };

    const stats = getTaskStats();

    return (
        <div className="dashboard">
            {/* Header */}
            <div className="dashboard-header">
                <div className="header-left">
                    <h1 className="dashboard-title">TaskFlow</h1>
                    <p className="dashboard-welcome">Welcome back, {userName}! 👋</p>
                </div>
                <button onClick={handleLogout} className="btn-logout">
                    Logout
                </button>
            </div>

            {/* Stats Cards */}
            <div className="stats-container">
                <div className="stat-card stat-total">
                    <h3>Total Tasks</h3>
                    <p className="stat-number">{stats.total}</p>
                </div>
                <div className="stat-card stat-todo">
                    <h3>To Do</h3>
                    <p className="stat-number">{stats.todo}</p>
                </div>
                <div className="stat-card stat-progress">
                    <h3>In Progress</h3>
                    <p className="stat-number">{stats.inProgress}</p>
                </div>
                <div className="stat-card stat-done">
                    <h3>Completed</h3>
                    <p className="stat-number">{stats.done}</p>
                </div>
            </div>

            {/* Actions Bar */}
            <div className="actions-bar">
                <div className="filter-buttons">
                    <button
                        className={filterStatus === 'ALL' ? 'filter-btn active' : 'filter-btn'}
                        onClick={() => setFilterStatus('ALL')}
                    >
                        All
                    </button>
                    <button
                        className={filterStatus === 'TODO' ? 'filter-btn active' : 'filter-btn'}
                        onClick={() => setFilterStatus('TODO')}
                    >
                        To Do
                    </button>
                    <button
                        className={filterStatus === 'IN_PROGRESS' ? 'filter-btn active' : 'filter-btn'}
                        onClick={() => setFilterStatus('IN_PROGRESS')}
                    >
                        In Progress
                    </button>
                    <button
                        className={filterStatus === 'DONE' ? 'filter-btn active' : 'filter-btn'}
                        onClick={() => setFilterStatus('DONE')}
                    >
                        Done
                    </button>
                </div>
                <button onClick={openCreateModal} className="btn-create">
                    + New Task
                </button>
            </div>

            {/* Tasks Grid */}
            {loading ? (
                <div className="loading">Loading tasks...</div>
            ) : filteredTasks.length === 0 ? (
                <div className="empty-state">
                    <h3>No tasks found</h3>
                    <p>Create your first task to get started!</p>
                    <button onClick={openCreateModal} className="btn-create-empty">
                        + Create Task
                    </button>
                </div>
            ) : (
                <div className="tasks-grid">
                    {filteredTasks.map((task) => (
                        <TaskCard
                            key={task.id}
                            task={task}
                            onEdit={openEditModal}
                            onDelete={handleDeleteTask}
                        />
                    ))}
                </div>
            )}

            {/* Task Modal */}
            <TaskModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                onSave={handleModalSave}
                task={editingTask}
            />
        </div>
    );
}

export default Dashboard;