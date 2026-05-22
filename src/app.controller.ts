import { Controller, Get } from '@nestjs/common';

@Controller()
export class AppController {
  @Get()
  getHome() {
    return {
      message: 'Task Manager API is running',
      routes: {
        register: 'POST /auth/register',
        login: 'POST /auth/login',
        tasks: 'GET /tasks',
      },
    };
  }
}