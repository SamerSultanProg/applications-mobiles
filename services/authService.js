import { martha, APP_AUTH } from './martha';

export async function loginMartha(username, password) {
  const r = await martha.postQuery('select-user-auth', { username, password }, APP_AUTH);
  if (!r.data || !r.data[0]) throw new Error('Invalid credentials');
  return { user: r.data[0] };
}

export async function signupMartha(username, password) {
  // create user with app auth
  await martha.postQuery('insert-user', { username, password }, APP_AUTH);
  // then log in to retrieve id
  return loginMartha(username, password);
}
