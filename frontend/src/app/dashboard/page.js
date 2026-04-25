'use client';

import { useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import API from '@/lib/axios';

export default function DashboardPage() {
  const router = useRouter();
  const [todos, setTodos] = useState([]);
  const [title, setTitle] = useState('');
  const [loading, setLoading] = useState(true);
  const [adding, setAdding] = useState(false);
  const [error, setError] = useState('');

  // Check auth on mount
  useEffect(() => {
    const token = localStorage.getItem('access_token');
    if (!token) {
      router.replace('/login');
      return;
    }
  }, [router]);

  // Fetch todos
  const fetchTodos = useCallback(async () => {
    try {
      setLoading(true);
      const res = await API.get('/todos/');
      setTodos(res.data);
      setError('');
    } catch (err) {
      if (err.response && err.response.status !== 401) {
        setError('Failed to load todos. Please try again.');
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const token = localStorage.getItem('access_token');
    if (token) {
      fetchTodos();
    }
  }, [fetchTodos]);

  // Add todo
  const handleAddTodo = async (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    setAdding(true);
    setError('');
    try {
      const res = await API.post('/todos/', { title: title.trim() });
      setTodos([res.data, ...todos]);
      setTitle('');
    } catch (err) {
      setError('Failed to add todo. Please try again.');
    } finally {
      setAdding(false);
    }
  };

  // Delete todo
  const handleDeleteTodo = async (id) => {
    try {
      await API.delete(`/todos/${id}/`);
      setTodos(todos.filter((todo) => todo.id !== id));
    } catch (err) {
      setError('Failed to delete todo. Please try again.');
    }
  };

  // Logout
  const handleLogout = () => {
    localStorage.removeItem('access_token');
    localStorage.removeItem('refresh_token');
    router.push('/login');
  };

  // Format date
  const formatDate = (dateStr) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <div className="min-h-screen px-4 py-8">
      <div className="max-w-2xl mx-auto fade-in">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
              My Todos
            </h1>
            <p className="text-slate-400 text-sm mt-1">
              {todos.length} {todos.length === 1 ? 'task' : 'tasks'} total
            </p>
          </div>
          <button onClick={handleLogout} className="btn-ghost" id="logout-btn">
            <span className="flex items-center gap-2">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                <polyline points="16 17 21 12 16 7" />
                <line x1="21" y1="12" x2="9" y2="12" />
              </svg>
              Logout
            </span>
          </button>
        </div>

        {/* Add Todo Form */}
        <form onSubmit={handleAddTodo} className="glass-card p-5 mb-6">
          <div className="flex gap-3">
            <input
              id="add-todo-input"
              type="text"
              placeholder="What needs to be done?"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="input-field flex-1"
              maxLength={255}
            />
            <button
              type="submit"
              disabled={adding || !title.trim()}
              className="btn-primary !w-auto px-6 whitespace-nowrap"
              id="add-todo-btn"
            >
              <span className="flex items-center gap-2">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="12" y1="5" x2="12" y2="19" />
                  <line x1="5" y1="12" x2="19" y2="12" />
                </svg>
                {adding ? 'Adding...' : 'Add'}
              </span>
            </button>
          </div>
        </form>

        {/* Error */}
        {error && <div className="error-msg mb-4">{error}</div>}

        {/* Loading */}
        {loading && (
          <div className="flex justify-center py-12">
            <div className="loader" />
          </div>
        )}

        {/* Empty State */}
        {!loading && todos.length === 0 && (
          <div className="glass-card p-12 text-center">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-indigo-500/10 to-purple-500/10 mb-4">
              <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-indigo-400">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                <polyline points="14 2 14 8 20 8" />
                <line x1="16" y1="13" x2="8" y2="13" />
                <line x1="16" y1="17" x2="8" y2="17" />
                <polyline points="10 9 9 9 8 9" />
              </svg>
            </div>
            <h3 className="text-lg font-semibold text-slate-200 mb-2">No todos yet</h3>
            <p className="text-slate-400 text-sm">Add your first task above to get started!</p>
          </div>
        )}

        {/* Todo List */}
        {!loading && todos.length > 0 && (
          <div className="space-y-3">
            {todos.map((todo) => (
              <div key={todo.id} className="todo-item" id={`todo-item-${todo.id}`}>
                <div className="flex-1 min-w-0 mr-4">
                  <p className="text-[15px] font-medium text-slate-100 break-words">{todo.title}</p>
                  <p className="text-xs text-slate-500 mt-1">{formatDate(todo.created_at)}</p>
                </div>
                <button
                  onClick={() => handleDeleteTodo(todo.id)}
                  className="btn-danger flex-shrink-0"
                  id={`delete-todo-${todo.id}`}
                >
                  <span className="flex items-center gap-1.5">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="3 6 5 6 21 6" />
                      <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                    </svg>
                    Delete
                  </span>
                </button>
              </div>
            ))}
          </div>
        )}

        {/* Footer */}
        <div className="text-center mt-12 text-slate-600 text-xs">
          Todo Manager &mdash; Built with Django &amp; Next.js
        </div>
      </div>
    </div>
  );
}
