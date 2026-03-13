import { Injectable, OnModuleInit } from '@nestjs/common';
import { PrismaClient } from "@prisma/client"; // lỗi?

@Injectable()
export class PrismaService extends PrismaClient implements OnModuleInit {
  teacher: any;
  async onModuleInit() {
    await this.$connect();
  }

  async enableShutdownHooks(app: any) {
    this.$on('beforeExit', async () => {
      await app.close();
    });
  }
}