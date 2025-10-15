import { http, HttpResponse } from 'msw';

// ------------------------ GET ------------------------ //

// GET /users/:id の 500 エラー
export const getUserById500ErrorMockResponse = http.get<{ id: string }>(
  'https://jsonplaceholder.typicode.com/users/:id',
  () => {
    return HttpResponse.json({}, { status: 500 });
  }
);

// GET /users/:id の 404 エラー
export const getUserById404ErrorMockResponse = http.get<{ id: string }>(
  'https://jsonplaceholder.typicode.com/users/:id',
  () => {
    return HttpResponse.json({}, { status: 404 });
  }
);

// GET /users の 500 エラー
export const getUsers500ErrorMockResponse = http.get(
  'https://jsonplaceholder.typicode.com/users',
  () => {
    return HttpResponse.json({}, { status: 500 });
  }
);

// ------------------------ PATCH ------------------------ //

// PATCH /users/:id の 500 エラー
export const patchUserById500ErrorMockResponse = http.patch<{ id: string }>(
  'https://jsonplaceholder.typicode.com/users/:id',
  () => {
    return HttpResponse.json({}, { status: 500 });
  }
);
