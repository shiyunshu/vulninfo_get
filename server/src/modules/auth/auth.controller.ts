import { Body, Controller, Post } from '@nestjs/common';

@Controller('api/v1/wechat')
export class AuthController {
  @Post('login')
  login(@Body() body: { code?: string; mode?: string }) {
    const isGuest = !body.code || body.mode === 'guest';
    return {
      token: isGuest ? 'guest_token_demo' : `token_${Date.now()}`,
      user: {
        id: isGuest ? 'guest_demo' : 'user_demo',
        openid: isGuest ? null : 'openid_demo',
        nickname: isGuest ? '游客' : '本地用户',
        role: isGuest ? 'guest' : 'user',
      },
    };
  }
}
