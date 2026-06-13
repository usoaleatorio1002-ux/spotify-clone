import { FastifyRequest, FastifyReply } from 'fastify';
import { authService } from '../services/auth.service';
import { CreateUserRequest, LoginRequest } from '../types';

export class AuthController {
  async register(request: FastifyRequest, reply: FastifyReply) {
    try {
      const { username, email, password } = request.body as CreateUserRequest;

      if (!username || !email || !password) {
        return reply.status(400).send({ error: 'Missing required fields' });
      }

      const result = await authService.register({ username, email, password });
      const token = await reply.server.jwt.sign({ id: result.user.id, email: result.user.email });

      return reply.status(201).send({
        token,
        user: result.user,
      });
    } catch (error: any) {
      return reply.status(400).send({ error: error.message });
    }
  }

  async login(request: FastifyRequest, reply: FastifyReply) {
    try {
      const { email, password } = request.body as LoginRequest;

      if (!email || !password) {
        return reply.status(400).send({ error: 'Missing required fields' });
      }

      const user = await authService.login({ email, password });
      const token = await reply.server.jwt.sign({ id: user.id, email: user.email });

      return reply.send({
        token,
        user,
      });
    } catch (error: any) {
      return reply.status(401).send({ error: error.message });
    }
  }
}

export const authController = new AuthController();