import { useState, useEffect, useCallback } from 'react';
import { getRandomEncouragement } from '../utils/encouragement';

export interface Todo {
  id: string;
  content: string;
  date: Date;
  category: string;
  completed: boolean;
  completedAt?: Date;
  isAllDay: boolean;
  photo?: string;
  reminder?: {
    enabled: boolean;
    advanceMinutes: number;
  };
}

interface UseTodoReturn {
  todos: Todo[];
  addTodo: (content: string, date?: Date, category?: string) => void;
  completeTodo: (id: string) => void;
  deleteTodo: (id: string) => void;
  getTodosByDate: (date: Date) => Todo[];
  getTodayStats: () => { completed: number; total: number; rate: number };
  lastEncouragement: string | null;
}

export const useTodo = (): UseTodoReturn => {
  const [todos, setTodos] = useState<Todo[]>(() => {
    const saved = localStorage.getItem('todos');
    return saved ? JSON.parse(saved) : [];
  });
  const [lastEncouragement, setLastEncouragement] = useState<string | null>(null);

  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos));
  }, [todos]);

  useEffect(() => {
    const checkAndCarryOver = () => {
      const now = new Date();
      const today = new Date();
      today.setHours(0, 0, 0, 0);

      setTodos(prev => prev.map(todo => {
        const todoDate = new Date(todo.date);
        todoDate.setHours(0, 0, 0, 0);
        if (todoDate < today && !todo.completed) {
          const newDate = new Date(today);
          newDate.setDate(newDate.getDate() + 1);
          return { ...todo, date: newDate };
        }
        return todo;
      }));
    };

    const now = new Date();
    const tomorrow = new Date(now);
    tomorrow.setHours(0, 0, 0, 0);
    const timeout = setTimeout(checkAndCarryOver, tomorrow.getTime() - now.getTime() + 1000);
    return () => clearTimeout(timeout);
  }, []);

  const addTodo = useCallback((content: string, date?: Date, category?: string) => {
    const newTodo: Todo = {
      id: Date.now().toString(),
      content,
      date: date || new Date(),
      category: category || '工作',
      completed: false,
      isAllDay: !date,
    };
    setTodos(prev => [...prev, newTodo]);
  }, []);

  const completeTodo = useCallback((id: string) => {
    const todo = todos.find(t => t.id === id);
    if (todo && !todo.completed) {
      setLastEncouragement(getRandomEncouragement(todo.category));
    }

    setTodos(prev => prev.map(t => {
      if (t.id === id) {
        return { ...t, completed: true, completedAt: new Date() };
      }
      return t;
    }));
  }, [todos]);

  const deleteTodo = useCallback((id: string) => {
    setTodos(prev => prev.filter(t => t.id !== id));
  }, []);

  const getTodosByDate = useCallback((date: Date) => {
    const targetDate = new Date(date);
    targetDate.setHours(0, 0, 0, 0);
    return todos.filter(t => {
      const todoDate = new Date(t.date);
      todoDate.setHours(0, 0, 0, 0);
      return todoDate.getTime() === targetDate.getTime();
    });
  }, [todos]);

  const getTodayStats = useCallback(() => {
    const todayTodos = getTodosByDate(new Date());
    const completed = todayTodos.filter(t => t.completed).length;
    const total = todayTodos.length;
    const rate = total > 0 ? Math.round((completed / total) * 100) : 0;
    return { completed, total, rate };
  }, [getTodosByDate]);

  return {
    todos,
    addTodo,
    completeTodo,
    deleteTodo,
    getTodosByDate,
    getTodayStats,
    lastEncouragement
  };
};
