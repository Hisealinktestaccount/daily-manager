import { Router, Request, Response } from 'express';
import { Todo } from '../models/Todo';
import { authMiddleware, AuthRequest } from '../middleware/auth';

const router = Router();

// 同步数据（增量同步）
router.post('/', authMiddleware, async (req: AuthRequest, res: Response) => {
  try {
    const { todos, lastSyncTime } = req.body;
    const userId = req.user?._id;

    // 客户端上传的待办
    for (const todo of todos) {
      if (todo._id) {
        await Todo.findOneAndUpdate(
          { _id: todo._id, userId },
          todo
        );
      } else {
        await Todo.create({ ...todo, userId });
      }
    }

    // 获取服务器端新数据
    const serverTodos = await Todo.find({
      userId,
      updatedAt: { $gt: new Date(lastSyncTime) }
    });

    res.json({
      success: true,
      todos: serverTodos,
      serverTime: new Date()
    });
  } catch (error) {
    res.status(500).json({ error: '同步失败' });
  }
});

// 全量导出
router.get('/export', authMiddleware, async (req: AuthRequest, res: Response) => {
  try {
    const todos = await Todo.find({ userId: req.user?._id });
    const csv = convertToCSV(todos);

    res.setHeader('Content-Type', 'text/csv');
    res.setHeader('Content-Disposition', 'attachment; filename=todos.csv');
    res.send(csv);
  } catch (error) {
    res.status(500).json({ error: '导出失败' });
  }
});

function convertToCSV(todos: any[]) {
  const headers = ['内容', '日期', '分类', '完成状态', '完成时间'];
  const rows = todos.map(t => [
    t.content,
    t.date.toISOString().split('T')[0],
    t.category,
    t.completed ? '已完成' : '未完成',
    t.completedAt ? t.completedAt.toISOString() : ''
  ]);
  return [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
}

export default router;
