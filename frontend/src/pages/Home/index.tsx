import React, { useState, useEffect } from 'react';
import InputArea from '../../components/InputArea';
import { useTodo, Todo } from '../../hooks/useTodo';
import { formatDateDisplay, formatTimeDisplay } from '../../utils/dateParser';
import './Home.css';

const Home: React.FC = () => {
  const {
    todos,
    addTodo,
    completeTodo,
    getTodosByDate,
    getTodayStats,
    lastEncouragement
  } = useTodo();

  const [selectedDate, setSelectedDate] = useState(new Date());
  const [showEncouragement, setShowEncouragement] = useState(false);
  const [currentEncouragement, setCurrentEncouragement] = useState('');

  const todayTodos = getTodosByDate(selectedDate);
  const stats = getTodayStats();

  useEffect(() => {
    if (lastEncouragement) {
      setCurrentEncouragement(lastEncouragement);
      setShowEncouragement(true);
      setTimeout(() => setShowEncouragement(false), 3000);
    }
  }, [lastEncouragement]);

  return (
    <div className="home-page">
      {showEncouragement && (
        <div className="encouragement-popup">
          {currentEncouragement}
        </div>
      )}

      <div className="stats-bar">
        <div className="stat-item">
          <span className="stat-value">{stats.completed}/{stats.total}</span>
          <span className="stat-label">今日待办</span>
        </div>
        <div className="stat-item">
          <span className="stat-value">{stats.rate}%</span>
          <span className="stat-label">完成率</span>
        </div>
      </div>

      <div className="date-selector">
        <button onClick={() => {
          const d = new Date(selectedDate);
          d.setDate(d.getDate() - 1);
          setSelectedDate(d);
        }}>←</button>
        <span className="current-date">{formatDateDisplay(selectedDate)}</span>
        <button onClick={() => {
          const d = new Date(selectedDate);
          d.setDate(d.getDate() + 1);
          setSelectedDate(d);
        }}>→</button>
      </div>

      <div className="todo-list">
        {todayTodos.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">📝</div>
            <p>今天还没有待办</p>
            <p className="empty-hint">试试语音输入："明天9点跑步"</p>
          </div>
        ) : (
          todayTodos.map(todo => (
            <div
              key={todo.id}
              className={`todo-card ${todo.completed ? 'completed' : ''}`}
              onClick={() => !todo.completed && completeTodo(todo.id)}
            >
              <div className="todo-check">
                {todo.completed ? '✓' : '○'}
              </div>
              <div className="todo-content">
                <div className="todo-text">{todo.content}</div>
                <div className="todo-meta">
                  <span className={`category-tag ${todo.category}`}>
                    {todo.category}
                  </span>
                  <span className="todo-time">
                    {!todo.isAllDay && formatTimeDisplay(new Date(todo.date), false)}
                  </span>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      <InputArea
        onSubmit={addTodo}
        categories={['工作', '运动', '学习', '生活']}
      />
    </div>
  );
};

export default Home;
