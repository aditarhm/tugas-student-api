import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';

@Injectable()
export class AiAuthGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    const req = context.switchToHttp().getRequest();
    const expected = process.env.AI_ACCESS_TOKEN;

    const authHeader = req.headers['authorization'] as string | undefined;
    const bearerToken = authHeader?.startsWith('Bearer ')
      ? authHeader.slice(7).trim()
      : undefined;
    const customToken = (req.headers['x-ai-token'] as string | undefined)?.trim();

    const provided = bearerToken || customToken;
    if (!expected || !provided || provided !== expected) {
      throw new UnauthorizedException('Token autentikasi AI tidak valid.');
    }
    return true;
  }
}