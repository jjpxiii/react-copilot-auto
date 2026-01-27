import { describe, it, expect, beforeAll, afterAll, afterEach } from 'vitest';
import { setupServer } from 'msw/node';
import { handlers } from '../mocks/handlers';
import { fetchAllCharacters, fetchCharacterById } from '../api';

const server = setupServer(...handlers);

beforeAll(() => server.listen());
afterEach(() => server.resetHandlers());
afterAll(() => server.close());

describe('API functions', () => {
  it('fetches all characters', async () => {
    const characters = await fetchAllCharacters();
    expect(characters).toBeDefined();
    expect(characters.length).toBeGreaterThan(0);
    expect(characters[0].name).toBe('Homer Simpson');
  });

  it('fetches character by id', async () => {
    const character = await fetchCharacterById(1);
    expect(character.name).toBe('Homer Simpson');
  });
});