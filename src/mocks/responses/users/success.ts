import type { User } from '@/types/api/users';
import { http, HttpResponse } from 'msw';

// ------------------------ GET ------------------------ //

// GET /users/:id
export const getUserByIdMockResponse = http.get<{ id: string }>(
  'https://jsonplaceholder.typicode.com/users/:id',
  () => {
    return HttpResponse.json<User>({
      id: 1,
      name: 'Tom Smith', // fullname
      username: 'Tom',
      email: 'tom@example.com',
      phone: '111-2222-3333',
    });
  }
);

// GET /users
export const getUsersMockResponse = http.get('https://jsonplaceholder.typicode.com/users', () => {
  return HttpResponse.json<User[]>([
    {
      id: 1,
      name: 'Tom Smith', // fullname
      username: 'Tom',
      email: 'tom@example.com',
      phone: '111-2222-3333',
    },
    {
      id: 2,
      name: 'Bob Johnson',
      username: 'Bob',
      email: 'bob@example.com',
      phone: '111-2222-3333',
    },
    {
      id: 3,
      name: 'John Doe',
      username: 'John',
      email: 'john@example.com',
      phone: '111-2222-3333',
    },
  ]);
});

// ------------------------ PATCH ------------------------ //

// PATCH /users/:id
export const patchUserByIdMockResponse = http.patch<{ id: string }>(
  'https://jsonplaceholder.typicode.com/users/:id',
  () => {
    return HttpResponse.json<User>({
      id: 1,
      name: 'Patched Tom Smith', // fullname
      username: 'Patched Tom',
      email: 'patched-tom@example.com',
      phone: '111-2222-3333',
    });
  }
);
