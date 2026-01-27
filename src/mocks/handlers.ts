import { http, HttpResponse } from 'msw';
import type { Character } from '../types';

const mockCharacters: Character[] = [
  {
    id: 1,
    name: 'Homer Simpson',
    age: 39,
    gender: 'Male',
    occupation: 'Safety Inspector',
    portrait_path: '/character/1.webp',
    phrases: ['Doh!'],
    status: 'Alive'
  },
  {
    id: 2,
    name: 'Marge Simpson',
    age: 39,
    gender: 'Female',
    occupation: 'Unemployed',
    portrait_path: '/character/2.webp',
    phrases: ['Hrmmm...'],
    status: 'Alive'
  },
  {
    id: 3,
    name: 'Bart Simpson',
    age: 10,
    gender: 'Male',
    occupation: 'Student',
    portrait_path: '/character/3.webp',
    phrases: ['¡Ay Caramba!'],
    status: 'Alive'
  },
  {
    id: 4,
    name: 'Lisa Simpson',
    age: 8,
    gender: 'Female',
    occupation: 'Student',
    portrait_path: '/character/4.webp',
    phrases: ['Bart!'],
    status: 'Alive'
  }
];

export const handlers = [
  http.get('https://thesimpsonsapi.com/api/characters', ({ request }) => {
    const url = new URL(request.url);
    const page = parseInt(url.searchParams.get('page') || '1');
    const perPage = 20;
    const start = (page - 1) * perPage;
    const end = start + perPage;

    const paginatedCharacters = mockCharacters.slice(start, end);

    return HttpResponse.json({
      count: mockCharacters.length,
      next: page * perPage < mockCharacters.length ? `https://thesimpsonsapi.com/api/characters?page=${page + 1}` : null,
      prev: page > 1 ? `https://thesimpsonsapi.com/api/characters?page=${page - 1}` : null,
      pages: Math.ceil(mockCharacters.length / perPage),
      results: paginatedCharacters
    });
  }),
  http.get('https://thesimpsonsapi.com/api/characters/:id', ({ params }) => {
    const { id } = params;
    const char = mockCharacters.find(c => c.id === Number(id));
    if (char) {
      return HttpResponse.json(char);
    }
    return new HttpResponse(null, { status: 404 });
  })
];