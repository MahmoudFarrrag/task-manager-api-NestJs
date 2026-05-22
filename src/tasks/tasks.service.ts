import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';
import { Task, TaskDocument } from './schemas/task.schema';

@Injectable()
export class TasksService {
  constructor(
    @InjectModel(Task.name)
    private readonly taskModel: Model<TaskDocument>,
  ) {}

  async create(userId: string, createTaskDto: CreateTaskDto) {
    const task = new this.taskModel({
      ...createTaskDto,
      completed: false,
      userId,
    });

    const savedTask = await task.save();

    return {
      id: (savedTask._id as Types.ObjectId).toString(),
      title: savedTask.title,
      description: savedTask.description,
      completed: savedTask.completed,
      userId: savedTask.userId,
      createdAt: savedTask.createdAt,
      updatedAt: savedTask.updatedAt,
    };
  }

  async findAll(userId: string) {
    const tasks = await this.taskModel.find({ userId }).exec();

    return tasks.map((task) => ({
      id: (task._id as Types.ObjectId).toString(),
      title: task.title,
      description: task.description,
      completed: task.completed,
      userId: task.userId,
      createdAt: task.createdAt,
      updatedAt: task.updatedAt,
    }));
  }

  async findOne(userId: string, taskId: string) {
    const task = await this.taskModel.findOne({
      _id: taskId,
      userId,
    });

    if (!task) {
      throw new NotFoundException('Task not found');
    }

    return {
      id: (task._id as Types.ObjectId).toString(),
      title: task.title,
      description: task.description,
      completed: task.completed,
      userId: task.userId,
      createdAt: task.createdAt,
      updatedAt: task.updatedAt,
    };
  }

  async update(userId: string, taskId: string, updateTaskDto: UpdateTaskDto) {
    const task = await this.taskModel.findOneAndUpdate(
      {
        _id: taskId,
        userId,
      },
      updateTaskDto,
      {
        new: true,
      },
    );

    if (!task) {
      throw new NotFoundException('Task not found');
    }

    return {
      id: (task._id as Types.ObjectId).toString(),
      title: task.title,
      description: task.description,
      completed: task.completed,
      userId: task.userId,
      createdAt: task.createdAt,
      updatedAt: task.updatedAt,
    };
  }

  async remove(userId: string, taskId: string) {
    const task = await this.taskModel.findOneAndDelete({
      _id: taskId,
      userId,
    });

    if (!task) {
      throw new NotFoundException('Task not found');
    }

    return {
      message: 'Task deleted successfully',
    };
  }
}