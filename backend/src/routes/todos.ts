import { Router, Request, Response } from 'express';
import { Todo } from '../models/Todo';
import { authMiddleware, AuthRequest } from '../middleware/auth';

const router = Router();

// 获取所有待办
router.get('/', authMiddleware, async (req: AuthRequest, res: Response) => {
  try {
    const todos = await Todo.find({ userId: req.user?._id })
      .sort({ date: 1, createdAt: -1 });
    res.json(todos);
  } catch (error) {
    res.status(500).json({ error: '获取待办失败' });
  }
});

// 添加待办
router.post('/', authMiddleware, async (req: AuthRequest, res: Response) => {
  try {
    const todo = new Todo({
      userId: req.user?._id,
      content: req.body.content,
      date: req.body.date || new Date(),
      category: req.body.category || '工作',
      isAllDay: req.body.isAllDay !== false,
      reminder: req.body.reminder || { enabled: false, advanceMinutes: 15 }
    });
    await todo.save();
    res.json(todo);
  } catch (error) {
    res.status(500).json({ error: '添加待办失败' });
  }
});

// 更新待办
router.put('/:id', authMiddleware, async (req: AuthRequest, res: Response) => {
  try {
    const todo = await Todo.findOneAndUpdate(
      { _id: req.params.id, userId: req.user?._id },
      req.body,
      { new: true }
    );
    res.json(todo);
  } catch (error) {
    res.status(500).json({ error: '更新待办失败' });
  }
});

// 删除待办
router.delete('/:id', authMiddleware, async (req: AuthRequest, res: Response) => {
  try {
    await Todo.findOneAndDelete({ _id: req.params.id, userId: req.user?._id });
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: '删除待办失败' });
  }
});

// 待办顺延（定时任务调用）
router.post('/carry-over', authMiddleware, async (req: AuthRequest, res: Response) => {
  try {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const overdueTodos = await Todo.find({
      userId: req.user?._id,
      completed: false,
      date: { $lt: today }
    });

    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    for (const todo of overdueTodos) {
      todo.date = tomorrow;
      todo.lastCarriedOver = new Date();
      await todo.save();
    }

    res.json({ carriedOver: overdueTodos.length });
  } catch (error) {
    res.status(500).json({ error: '顺延失败' });
  }
});

export default router;
